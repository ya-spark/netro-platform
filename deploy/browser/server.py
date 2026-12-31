"""Opens a website in Chromium, and gives back the page after its JavaScript ran.

GET /page?url=<address> answers with the HTML, or with a status over 399 and the reason as text.

Everything that Chromium loads goes through the proxy below. It connects only to addresses on the
public internet, which it checks itself, so no page can reach this server or its network. This
runs in a container of its own, without any data, because Chromium has no sandbox in Docker.
"""

import ipaddress
import os
import re
import select
import shutil
import signal
import socket
import subprocess
import tempfile
import threading
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import parse_qs, urlsplit

PORT = 6032
CHROMIUM = os.environ.get("CHROMIUM", "chromium")
SECONDS = 22
MOST_BYTES = 5_000_000
PORTS = {80, 443}
# Addresses in these can lead to a private one.
WRAPPED = [ipaddress.ip_network(one) for one in ("64:ff9b::/96", "2002::/16", "2001::/32")]
# Each one needs much memory.
at_once = threading.BoundedSemaphore(2)


def is_public(address: str) -> bool:
    ip = ipaddress.ip_address(address.split("%")[0])
    ip = getattr(ip, "ipv4_mapped", None) or ip
    if ip.version == 6 and any(ip in one for one in WRAPPED):
        return False
    return ip.is_global and not ip.is_multicast and not ip.is_reserved


def connect(host: str, port: int) -> socket.socket:
    """Goes to the very address that was checked, so that the name cannot change in between."""
    if port not in PORTS:
        raise OSError("Only websites at the usual ports are opened.")
    places = socket.getaddrinfo(host, port, type=socket.SOCK_STREAM)
    if not places or not all(is_public(place[4][0]) for place in places):
        raise OSError("That address is not on the public internet.")
    problem = OSError("There is no such website.")
    for family, kind, protocol, _, place in places:
        link = socket.socket(family, kind, protocol)
        try:
            link.settimeout(8)
            link.connect(place)
            return link
        except OSError as error:
            link.close()
            problem = error
    raise problem


def join(one: socket.socket, other: socket.socket) -> None:
    """Passes on what each says to the other, until one is done."""
    while True:
        ready, _, _ = select.select([one, other], [], [], SECONDS)
        if not ready:
            return
        for link in ready:
            data = link.recv(65_536)
            if not data:
                return
            (other if link is one else one).sendall(data)


class Quiet(BaseHTTPRequestHandler):
    def log_message(self, *_):
        pass


class Proxy(Quiet):
    """What Chromium uses for everything. It has no other way out."""

    timeout = SECONDS

    def do_CONNECT(self):
        host, _, port = self.path.rpartition(":")
        self.pass_on(host.strip("[]"), port, None)

    def plain(self):
        parts = urlsplit(self.path)
        if parts.scheme != "http" or not parts.hostname:
            return self.send_error(400)
        path = (parts.path or "/") + (f"?{parts.query}" if parts.query else "")
        kept = [
            f"{name}: {value}\r\n"
            for name, value in self.headers.items()
            if name.lower() not in ("connection", "proxy-connection", "keep-alive")
        ]
        head = f"{self.command} {path} HTTP/1.1\r\n{''.join(kept)}Connection: close\r\n\r\n"
        return self.pass_on(parts.hostname, str(parts.port or 80), head.encode("latin-1"))

    do_GET = do_HEAD = do_POST = do_PUT = do_PATCH = do_DELETE = do_OPTIONS = plain

    def pass_on(self, host: str, port: str, head: bytes | None):
        self.close_connection = True
        try:
            link = connect(host, int(port))
        except (OSError, ValueError):
            # Without an answer, so that Chromium does not take it for one of the website.
            return
        with link:
            try:
                if head is None:
                    self.connection.sendall(b"HTTP/1.1 200 Connected\r\n\r\n")
                else:
                    link.sendall(head)
                    size = int(self.headers.get("Content-Length") or 0)
                    while size > 0 and (data := self.rfile.read(min(size, 65_536))):
                        link.sendall(data)
                        size -= len(data)
                join(self.connection, link)
            except (OSError, ValueError):
                pass


def render(url: str, proxy: int) -> bytes:
    folder = tempfile.mkdtemp()
    command = [
        CHROMIUM,
        "--headless",
        "--no-sandbox",
        "--disable-gpu",
        "--disable-dev-shm-usage",
        "--disable-extensions",
        "--disable-background-networking",
        "--disable-component-update",
        "--no-first-run",
        "--mute-audio",
        "--blink-settings=imagesEnabled=false",
        f"--user-data-dir={folder}",
        # Also for this computer itself, which Chromium would otherwise open directly.
        f"--proxy-server=http://127.0.0.1:{proxy}",
        "--proxy-bypass-list=<-loopback>",
        # The ways around a proxy.
        "--disable-quic",
        "--force-webrtc-ip-handling-policy=disable_non_proxied_udp",
        "--host-resolver-rules=MAP * ~NOTFOUND , EXCLUDE 127.0.0.1",
        # Scripts get this much of their own time, which does not run while something loads.
        "--virtual-time-budget=8000",
        "--dump-dom",
        url,
    ]
    child = subprocess.Popen(
        command,
        stdin=subprocess.DEVNULL,
        stdout=subprocess.PIPE,
        stderr=subprocess.DEVNULL,
        start_new_session=True,
        env={"HOME": folder, "PATH": os.environ.get("PATH", "")},
    )
    late = threading.Event()

    def stop():
        try:
            os.killpg(child.pid, signal.SIGKILL)
        except ProcessLookupError:
            pass

    def too_late():
        late.set()
        stop()

    timer = threading.Timer(SECONDS, too_late)
    timer.start()
    try:
        page = child.stdout.read(MOST_BYTES)
    finally:
        timer.cancel()
        stop()
        child.wait()
        child.stdout.close()
        shutil.rmtree(folder, ignore_errors=True)
    if not re.search(rb"<body[^>]*>\s*\S", page) or b'id="main-frame-error"' in page:
        raise TimeoutError if late.is_set() else ValueError
    return page


class Pages(Quiet):
    proxy = 0

    def do_GET(self):
        parts = urlsplit(self.path)
        if parts.path == "/":
            return self.say(200, b"ready")
        url = parse_qs(parts.query).get("url", [""])[0]
        if parts.path != "/page" or not re.match(r"https?://[^\s/]", url):
            return self.say(400, b"Give the address of a website.")
        if not at_once.acquire(timeout=SECONDS / 2):
            return self.say(503, b"The browser is busy.")
        try:
            return self.say(200, render(url, self.proxy))
        except TimeoutError:
            return self.say(504, b"The website took too long in the browser.")
        except ValueError:
            return self.say(502, b"The browser could not open that website.")
        finally:
            at_once.release()

    def say(self, status: int, body: bytes):
        self.send_response(status)
        self.send_header("Content-Type", "text/html; charset=utf-8" if status == 200 else "text/plain")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)


def start(port: int = PORT, host: str = "") -> ThreadingHTTPServer:
    proxy = ThreadingHTTPServer(("127.0.0.1", 0), Proxy)
    threading.Thread(target=proxy.serve_forever, daemon=True).start()
    handler = type("Handler", (Pages,), {"proxy": proxy.server_port})
    return ThreadingHTTPServer((host, port), handler)


if __name__ == "__main__":
    start().serve_forever()
