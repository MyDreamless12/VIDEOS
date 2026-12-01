"""Clip de prueba (4,5 s) de la Doctora Annia hablando, en 16:9 y 9:16.

Uso: python3 prueba_gancho.py <render 3840x2160 sin fondo de la pose 3> <logo 1 recortado> <carpeta de salida>
El render se obtiene del SVG marca/annia/poses-sin-fondo/pose-3-de-pie-saludando.svg al doble (3840 x 2160).
Sin audio: la voz oficial está pendiente; la boca sigue una sílaba estimada.
"""
import math, os, subprocess, sys, tempfile
from PIL import Image, ImageDraw, ImageFont
sys.path.insert(0, os.path.dirname(__file__))
import annia_rig as R

FPS, DUR = 30, 4.5
NAVY, RED, BG = (36, 90, 167), (253, 78, 87), (243, 246, 251)
FONT = '/usr/share/fonts/opentype/inter/Inter-ExtraBold.otf'
FONT_S = '/usr/share/fonts/opentype/inter/Inter-Medium.otf'
WORDS = [('¿Sabías', .55, ['sa', 'bí', 'as']), ('que', .95, ['que']), ('tu', 1.1, ['tu']), ('cuerpo', 1.25, ['cuer', 'po']),
         ('fabrica', 1.6, ['fa', 'bri', 'ca']), ('cerca', 2.05, ['cer', 'ca']), ('de', 2.35, ['de']), ('un', 2.45, ['un']),
         ('litro', 2.6, ['li', 'tro']), ('de', 2.95, ['de']), ('moco', 3.05, ['mo', 'co']), ('al', 3.4, ['al']), ('día?', 3.5, ['dí', 'a'])]
END_SPEECH = 3.85
BLINKS = [1.35, 3.95]
VOWEL_OPEN = {'a': 1.0, 'á': 1.0, 'o': .8, 'e': .6, 'é': .6, 'i': .5, 'í': .5, 'u': .45}


def ease_back(u, s=1.9):
    u = min(max(u, 0), 1) - 1
    return u * u * ((s + 1) * u + s) + 1


def mouth_at(t):
    for k, (w, t0, syl) in enumerate(WORDS):
        t1 = WORDS[k + 1][1] if k + 1 < len(WORDS) else END_SPEECH
        if t0 <= t < t1:
            u = (t - t0) / (t1 - t0) * len(syl); i = min(int(u), len(syl) - 1); f = u - i
            v = next((VOWEL_OPEN[c] for c in syl[i] if c in VOWEL_OPEN), .6)
            return v * math.sin(math.pi * f) ** .8
    return 0.0


def blink_at(t):
    for b in BLINKS:
        k = round((t - b) * FPS)
        if k in (0, 3): return .5
        if k in (1, 2): return 1.0
    return 0.0


def word_layout(font, maxw):
    lines, cur, x = [], [], 0
    sp = font.getlength(' ')
    for w, t0, _ in WORDS:
        wl = font.getlength(w)
        if cur and x + wl > maxw:
            lines.append(cur); cur, x = [], 0
        cur.append((w, t0, x)); x += wl + sp
    lines.append(cur)
    return lines


