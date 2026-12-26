"""Check the shop experiment and the paths to the offline collection."""
import re
from fractions import Fraction
from pathlib import Path
from urllib.parse import urlparse

text = (Path(__file__).resolve().parents[1] / "README.md").read_text(encoding="utf-8")
front, back = [list(map(int, row)) for row in re.findall(
    r"\| (\d+) / (\d+) \| (\d+) / (\d+) \|", text)]
for before, visits, after, now in [front, back]:
    assert Fraction(after, now) - Fraction(before, visits) == Fraction(5, 100)
assert (front[0] + back[0], front[2] + back[2]) == (17, 13)
assert sum(Fraction(after * visits, now) for _, visits, after, now in [front, back]) == 22
assert "17 → 13" in text and "22 buyers" in text
links = [urlparse(url).path for url in re.findall(r"https://github.com/nomuman/[^\s)\"]+", text)]
assert len({p.split("/")[2] for p in links if p.split("/")[2] != "nomuman"}) == 21
pages = [p for p in links if "/raw/" in p and p.endswith(".html")]
assert sum(p.endswith("static/scene.mp4") for p in links) == 1
assert len(pages) == 8 and len(set(pages)) == 8
assert "/nomuman/nomuman/raw/refs/heads/main/doors.html" in pages
assert all(re.match(r"^/nomuman/[^/]+/raw/refs/heads/(main|master)/.+\.html$", p) for p in pages)
