# -*- coding: utf-8 -*-
"""
本地预览服务器
用法： python serve.py [端口]
默认 8080；若被占用自动 +1。启动后自动打开浏览器。
"""
import http.server
import os
import socket
import socketserver
import sys
import threading
import webbrowser

ROOT = os.path.dirname(os.path.abspath(__file__))


class Handler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *a, **kw):
        super().__init__(*a, directory=ROOT, **kw)

    def end_headers(self):
        # 开发期不缓存，改完刷新即可看到效果
        self.send_header("Cache-Control", "no-store, max-age=0")
        super().end_headers()

    def log_message(self, fmt, *args):
        sys.stdout.write("  %s\n" % (fmt % args))


def free_port(start):
    for p in range(start, start + 30):
        with socket.socket() as s:
            try:
                s.bind(("127.0.0.1", p))
                return p
            except OSError:
                continue
    raise SystemExit("找不到可用端口")


def main():
    port = free_port(int(sys.argv[1]) if len(sys.argv) > 1 else 8080)
    url = "http://127.0.0.1:%d/" % port
    socketserver.TCPServer.allow_reuse_address = True
    with socketserver.ThreadingTCPServer(("127.0.0.1", port), Handler) as httpd:
        print("=" * 56)
        print("  冰豆豆液冷方案站 —— 本地预览")
        print("  目录: %s" % ROOT)
        print("  地址: %s" % url)
        print("  停止: Ctrl + C")
        print("=" * 56)
        threading.Timer(1.0, lambda: webbrowser.open(url)).start()
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\n已停止。")


if __name__ == "__main__":
    main()
