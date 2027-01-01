"""Run with CHROMIUM set to a Chromium: python3 -m unittest deploy/printer/test_server.py"""

import io
import threading
import unittest
import urllib.error
import urllib.request
import zipfile

from server import start

PAGE = b"""<!doctype html><style>@page{size:13.333in 7.5in;margin:0}div{break-after:page}</style>
<div>One</div><div>Two</div><img src="http://127.0.0.1:1/away.png">"""


class Prints(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.server = start(0, "127.0.0.1")
        threading.Thread(target=cls.server.serve_forever, daemon=True).start()

    @classmethod
    def tearDownClass(cls):
        cls.server.shutdown()
        cls.server.server_close()

    def post(self, path: str, body: bytes) -> bytes:
        url = f"http://127.0.0.1:{self.server.server_port}{path}"
        with urllib.request.urlopen(urllib.request.Request(url, body, method="POST")) as reply:
            return reply.read()

    def test_pdf(self):
        self.assertTrue(self.post("/pdf", PAGE).startswith(b"%PDF-"))

    def test_pictures(self):
        names = zipfile.ZipFile(io.BytesIO(self.post("/png", PAGE))).namelist()
        self.assertEqual(names[:2], ["slide-1.png", "slide-2.png"])

    def test_nothing_else(self):
        for path, body in (("/other", PAGE), ("/pdf", b"")):
            with self.assertRaises(urllib.error.HTTPError) as refused:
                self.post(path, body)
            self.assertEqual(refused.exception.code, 400)


if __name__ == "__main__":
    unittest.main()
