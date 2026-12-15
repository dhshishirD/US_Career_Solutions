import os
import subprocess
import fitz  # PyMuPDF
from PIL import Image, ImageDraw, ImageFont

ROOT = r"e:\USC\US_Career_Solutions"
HTML_DIR = os.path.join(ROOT, "tmp_editorial_html")
PDF_DIR = os.path.join(ROOT, "tmp_editorial_pdf")
PREVIEW_DIR = os.path.join(ROOT, "public", "images", "previews")
GUIDE_IMG_DIR = os.path.join(ROOT, "public", "images", "guides")
LANDING_IMG_DIR = os.path.join(ROOT, "public", "images", "landing")

for d in (PDF_DIR, PREVIEW_DIR, GUIDE_IMG_DIR, LANDING_IMG_DIR):
    os.makedirs(d, exist_ok=True)

CHROME = r"C:\Program Files\Google\Chrome\Application\chrome.exe"

TEMPLATES = [
    ("us-academic-cv-ta-ra-ga", 2),
    ("professor-cold-email-funding", 1),
    ("us-sop-structure-sample", 2),
    ("university-fee-waiver-request-letter", 1),
    ("graduate-financial-need-statement", 1),
    ("us-ats-single-column-resume", 1),
    ("cap-exempt-h1b-cover-letter", 1),
    ("w8ben-remote-contractor-cover-letter", 1),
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
    file_url = "file:///" + html_path.replace("\\", "/")

    subprocess.run(
        [
            CHROME,
            "--headless=new",
            "--disable-gpu",
            "--no-pdf-header-footer",
            f"--print-to-pdf={pdf_path}",
            file_url,
        ],
        check=True,
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )

    doc = fitz.open(pdf_path)
    rendered_pages = []
    for i in range(min(len(doc), expected_pages)):
        pix = doc[i].get_pixmap(dpi=220)
        img = Image.frombytes("RGB", [pix.width, pix.height], pix.samples)
        rendered_pages.append(img)
    doc.close()
    page_images[slug] = rendered_pages

    out_webp = os.path.join(PREVIEW_DIR, f"{slug}.webp")
    if len(rendered_pages) >= 2:
        # Side-by-side 1600px wide
        target_w = 1600
        pad = 36
        gap = 28
        card_w = (target_w - pad * 2 - gap) // 2
        card_h = int(card_w * (rendered_pages[0].height / rendered_pages[0].width))
        canvas_h = card_h + pad * 2 + 28
        canvas = Image.new("RGB", (target_w, canvas_h), (241, 245, 249))
        draw = ImageDraw.Draw(canvas)
        f_lbl = load_font(18, bold=True)

        for idx in range(2):
            x = pad + idx * (card_w + gap)
            y = pad + 26
            resized = rendered_pages[idx].resize((card_w, card_h), Image.Resampling.LANCZOS)
            canvas.paste(resized, (x, y))
            draw.rectangle([x, y, x + card_w - 1, y + card_h - 1], outline=(203, 213, 225), width=2)
            draw.text((x, pad), f"PAGE {idx + 1} OF 2", fill=(51, 65, 85), font=f_lbl)

        canvas.save(out_webp, "WEBP", quality=86, method=6)
    else:
        # Single-page 1200px wide
        target_w = 1200
        pad = 28
        card_w = target_w - pad * 2
        card_h = int(card_w * (rendered_pages[0].height / rendered_pages[0].width))
        canvas = Image.new("RGB", (target_w, card_h + pad * 2), (241, 245, 249))
        draw = ImageDraw.Draw(canvas)
        resized = rendered_pages[0].resize((card_w, card_h), Image.Resampling.LANCZOS)
        canvas.paste(resized, (pad, pad))
        draw.rectangle([pad, pad, pad + card_w - 1, pad + card_h - 1], outline=(203, 213, 225), width=2)
        canvas.save(out_webp, "WEBP", quality=86, method=6)

    kb = os.path.getsize(out_webp) / 1024
    print(f"Preview: {slug}.webp -> {kb:.1f} KB ({len(rendered_pages)} page(s))")


def save_collage_target_kb(img: Image.Image, out_path: str, max_kb: int = 48):
    for q in (78, 70, 62, 54, 46, 38):
        img.save(out_path, "WEBP", quality=q, method=6)
        kb = os.path.getsize(out_path) / 1024
        if kb <= max_kb:
            print(f"Collage: {os.path.basename(out_path)} -> {kb:.1f} KB (q={q})")
            return
    print(f"Collage: {os.path.basename(out_path)} -> {os.path.getsize(out_path)/1024:.1f} KB")


def build_collage(
    out_path: str,
    title_top: str,
    title_main: str,
    subtitle: str,
    thumbs: list,
    bg_rgb=(15, 23, 42),
    accent_rgb=(37, 99, 235),
):
    W, H = 1200, 630
    canvas = Image.new("RGB", (W, H), bg_rgb)
    draw = ImageDraw.Draw(canvas)

    # Top accent hairline
    draw.rectangle([0, 0, W, 8], fill=accent_rgb)

    f_brand = load_font(18, bold=True)
    f_kicker = load_font(16, bold=True)
    f_title = load_font(34, bold=True)
    f_sub = load_font(19, bold=False)

    # Left editorial text column (440px)
    draw.rectangle([48, 44, 62, 66], fill=accent_rgb)
    draw.text((74, 44), "US CAREER SOLUTIONS", fill=(248, 250, 252), font=f_brand)
    draw.text((48, 108), title_top.upper(), fill=(147, 197, 253), font=f_kicker)

    # Wrap main title cleanly
    words = title_main.split()
    lines, cur = [], ""
    for w in words:
        test = (cur + " " + w).strip()
        if len(test) <= 22:
            cur = test
        else:
            lines.append(cur)
            cur = w
    if cur:
        lines.append(cur)

    y_txt = 142
    for ln in lines[:4]:
        draw.text((48, y_txt), ln, fill=(255, 255, 255), font=f_title)
        y_txt += 44

    draw.text((48, y_txt + 16), subtitle, fill=(203, 213, 225), font=f_sub)
    draw.rectangle([48, 535, 360, 575], fill=accent_rgb)
    draw.text((66, 544), "FREE EDITABLE .DOCX TEMPLATES", fill=(255, 255, 255), font=load_font(15, bold=True))

    # Right collage panel (3 or 2 crisp document sheets)
    x_start = 485
    if len(thumbs) == 3:
        positions = [(x_start, 52, 230), (x_start + 225, 86, 230), (x_start + 450, 52, 230)]
    else:
        positions = [(x_start + 40, 56, 300), (x_start + 355, 84, 300)]

    for idx, img in enumerate(thumbs[:3]):
        x, y, tw = positions[idx]
        th = int(tw * (img.height / img.width))
        if y + th > H - 24:
            th = H - 24 - y
            tw = int(th * (img.width / img.height))
        resized = img.resize((tw, th), Image.Resampling.LANCZOS)
        canvas.paste(resized, (x, y))
        draw.rectangle([x, y, x + tw - 1, y + th - 1], outline=(148, 163, 184), width=2)

    save_collage_target_kb(canvas, out_path, max_kb=48)


build_collage(
    os.path.join(GUIDE_IMG_DIR, "usa-graduate-assistantship-cv-templates-uscareersolutions.webp"),
    "Fully Funded USA Fall 2026",
    "Graduate Assistantship CV, Cold Email & SOP Pack",
    "Academic CV (TA/RA/GA) + Professor Email + SOP",
    [
        page_images["us-academic-cv-ta-ra-ga"][0],
        page_images["professor-cold-email-funding"][0],
        page_images["us-sop-structure-sample"][0],
    ],
)

build_collage(
    os.path.join(GUIDE_IMG_DIR, "us-university-fee-waiver-letter-templates-uscareersolutions.webp"),
    "Save $75-$105 Per Application",
    "US University Fee Waiver & Need Statement Pack",
    "Formal Waiver Request + Financial Need Statement",
    [
        page_images["university-fee-waiver-request-letter"][0],
        page_images["graduate-financial-need-statement"][0],
    ],
    bg_rgb=(17, 24, 39),
    accent_rgb=(14, 165, 233),
)

build_collage(
    os.path.join(GUIDE_IMG_DIR, "cap-exempt-h1b-ats-resume-templates-uscareersolutions.webp"),
    "No Lottery · Year-Round Filing",
    "Cap-Exempt H-1B Resume & Cover Letter Pack",
    "Single-Column US ATS Resume + Hospital/Uni Letter",
    [
        page_images["us-ats-single-column-resume"][0],
        page_images["cap-exempt-h1b-cover-letter"][0],
    ],
    bg_rgb=(15, 23, 42),
    accent_rgb=(245, 158, 11),
)

build_collage(
    os.path.join(LANDING_IMG_DIR, "us-remote-w8ben-contractor-templates-uscareersolutions.webp"),
    "Earn USD From Home · No Visa",
    "US Remote W-8BEN Resume & Contractor Letter",
    "US-Standard Resume + IRS W-8BEN Cover Letter",
    [
        page_images["us-ats-single-column-resume"][0],
        page_images["w8ben-remote-contractor-cover-letter"][0],
    ],
    bg_rgb=(6, 44, 38),
    accent_rgb=(16, 185, 129),
)