def render(fmt, sf3, logo_path, outdir):
    W, H = (1920, 1080) if fmt == '16x9' else (1080, 1920)
    head, body = R.load_layers(sf3)
    logo = Image.open(logo_path).convert('RGBA')
    if fmt == '16x9':
        char_h, foot, cx = 880, 1052, 1440; fsize, txt_x, txt_y, maxw, center = 78, 120, 300, 1000, False
        logo_w, logo_xy = 240, (56, 44); badge_xy = (120, 640); src_xy = (124, 770)
    else:
        char_h, foot, cx = 880, 1650, 540; fsize, txt_x, txt_y, maxw, center = 80, 80, 300, 940, True
        logo_w, logo_xy = 250, (60, 130); badge_xy = (80, 740); src_xy = (84, 868)
    font = ImageFont.truetype(FONT, fsize); fsrc = ImageFont.truetype(FONT_S, 24 if fmt == '16x9' else 26)
    fbadge = ImageFont.truetype(FONT, 44)
    plate = Image.new('RGBA', (logo_w + 36, int(logo_w * logo.height / logo.width) + 28), (0, 0, 0, 0))
    ImageDraw.Draw(plate).rounded_rectangle([0, 0, plate.width - 1, plate.height - 1], 22, fill=(255, 255, 255, 255))
    lg = logo.resize((logo_w, int(logo_w * logo.height / logo.width)), Image.LANCZOS); plate.alpha_composite(lg, (18, 14))
    lines = word_layout(font, maxw); lh = int(fsize * 1.18)
    bg = Image.new('RGBA', (W, H), BG + (255,)); d = ImageDraw.Draw(bg)
    r = int(char_h * .52); d.ellipse([cx - r, foot - char_h * .62 - r, cx + r, foot - char_h * .62 + r], fill=(228, 236, 248, 255))
    bg.alpha_composite(plate, logo_xy)
    tmp = tempfile.mkdtemp(prefix=f'annia_{fmt}_', dir=outdir)
    t_litro = WORDS[8][1]
    for n in range(int(DUR * FPS)):
        t = n / FPS; fr = bg.copy()
        e = ease_back(t / .5); breath = 1 + .008 * math.sin(2 * math.pi * .5 * t)
        tilt = 1.8 * math.sin(2 * math.pi * .35 * t) + (2.0 * math.sin(math.pi * min(max((t - t_litro) / .5, 0), 1)))
        ch = R.pose(head, body, blink_at(t), mouth_at(t), tilt)
        sc = char_h / ch.height * (.6 + .4 * e)
        cw, chh = int(ch.width * sc), int(ch.height * sc * breath)
        if cw > 4 and chh > 4:
            im = ch.resize((cw, chh), Image.LANCZOS)
            if t < .5:
                a = im.getchannel('A').point(lambda v: int(v * min(t / .25, 1))); im.putalpha(a)
            fr.alpha_composite(im, (int(cx - cw / 2), int(foot - chh + 60 * (1 - e))))
        dd = ImageDraw.Draw(fr)
        for li, line in enumerate(lines):
            lw = sum(font.getlength(w) for w, _, _ in line) + font.getlength(' ') * (len(line) - 1)
            ox = (W - lw) / 2 if center else txt_x
            for w, t0, x in line:
                if t < t0: continue
                nxt = next((tt for _, tt, _ in WORDS if tt > t0), END_SPEECH)
                cur = (t0 <= t < max(nxt, t0 + .25)) and t < END_SPEECH + .15
                k = min((t - t0) / .13, 1); s = 1.25 - .25 * ease_back(k)
                col = RED if cur else NAVY
                wi = Image.new('RGBA', (int(font.getlength(w)) + 20, lh + 20), (0, 0, 0, 0))
                ImageDraw.Draw(wi).text((10, 10), w, font=font, fill=col + (255,))
                if s != 1: wi = wi.resize((int(wi.width * s), int(wi.height * s)), Image.LANCZOS)
                px = ox + x - 10 - (wi.width - (font.getlength(w) + 20)) / 2; py = txt_y + li * lh - 10 - (wi.height - (lh + 20)) / 2
                fr.alpha_composite(wi, (int(px), int(py)))
        if t >= t_litro:
            k = ease_back((t - t_litro) / .35, 2.6); label = '≈ 1 litro al día'
            bw, bh = int(fbadge.getlength(label)) + 64, 84
            b = Image.new('RGBA', (bw, bh), (0, 0, 0, 0)); bd = ImageDraw.Draw(b)
            bd.rounded_rectangle([0, 0, bw - 1, bh - 1], 42, fill=RED + (255,)); bd.text((32, 14), label, font=fbadge, fill=(255, 255, 255, 255))
            if k > .02:
                b = b.resize((max(int(bw * k), 1), max(int(bh * k), 1)), Image.LANCZOS)
                fr.alpha_composite(b, (int(badge_xy[0] + bw / 2 - b.width / 2), int(badge_xy[1] + bh / 2 - b.height / 2)))
            dd.text(src_xy, 'Fuente: Cleveland Clinic', font=fsrc, fill=(96, 104, 120, int(255 * min((t - t_litro) / .3, 1))), anchor='lb')
        fr.convert('RGB').save(f'{tmp}/f{n:04d}.png')
    out = f'{outdir}/prueba-annia-gancho-{fmt}.mp4'
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-framerate', str(FPS), '-i', f'{tmp}/f%04d.png', '-c:v', 'libx264', '-pix_fmt', 'yuv420p',
                    '-crf', '18', '-preset', 'slow', '-movflags', '+faststart', out], check=True)
    return out, tmp


if __name__ == '__main__':
    sf3, logo, outdir = sys.argv[1:4]
    os.makedirs(outdir, exist_ok=True)
    for fmt in ('16x9', '9x16'):
        print(render(fmt, sf3, logo, outdir))
