# Needs: pip install potracer pillow numpy. Traces the client's logo (logo-original.webp) into vectors in the site colours.
import numpy as np, potrace
from PIL import Image
im = Image.open('src/logo/logo-original.webp').convert('RGBA'); w = Image.new('RGBA', im.size, 'white'); w.alpha_composite(im); K = 2
p = np.asarray(w.convert('RGB').resize((im.width * K, im.height * K), Image.LANCZOS)).astype(int); red = (p[..., 0] - p[..., 1]) > 78; blk = (p.max(2) < 128) & ~red
Y, X = np.mgrid[0:p.shape[0], 0:p.shape[1]] / K
def trace(m):
    f = lambda q: f'{q.x / K:.1f} {q.y / K:.1f}'; o = []
    for c in potrace.Bitmap(~m).trace(turdsize=60, alphamax=1.0, opttolerance=.6):
        o.append('M' + f(c.start_point) + ''.join((f'L{f(s.c)}L{f(s.end_point)}' if s.is_corner else f'C{f(s.c1)} {f(s.c2)} {f(s.end_point)}') for s in c.segments) + 'Z')
    return ''.join(o)
S = trace(red & (X < 645)); P = trace(blk & (X < 645)); N = trace(blk & (X > 700) & (Y < 430)); T = trace(blk & (X > 700) & (Y >= 430))
g = lambda d, c: f'<path fill="{c}" fill-rule="evenodd" d="{d}"/>'; bar = lambda c, y=109, h=433: f'<path fill="{c}" d="M666 {y}h10v{h}h-10z"/>'
svg = lambda vb, body: f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vb}">{body}</svg>'
def out(n, s): open(f'site/{n}', 'w', encoding='utf-8', newline='\n').write(s); print(n, len(s))
for n, ink, r in (('img/logo.svg', '#141517', '#b3243e'), ('img/logo-hell.svg', '#ffffff', '#d63a57')): out(n, svg('84 102 1848 450', g(P, ink) + g(S, r) + bar(r) + g(N, ink) + g(T, ink)))
# phones: without the small line, name centred beside the mark
out('img/logo-hell-kurz.svg', svg('84 102 1848 450', g(P, '#ffffff') + g(S, '#d63a57') + bar('#d63a57') + f'<g transform="translate(0 48)">{g(N, "#ffffff")}</g>'))
mark = g(P, '#ffffff') + g(S, '#d63a57')   # mark spans 84..624 x 104..552
out('favicon.svg', svg('0 0 64 64', f'<rect width="64" height="64" rx="14" fill="#141517"/><g transform="translate(32 32) scale(.096) translate(-354 -328)">{mark}</g>'))
