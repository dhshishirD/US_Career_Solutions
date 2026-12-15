import os
import subprocess
import fitz
from PIL import Image, ImageDraw, ImageFont

ROOT = r"e:\USC\US_Career_Solutions"
HTML_DIR = os.path.join(ROOT, "tmp_wave3_html")
PDF_DIR = os.path.join(ROOT, "tmp_wave3_pdf")
PREVIEW_DIR = os.path.join(ROOT, "public", "images", "previews")
GUIDE_IMG_DIR = os.path.join(ROOT, "public", "images", "guides")
CHROME = r"C:\Program Files\Google\Chrome\Application\chrome.exe"

for d in (PDF_DIR, PREVIEW_DIR, GUIDE_IMG_DIR):
    os.makedirs(d, exist_ok=True)

TEMPLATES = [
    ("schedule-a-rn-us-resume", 1),
    ("schedule-a-nurse-cover-letter", 1),
    ("stem-opt-form-i983-training-plan-sample", 2),
    ("stem-opt-employer-request-letter", 1),
]

def load_font(size: int, bold: bool = False):
    candidates = (
        [r"C:\Windows\Fonts\segoeuib.ttf", r"C:\Windows\Fonts\arialbd.ttf"]
        if bold
        else [r"C:\Windows\Fonts\segoeui.ttf", r"C:\Windows\Fonts\arial.ttf"]
    )
    for c in candidates:
        if os.path.exists(c):
            return ImageFont.truetype(c, size)
    return ImageFont.load_default()

page_images = {}
for slug, expected_pages in TEMPLATES:
    html_path = os.path.join(HTML_DIR, f"{slug}.html")
    pdf_path = os.path.join(PDF_DIR, f"{slug}.pdf")
    subprocess.run(
        [CHROME, "--headless=new", "--disable-gpu", "--no-pdf-header-footer", f"--print-to-pdf={pdf_path}", "file:///" + html_path.replace("\\", "/")],
        check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL,
    )
    doc = fitz.open(pdf_path)
    pages = [Image.frombytes("RGB", [p.width, p.height], p.samples) for p in [doc[i].get_pixmap(dpi=220) for i in range(min(len(doc), expected_pages))]]
    doc.close()
    page_images[slug] = pages

    out_webp = os.path.join(PREVIEW_DIR, f"{slug}.webp")
    if len(pages) >= 2:
        target_w, pad, gap = 1600, 36, 28
        card_w = (target_w - pad * 2 - gap) // 2
        card_h = int(card_w * (pages[0].height / pages[0].width))
        canvas = Image.new("RGB", (target_w, card_h + pad * 2 + 28), (241, 245, 249))
        draw = ImageDraw.Draw(canvas)
        f_lbl = load_font(18, bold=True)
        for idx in range(2):
            x, y = pad + idx * (card_w + gap), pad + 26
            canvas.paste(pages[idx].resize((card_w, card_h), Image.Resampling.LANCZOS), (x, y))
            draw.rectangle([x, y, x + card_w - 1, y + card_h - 1], outline=(203, 213, 225), width=2)
            draw.text((x, pad), f"PAGE {idx + 1} OF 2", fill=(51, 65, 85), font=f_lbl)
        canvas.save(out_webp, "WEBP", quality=86, method=6)
    else:
        target_w, pad = 1200, 28
        card_w = target_w - pad * 2
        card_h = int(card_w * (pages[0].height / pages[0].width))
        canvas = Image.new("RGB", (target_w, card_h + pad * 2), (241, 245, 249))
        draw = ImageDraw.Draw(canvas)
        canvas.paste(pages[0].resize((card_w, card_h), Image.Resampling.LANCZOS), (pad, pad))
        draw.rectangle([pad, pad, pad + card_w - 1, pad + card_h - 1], outline=(203, 213, 225), width=2)
        canvas.save(out_webp, "WEBP", quality=86, method=6)
    print(f"Preview: {slug}.webp -> {os.path.getsize(out_webp)/1024:.1f} KB")

def build_collage(out_path, title_top, title_main, subtitle, thumbs, bg_rgb=(15, 23, 42), accent_rgb=(37, 99, 235)):
    W, H = 1200, 630
    canvas = Image.new("RGB", (W, H), bg_rgb)
    draw = ImageDraw.Draw(canvas)
    draw.rectangle([0, 0, W, 8], fill=accent_rgb)
    draw.rectangle([48, 44, 62, 66], fill=accent_rgb)
    draw.text((74, 44), "US CAREER SOLUTIONS", fill=(248, 250, 252), font=load_font(18, bold=True))
    draw.text((48, 108), title_top.upper(), fill=(147, 197, 253), font=load_font(16, bold=True))
    words, lines, cur = title_main.split(), [], ""
    for w in words:
        t = (cur + " " + w).strip()
        if len(t) <= 22: cur = t
        else: lines.append(cur); cur = w
    if cur: lines.append(cur)
    y_txt = 142
    for ln in lines[:4]:
        draw.text((48, y_txt), ln, fill=(255, 255, 255), font=load_font(34, bold=True))
        y_txt += 44
    draw.text((48, y_txt + 16), subtitle, fill=(203, 213, 225), font=load_font(19))
    draw.rectangle([48, 535, 360, 575], fill=accent_rgb)
    draw.text((66, 544), "FREE EDITABLE .DOCX TEMPLATES", fill=(255, 255, 255), font=load_font(15, bold=True))
    x_start = 485
    positions = [(x_start + 40, 56, 300), (x_start + 355, 84, 300)]
    for idx, img in enumerate(thumbs[:2]):
        x, y, tw = positions[idx]
        th = int(tw * (img.height / img.width))
        if y + th > H - 24:
            th = H - 24 - y
            tw = int(th * (img.width / img.height))
        canvas.paste(img.resize((tw, th), Image.Resampling.LANCZOS), (x, y))
        draw.rectangle([x, y, x + tw - 1, y + th - 1], outline=(148, 163, 184), width=2)
    for q in (78, 70, 62, 54):
        canvas.save(out_path, "WEBP", quality=q, method=6)
        if os.path.getsize(out_path) / 1024 <= 48:
            print(f"Collage: {os.path.basename(out_path)} -> {os.path.getsize(out_path)/1024:.1f} KB (q={q})")
            return

build_collage(
    os.path.join(GUIDE_IMG_DIR, "schedule-a-nurse-green-card-resume-templates-uscareersolutions.webp"),
    "No PERM · Direct EB-3 Hire",
    "Schedule A Nurse US Resume & Cover Letter",
    "RN ICU Resume + Direct-Hire Hospital Letter",
    [page_images["schedule-a-rn-us-resume"][0], page_images["schedule-a-nurse-cover-letter"][0]],
    bg_rgb=(15, 23, 42),
    accent_rgb=(14, 165, 233),
)

build_collage(
    os.path.join(GUIDE_IMG_DIR, "stem-opt-i983-training-plan-templates-uscareersolutions.webp"),
    "24-Month F-1 Extension",
    "STEM OPT Form I-983 & Employer Request Pack",
    "Section 5 Training Plan + HR Request Email",
    [page_images["stem-opt-form-i983-training-plan-sample"][0], page_images["stem-opt-employer-request-letter"][0]],
    bg_rgb=(17, 24, 39),
    accent_rgb=(37, 99, 235),
)
