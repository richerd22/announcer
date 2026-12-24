"""OG image + touch icon for The Announcer: the enamel sign, the board and the platform edge."""
import os, sys
from PIL import Image, ImageDraw, ImageFont
H = os.path.dirname(os.path.abspath(__file__)); OUT = os.environ.get("ANNOUNCER_OUT", "."); F = lambda n, s: ImageFont.truetype(f"{H}/ttf/{n}.ttf", int(s))
P, C, A, S = "#4a0d2b", "#f4efe6", "#ffae2b", 2
W, Hh = 1200 * S, 630 * S; im = Image.new("RGB", (W, Hh), P); d = ImageDraw.Draw(im)
d.text((50 * S, 22 * S), "The", font=F("hammersmith-one-latin-400-normal", 76 * S), fill=C)
size = 200
while d.textlength("Announcer", font=F("hammersmith-one-latin-400-normal", size * S)) < 1090 * S: size += 2
d.text((44 * S, 62 * S), "Announcer", font=F("hammersmith-one-latin-400-normal", size * S), fill=C)
for x in (150, 1040): d.rectangle([x * S, 325 * S, (x + 10) * S, 360 * S], fill="#2a0818")
d.rounded_rectangle([50 * S, 352 * S, 1150 * S, 505 * S], 10 * S, fill="#120a0e", outline="#2a0818", width=8 * S)
f = F("doto-latin-900-normal", 50 * S)
for i, t in enumerate(("We are sorry to announce that", "somebody recorded this.")): d.text((82 * S, (366 + i * 58) * S), t, font=f, fill=A)
d.rectangle([0, 535 * S, W, 588 * S], fill="#c9bdab")
for y in (549, 573):
    for x in range(12, 1200, 24): d.ellipse([(x - 7) * S, (y - 7) * S, (x + 7) * S, (y + 7) * S], fill="#a99b88"); d.ellipse([(x - 5) * S, (y - 6) * S, (x + 5) * S, (y + 4) * S], fill="#e9dfd0")
d.rectangle([0, 588 * S, W, 597 * S], fill="#fff"); d.rectangle([0, 597 * S, W, Hh], fill="#0b0508")
n = sys.argv[1] if len(sys.argv) > 1 else ""; d.text((50 * S, 601 * S), "announcer.cold.fyi" + (f"  -  {n} sources" if n else ""), font=F("atkinson-hyperlegible-next-latin-700-normal", 19 * S), fill=C)
im.resize((1200, 630), Image.LANCZOS).save(f"{OUT}/og.png")
t = Image.new("RGB", (720, 720), P); q = ImageDraw.Draw(t); k = 720 / 64
q.polygon([(x * k, y * k) for x, y in ((10, 25), (21, 25), (41, 11), (41, 53), (21, 39), (10, 39))], fill=C)
for r in (11, 19): q.arc([(39 - r) * k, (32 - r) * k, (39 + r) * k, (32 + r) * k], -42, 42, fill=A, width=int(4.5 * k))
t.resize((180, 180), Image.LANCZOS).save(f"{OUT}/apple-touch-icon.png"); print("og ok")
