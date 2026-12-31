"""Run with: CHROMIUM=<path> python3 -m unittest discover deploy/browser"""

import socket
import threading
import unittest
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from unittest.mock import patch
from urllib.error import HTTPError
from urllib.parse import quote
from urllib.request import urlopen

import server

asked = []
PAGE = """<!doctype html><title>Shop</title><body><div id="root"></div><script>
const say = (id, text) => {
  document.getElementById('root').insertAdjacentHTML('beforeend', `<p id=${id}>${text}</p>`);
};
fetch('/words').then((r) => r.text()).then((text) => setTimeout(() => say('words', text), 500));
for (const place of %s) {
  fetch(place, { mode: 'no-cors' }).then(() => say('bad', place), () => say('good', 'refused'));
}
new WebSocket('ws://127.0.0.1:%d/socket');
</script><iframe src="http://localhost:%d/frame"></iframe></body>"""


class Site(BaseHTTPRequestHandler):
    def do_GET(self):
        asked.append((self.headers["Host"], self.path))
        port = self.server.server_port
        if self.path == "/away":
            self.send_response(302)
            self.send_header("Location", f"http://127.0.0.1:{port}/secret")
            return self.end_headers()
        places = [f"http://127.0.0.1:{port}/secret", f"http://localhost:{port}/secret",
                  f"http://[::1]:{port}/secret", "http://169.254.169.254/"]
        body = "Fresh fish" if self.path == "/words" else PAGE % (places, port, port)
        self.send_response(200)
        self.send_header("Content-Type", "text/html")
        self.end_headers()
        return self.wfile.write(body.encode())

    def log_message(self, *_):
        pass


class Browser(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.site = ThreadingHTTPServer(("127.0.0.1", 0), Site)
        cls.pages = server.start(0, "127.0.0.1")
        for one in (cls.site, cls.pages):
            threading.Thread(target=one.serve_forever, daemon=True).start()
        port = cls.site.server_port
        cls.shop = f"http://shop.example:{port}"
        # As if shop.example was on the internet, and everything else as it is.
        real = socket.getaddrinfo
        public = [(socket.AF_INET, socket.SOCK_STREAM, 6, "", ("203.0.113.9", port))]
        connect = socket.socket.connect

        def go(link, place):
            return connect(link, ("127.0.0.1", port) if place[0] == "203.0.113.9" else place)

        is_public = server.is_public
        cls.patches = [
            patch("socket.getaddrinfo", lambda host, *a, **k: public if host == "shop.example" else real(host, *a, **k)),
            patch.object(server, "is_public", lambda ip: ip == "203.0.113.9" or is_public(ip)),
            patch.object(socket.socket, "connect", go),
            patch.object(server, "PORTS", {80, 443, port}),
        ]
        for one in cls.patches:
            one.start()

    @classmethod
    def tearDownClass(cls):
        for one in cls.patches:
            one.stop()

    def page(self, url):
        base = f"http://127.0.0.1:{self.pages.server_port}/page?url="
        try:
            with urlopen(base + quote(url, safe="")) as answer:
                return answer.status, answer.read().decode()
        except HTTPError as error:
            return error.code, error.read().decode()

    def test_javascript_runs_and_nothing_private_is_reached(self):
        asked.clear()
        status, text = self.page(self.shop)
        self.assertEqual(status, 200)
        self.assertIn('<p id="words">Fresh fish</p>', text)
        self.assertEqual(text.count('<p id="good">refused</p>'), 4, text)
        self.assertNotIn('<p id="bad"', text)
        self.page(self.shop + "/away")
        self.assertEqual({host for host, _ in asked}, {self.shop[7:]})

    def test_private_and_strange_addresses_are_refused(self):
        asked.clear()
        port = self.site.server_port
        for url in (f"http://127.0.0.1:{port}/", f"http://localhost:{port}/", "http://10.0.0.1/"):
            self.assertEqual(self.page(url)[0], 502, url)
        for url in ("file:///etc/passwd", "chrome://version", "", "--help"):
            self.assertEqual(self.page(url)[0], 400, url)
        self.assertEqual(asked, [])


if __name__ == "__main__":
    unittest.main()
