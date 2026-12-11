import html.parser
import json
import os
import re
import socket
import subprocess
import threading
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer

DIST = r"d:\GROROCK\dist"
SCREENSHOT_DIR = r"d:\GROROCK\assets-source\verification-screenshots"
os.makedirs(SCREENSHOT_DIR, exist_ok=True)


class PageParser(html.parser.HTMLParser):
    def __init__(self):
        super().__init__()
        self.in_title = False
        self.in_h1 = False
        self.in_jsonld = False
        self.title = ""
        self.h1s = []
        self.current_h1 = ""
        self.meta_desc = ""
        self.canonical = ""
        self.links = []
        self.imgs = []
        self.jsonlds = []
        self.current_json = ""

    def handle_starttag(self, tag, attrs):
        attr = dict(attrs)
        if tag == "title":
            self.in_title = True
        elif tag == "h1":
            self.in_h1 = True
            self.current_h1 = ""
        elif tag == "meta":
            if attr.get("name") == "description":
                self.meta_desc = attr.get("content", "")
        elif tag == "link":
            if attr.get("rel") == "canonical":
                self.canonical = attr.get("href", "")
            href = attr.get("href", "")
            if href and attr.get("rel") in ("icon", "apple-touch-icon"):
                self.imgs.append(href)
        elif tag == "a":
            href = attr.get("href", "")
            if href:
                self.links.append(href)
        elif tag == "img":
            src = attr.get("src", "")
            if src:
                self.imgs.append(src)
        elif tag == "script" and attr.get("type") == "application/ld+json":
            self.in_jsonld = True
            self.current_json = ""

    def handle_endtag(self, tag):
        if tag == "title":
            self.in_title = False
        elif tag == "h1":
            self.in_h1 = False
            self.h1s.append(self.current_h1.strip())
        elif tag == "script" and self.in_jsonld:
            self.in_jsonld = False
            self.jsonlds.append(self.current_json.strip())

    def handle_data(self, data):
        if self.in_title:
            self.title += data
        if self.in_h1:
            self.current_h1 += data
        if self.in_jsonld:
            self.current_json += data


def resolve_dist_path(url_path: str) -> bool:
    clean = url_path.split("#")[0].split("?")[0]
    if not clean.startswith("/"):
        return True
    rel = clean.lstrip("/")
    cand1 = os.path.join(DIST, rel)
    cand2 = os.path.join(DIST, rel, "index.html")
    return os.path.isfile(cand1) or os.path.isfile(cand2)


def run_static_audit():
    html_files = []
    for root, _, files in os.walk(DIST):
        for f in files:
            if f.endswith(".html"):
                html_files.append(os.path.join(root, f))

    titles = {}
    descs = {}
    errors = []

    for path in sorted(html_files):
        rel = os.path.relpath(path, DIST)
        with open(path, "r", encoding="utf-8") as f:
            raw = f.read()

        # Brand & email compliance checks
        if "®" in raw or "&reg;" in raw:
            errors.append(f"{rel}: contains prohibited ® symbol")
        if re.search(r"\bGrow\s*Rock\b", raw):
            # Case-sensitive check for GrowRock / Grow Rock
            if "GrowRock" in raw or "Grow Rock" in raw:
                errors.append(f"{rel}: contains forbidden brand spelling GrowRock/Grow Rock")
        if re.search(r"(?<!info\.)grorock@gmail\.com", raw):
            errors.append(f"{rel}: contains old email grorock@gmail.com instead of info.grorock@gmail.com")
        if "info.grorock@gmail.com" not in raw:
            errors.append(f"{rel}: missing info.grorock@gmail.com")

        p = PageParser()
        p.feed(raw)

        t = p.title.strip()
        if not t:
            errors.append(f"{rel}: missing <title>")
        elif t in titles:
            errors.append(f"{rel}: duplicate <title> with {titles[t]}")
        else:
            titles[t] = rel

        d = p.meta_desc.strip()
        if not d:
            errors.append(f"{rel}: missing meta description")
        elif d in descs:
            errors.append(f"{rel}: duplicate meta description with {descs[d]}")
        else:
            descs[d] = rel

        if len(p.h1s) != 1:
            errors.append(f"{rel}: expected 1 <h1>, found {len(p.h1s)}")

        if not p.canonical:
            errors.append(f"{rel}: missing canonical link")

        for j in p.jsonlds:
            try:
                json.loads(j)
            except Exception as exc:
                errors.append(f"{rel}: invalid JSON-LD ({exc})")

        for href in p.links:
            if href.startswith("/") and not resolve_dist_path(href):
                errors.append(f"{rel}: broken internal link {href}")

        for src in p.imgs:
            if src.startswith("/") and not resolve_dist_path(src):
                errors.append(f"{rel}: missing asset {src}")

    # Check sitemap & robots
    for req in ["robots.txt", "sitemap-index.xml", "sitemap-0.xml", "downloads/grorock-product-catalogue.pdf", "downloads/grorock-technical-data-sheet.pdf"]:
        if not os.path.isfile(os.path.join(DIST, req)):
            errors.append(f"Missing required dist file: {req}")

    print(f"Audited {len(html_files)} HTML pages.")
    print(f"Unique titles: {len(titles)}, Unique descriptions: {len(descs)}")
    if errors:
        print("ERRORS FOUND:")
        for e in errors:
            print(" -", e)
        raise SystemExit(1)
    print("ALL STATIC SEO, LINK, SCHEMA & BRAND CHECKS PASSED!")
    return len(html_files)


if __name__ == "__main__":
    run_static_audit()
