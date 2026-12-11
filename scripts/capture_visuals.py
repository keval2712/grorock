import os
import re
import shutil
import subprocess

DIST = r"d:\GROROCK\dist"
OUT = r"d:\GROROCK\assets-source\verification-screenshots"
PROF = r"d:\GROROCK\.tmp-edge-verify"
os.makedirs(PROF, exist_ok=True)
os.makedirs(OUT, exist_ok=True)


def make_standalone(rel_html: str, out_html: str):
    with open(os.path.join(DIST, rel_html), "r", encoding="utf-8") as f:
        html = f.read()
    html = re.sub(r'(href|src)="/([^"]+)"', r'\1="file:///D:/GROROCK/dist/\2"', html)
    with open(out_html, "w", encoding="utf-8") as f:
        f.write(html)


tmp_home = r"d:\GROROCK\.tmp-home.html"
tmp_sys = r"d:\GROROCK\.tmp-sys.html"
tmp_quote = r"d:\GROROCK\.tmp-quote.html"
tmp_prod = r"d:\GROROCK\.tmp-prod.html"

make_standalone("index.html", tmp_home)
make_standalone(r"hydroponic-systems\index.html", tmp_sys)
make_standalone(r"request-a-quote\index.html", tmp_quote)
make_standalone(r"products\rockwool-starter-cubes\index.html", tmp_prod)

browser = r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"
jobs = [
    (tmp_home, "home-desktop.png", "1440,900"),
    (tmp_home, "home-mobile.png", "500,844"),
    (tmp_prod, "product-cubes-desktop.png", "1440,900"),
    (tmp_sys, "systems-desktop.png", "1440,900"),
    (tmp_quote, "quote-mobile.png", "500,844"),
]

try:
    for html_f, png_f, sz in jobs:
        out_png = os.path.join(OUT, png_f)
        url = "file:///" + html_f.replace("\\", "/")
        subprocess.run(
            [
                browser,
                "--headless=new",
                "--no-first-run",
                "--disable-gpu",
                "--no-sandbox",
                f"--user-data-dir={PROF}",
                f"--window-size={sz}",
                "--hide-scrollbars",
                f"--screenshot={out_png}",
                url,
            ],
            check=True,
            capture_output=True,
            timeout=30,
        )
        print("Saved:", png_f, os.path.exists(out_png))
finally:
    for f in [tmp_home, tmp_sys, tmp_quote, tmp_prod]:
        if os.path.exists(f):
            os.remove(f)
    shutil.rmtree(PROF, ignore_errors=True)
