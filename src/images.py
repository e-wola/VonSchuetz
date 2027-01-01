# python src/images.py : src/img-raw/<name>.png -> site/img/*.webp. Then run node build.mjs
# Cut-outs (transparent PNG) are trimmed and written as -560 and -1000; photos as -800 and -1536
import glob, os
from PIL import Image, ImageEnhance
for f in glob.glob('src/img-raw/*.png'):
    n = os.path.basename(f)[:-4]
    if n in ('scheibe', 'portrait', 'abend', 'kanzlei') or (os.path.exists(f'site/img/{n}-800.webp') or os.path.exists(f'site/img/{n}-1000.webp')) and max(os.path.getmtime(x) for x in glob.glob(f'site/img/{n}-*.webp')) > os.path.getmtime(f): continue  # up to date
    i = Image.open(f); cut = i.mode == 'RGBA'
    if cut: i = i.crop(i.getchannel('A').point(lambda a: 255 if a > 20 else 0).getbbox())
    else: i = i.convert('RGB')
    for w in ((560, i.width) if cut else (800, 1536)):
        o = f'site/img/{n}-{1000 if cut and w != 560 else w}.webp'
        i.resize((w, round(i.height * w / i.width)), Image.LANCZOS).save(o, quality=82, method=6)
    print(n, i.size)
# small objects on the hero panels (220 px high)
for n in ('scheibe', 'atlas'):
    i = Image.open(f'src/img-raw/{n}.png').convert('RGBA'); i = i.crop(i.getchannel('A').point(lambda a: 255 if a > 20 else 0).getbbox())
    i = i.resize((round(i.width * 220 / i.height), 220), Image.LANCZOS); i = ImageEnhance.Brightness(i).enhance(1.75) if n == 'atlas' else i; i.save(f'site/img/obj-{n}.webp', quality=86); print('obj', n, i.size)
# hero background: toned down to near grey here, so the browser needs no live filter while scrolling
i = ImageEnhance.Color(Image.open('src/img-raw/buero.png').convert('RGB')).enhance(.3)
for w in (800, 1536): i.resize((w, round(i.height * w / i.width)), Image.LANCZOS).save(f'site/img/buero-{w}.webp', quality=82, method=6)
