"""
Extrai o "objeto" de cada banner de solução (src/assets/solucoes/*.png, gerados por
import-original-assets.mjs) e salva em src/assets/solucoes-objeto/.

Os banners originais têm o objeto sobre branco, sobreposto (multiply) a uma faixa laranja.
Aqui removemos a faixa: dentro dela o canal R equivale ao tom original do objeto.
Resultado: objeto em escala de cinza sobre branco, para usar com mix-blend-mode: multiply.

Uso: python3 scripts/extract-service-objects.py
"""
import glob, os
import numpy as np
from PIL import Image

os.makedirs('src/assets/solucoes-objeto', exist_ok=True)
for f in sorted(glob.glob('src/assets/solucoes/*.png')):
    im = np.asarray(Image.open(f).convert('RGB')).astype(float)
    h, w, _ = im.shape
    R, G, B = im[..., 0], im[..., 1], im[..., 2]
    orange = (R > 225) & (G < 110) & (B < 80)
    cols = np.where(orange.mean(0) > 0.35)[0]
    x0 = cols[0] if len(cols) else w
    gray = 0.299 * R + 0.587 * G + 0.114 * B
    gray[:, x0:] = R[:, x0:]
    ys, xs = np.where(gray < 238)
    pad = 24
    y1, y2 = max(0, ys.min() - pad), min(h, ys.max() + pad)
    x1, x2 = max(0, xs.min() - pad), min(w, xs.max() + pad)
    out = Image.fromarray(np.clip(gray[y1:y2, x1:x2], 0, 255).astype('uint8'), 'L')
    out.point(lambda v: 255 if v > 242 else v).save(f'src/assets/solucoes-objeto/{os.path.basename(f)}', optimize=True)
