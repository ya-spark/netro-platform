"""Makes a PDF of an HTML page, or a picture of each of its pages.

POST /pdf with the HTML answers with a PDF, and POST /png with a ZIP of pictures.

Only NetroBot can reach this, and it sends pages that need nothing from elsewhere and that forbid
scripts. It runs in a container of its own, without data and without any way out, because Chromium
has no sandbox in Docker. Nothing of a page is kept.
"""

import io
import os
import pathlib
import signal
import subprocess
import tempfile
import threading
import zipfile
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

PORT = 6033
CHROMIUM = os.environ.get("CHROMIUM", "chromium")
SECONDS = 60
MOST_BYTES = 120_000_000
# A slide is 13.333 inches wide, so its picture is 1920 pixels wide.
DOTS = 144
# Each one needs much memory.
one_at_once = threading.Lock()


def run(command: list[str], folder: str) -> None:
    child = subprocess.Popen(
        command,
        stdin=subprocess.DEVNULL,
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
        start_new_session=True,
        env={"HOME": folder, "PATH": os.environ.get("PATH", "")},
    )
    try:
        child.wait(SECONDS)
    finally:
        # Chromium can leave some of its own running.
        try:
            os.killpg(child.pid, signal.SIGKILL)
        except ProcessLookupError:
            pass
        child.wait()


def to_pdf(html: bytes, folder: str) -> pathlib.Path:
    page = pathlib.Path(folder, "page.html")
    page.write_bytes(html)
    made = pathlib.Path(folder, "made.pdf")
    run(
        [
            CHROMIUM,
            "--headless",
            "--no-sandbox",
            "--disable-gpu",
            "--disable-dev-shm-usage",
            "--disable-extensions",
            "--disable-background-networking",
            "--disable-component-update",
            "--no-first-run",
            # Nothing is loaded from anywhere.
            "--host-resolver-rules=MAP * ~NOTFOUND",
            f"--user-data-dir={folder}/browser",
            "--no-pdf-header-footer",
            f"--print-to-pdf={made}",
            page.as_uri(),
        ],
        folder,
    )
    if not made.is_file() or not made.stat().st_size:
        raise ValueError
    return made


def to_pictures(pdf: pathlib.Path, folder: str) -> bytes:
    run(["pdftoppm", "-png", "-r", str(DOTS), str(pdf), f"{folder}/slide"], folder)
    pictures = sorted(pathlib.Path(folder).glob("slide-*.png"))
    if not pictures:
        raise ValueError
    made = io.BytesIO()
    with zipfile.ZipFile(made, "w", zipfile.ZIP_STORED) as file:
        for picture in pictures:
            file.write(picture, picture.name)
    return made.getvalue()


class Printer(BaseHTTPRequestHandler):
    timeout = SECONDS

    def log_message(self, *_):
        pass

    def do_GET(self):
        self.say(200 if self.path == "/" else 404, b"ready" if self.path == "/" else b"")

    def do_POST(self):
        size = int(self.headers.get("Content-Length") or 0)
        if self.path not in ("/pdf", "/png") or not 0 < size <= MOST_BYTES:
            self.close_connection = True
            return self.say(400, b"Send a page to /pdf or /png.")
        html = self.rfile.read(size)
        try:
            with one_at_once, tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as folder:
                pdf = to_pdf(html, folder)
                made = pdf.read_bytes() if self.path == "/pdf" else to_pictures(pdf, folder)
        except subprocess.TimeoutExpired:
            return self.say(504, b"It took too long.")
        except (OSError, ValueError):
            return self.say(500, b"It could not be made.")
        return self.say(200, made)

    def say(self, status: int, body: bytes):
        self.send_response(status)
        self.send_header("Content-Type", "application/octet-stream" if status == 200 else "text/plain")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)


def start(port: int = PORT, host: str = "") -> ThreadingHTTPServer:
    return ThreadingHTTPServer((host, port), Printer)


if __name__ == "__main__":
    start().serve_forever()
