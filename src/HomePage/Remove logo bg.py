"""Remove a white / near-white background from a logo and save a clean transparent PNG.

Usage:  python remove-logo-bg.py Newlogo.png            -> Newlogo-transparent.png
        python remove-logo-bg.py in.png out.png
Needs:  pip install pillow numpy
"""
import sys
import numpy as np
from PIL import Image

src = sys.argv[1]
dst = sys.argv[2] if len(sys.argv) > 2 else src.rsplit(".", 1)[0] + "-transparent.png"

rgb = np.asarray(Image.open(src).convert("RGB")).astype(np.float32)

# how "not-white" each pixel is (0 = pure white, 1 = fully coloured/dark)
lo, hi = 200.0, 246.0                      # <=200 fully opaque, >=246 fully transparent
m = rgb.min(axis=2)
alpha = np.clip((hi - m) / (hi - lo), 0, 1)

# un-mix the white halo from anti-aliased edge pixels so no white fringe remains
a = np.maximum(alpha, 1e-3)[..., None]
color = np.clip((rgb - (1 - a) * 255.0) / a, 0, 255)

out = np.dstack([color, alpha * 255.0]).astype(np.uint8)
Image.fromarray(out, "RGBA").save(dst, optimize=True)
print("saved", dst)