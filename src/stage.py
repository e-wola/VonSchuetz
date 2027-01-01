# python src/stage.py : portrait.png -> site/img/buehne-*.webp. Hero figure as lit on a dark stage:
# both sides of the silhouette fall into shadow, the body fades to nothing towards the bottom, the cool rim light is removed.
import numpy as np
from PIL import Image, ImageFilter
i = Image.open('src/img-raw/portrait.png').convert('RGBA'); a = np.asarray(i.getchannel('A')).astype(float) / 255
ys, xs = np.where(a > .08); x0, x1, y0, y1 = xs.min(), xs.max() + 1, ys.min(), ys.max() + 1
i = i.crop((x0, y0, x1, y1)); a = a[y0:y1, x0:x1]; h, w = a.shape; p = np.asarray(i.convert('RGB')).astype(float) / 255
smooth = lambda t: (lambda t: t * t * (3 - 2 * t))(np.clip(t, 0, 1))
X, Y = np.meshgrid(np.arange(w), np.arange(h)); y = Y / h
l = np.array([np.argmax(r > .3) if (r > .3).any() else w / 2 for r in a]); r = np.array([w - np.argmax(q[::-1] > .3) if (q > .3).any() else w / 2 for q in a])
k = np.ones(41) / 41; pad = lambda v: np.convolve(np.pad(v, 20, 'edge'), k, 'valid'); l, r = pad(l), pad(r)
dl, dr = X - l[:, None], r[:, None] - X; body = smooth((y - .36) / .12)          # head and neck keep their full light
edge = smooth(dl / (w * .25)) * smooth(dr / (w * .36)); s = 1 - body * .80 * (1 - edge)
mid = np.exp(-((X / w - .41) / .17) ** 4) * (1 - smooth((y - .50) / .25)); s = s + (1 - s) * mid    # neck, collar and shirt stay clear
s *= 1 - .55 * smooth((y - .48) / .34)                                             # body darkens downwards
s = np.asarray(Image.fromarray((s * 255).astype('uint8')).filter(ImageFilter.GaussianBlur(14))) / 255
for c in (1, 2): p[..., c] = np.minimum(p[..., c], p[..., 0])                  # no cool rim light, skin stays
ink = np.array([20, 21, 23]) / 255; out = p * s[..., None] + ink * (1 - s[..., None]) * .55
fade = 1 - smooth((y - .60) / .33); fade *= 1 - smooth((y - .45) / .15) * (1 - smooth(X / (w * .16)) * smooth((w - X) / (w * .16)))  # lower corners dissolve
o = Image.fromarray((np.dstack([np.clip(out, 0, 1), a * fade]) * 255).astype('uint8'))
o = o.crop((0, 0, w, int(h * .94))); print(o.size)
for n, W in ((560, 560), (680, 680), (1000, o.width)): o.resize((W, round(o.height * W / o.width)), Image.LANCZOS).save(f'site/img/buehne-{n}.webp', quality=72 if n < 1000 else 82, method=6)
