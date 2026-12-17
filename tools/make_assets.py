#!/usr/bin/env python3
"""Generate assets/print.png and assets/demo.gif with PIL.

Reflects the real UI: sage green / dark cream, a plate mark, weekly
staircase step cards and a 7-day meal calendar. Deterministic.
"""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
ASSETS = ROOT / "assets"
BG = (23, 26, 18)
PANEL = (38, 42, 30)
PANEL2 = (48, 54, 38)
LINE = (70, 80, 58)
SAGE = (168, 195, 160)
SAGE2 = (125, 155, 116)
CREAM = (243, 236, 217)
MUTED = (182, 189, 164)
APRICOT = (232, 176, 106)
SKY = (157, 184, 196)
ROSE = (217, 154, 138)

FD = "/usr/share/fonts/truetype/dejavu/"


def font(size, bold=False):
    name = "DejaVuSans-Bold.ttf" if bold else "DejaVuSans.ttf"
    try:
        return ImageFont.truetype(FD + name, size)
    except OSError:
        return ImageFont.load_default()


STEPS = [
    ("WEEK 1", "One screen-free meal", APRICOT),
    ("WEEK 2", "Fork down between bites", APRICOT),
    ("WEEK 3", "Add one vegetable", SAGE),
    ("WEEK 4", "Add a colour to the plate", SAGE),
    ("WEEK 5", "Notice first three bites", APRICOT),
    ("WEEK 6", "Sit down to eat", APRICOT),
]
DAYS = ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"]
MEALS = ["Breakfast", "Lunch", "Dinner"]
# week-6 calendar fill pattern (category colour or None), 7 days x 3 meals
CAL = [
    [APRICOT, SAGE, None], [None, APRICOT, SAGE], [SAGE, None, APRICOT],
    [APRICOT, None, SAGE], [None, SAGE, APRICOT], [SAGE, APRICOT, None],
    [None, APRICOT, SAGE],
]


def wrap(draw, text, fnt, width):
    words, lines, cur = text.split(), [], ""
    for w in words:
        trial = (cur + " " + w).strip()
        if draw.textlength(trial, font=fnt) <= width:
            cur = trial
        else:
            lines.append(cur)
            cur = w
    if cur:
        lines.append(cur)
    return lines


def draw_scene(highlight=-1, cal_week=6):
    W, H = 1280, 800
    img = Image.new("RGB", (W, H), BG)
    d = ImageDraw.Draw(img)
    # soft glows
    for cx, cy, r, col in [(1150, -60, 380, (46, 58, 38)), (-80, 320, 320, (35, 42, 28))]:
        d.ellipse([cx - r, cy - r, cx + r, cy + r], fill=col)
    # plate mark
    d.ellipse([48, 42, 132, 126], fill=(38, 42, 30), outline=SAGE, width=4)
    d.ellipse([68, 62, 112, 106], fill=(57, 67, 47))
    d.polygon([(90, 104), (76, 74), (90, 58), (104, 74)], fill=SAGE)
    d.text((152, 48), "ARA 1109", font=font(40, True), fill=SAGE)
    d.text((152 + d.textlength("ARA 1109 ", font=font(40, True)), 48),
           "· Mindful Eating Plan", font=font(40, True), fill=CREAM)
    d.text((154, 100), "One small step a week toward calmer, more attentive meals.", font=font(19), fill=MUTED)
    # language pills
    x = 1010
    for lab, on in [("EN", True), ("PT", False), ("ES", False)]:
        d.rounded_rectangle([x, 52, x + 64, 92], 20, fill=SAGE if on else PANEL, outline=LINE)
        d.text((x + 17, 62), lab, font=font(18, True), fill=(28, 36, 22) if on else MUTED)
        x += 74
    # stats
    stats = [("37/100", "Baseline habit coverage"), ("64/100", "Projected coverage"),
             ("55", "Total practices"), ("6", "Active steps at the end")]
    x = 48
    for v, k in stats:
        d.rounded_rectangle([x, 150, x + 284, 238], 20, fill=PANEL, outline=LINE)
        d.text((x + 20, 164), v, font=font(38, True), fill=SAGE)
        d.text((x + 20, 210), k, font=font(15), fill=MUTED)
        x += 300
    # staircase
    d.text((48, 262), "Weekly steps", font=font(22, True), fill=CREAM)
    base_y, card_w, gap = 500, 188, 10
    for i, (wk, title, col) in enumerate(STEPS):
        x = 48 + i * (card_w + gap)
        top = base_y - 150 - i * 16
        sel = i == highlight
        d.rounded_rectangle([x, top, x + card_w, base_y], 16, fill=PANEL2 if sel else PANEL,
                            outline=SAGE if sel else LINE, width=3 if sel else 1)
        d.text((x + 14, top + 14), wk, font=font(13, True), fill=APRICOT)
        y = top + 40
        for line in wrap(d, title, font(17, True), card_w - 28)[:3]:
            d.text((x + 14, y), line, font=font(17, True), fill=CREAM)
            y += 22
        d.ellipse([x + 14, base_y - 34, x + 30, base_y - 18], fill=col)
    # meal calendar
    d.text((48, 524), f"Meal calendar · Week {cal_week}", font=font(22, True), fill=CREAM)
    col_w, gap = 162, 10
    for di, day in enumerate(DAYS):
        x = 48 + di * (col_w + gap)
        d.rounded_rectangle([x, 562, x + col_w, 762], 16, fill=PANEL, outline=LINE)
        d.text((x + 14, 574), day, font=font(14, True), fill=SAGE)
        for mi, meal in enumerate(MEALS):
            y = 602 + mi * 52
            col = CAL[di][mi] if cal_week >= 3 else (CAL[di][mi] if (di + mi) % 3 == 0 else None)
            d.rounded_rectangle([x + 10, y, x + col_w - 10, y + 44], 10, fill=(26, 30, 20), outline=LINE)
            if col:
                d.rectangle([x + 10, y + 6, x + 15, y + 38], fill=col)
            d.text((x + 22, y + 6), meal.upper(), font=font(10), fill=MUTED)
            d.text((x + 22, y + 21), "practice" if col else "— free", font=font(13, bool(col)),
                   fill=CREAM if col else (109, 119, 96))
    return img


def main():
    ASSETS.mkdir(exist_ok=True)
    print_img = draw_scene(highlight=5, cal_week=6)
    print_img.save(ASSETS / "print.png")
    frames = []
    for i in range(6):
        frames.append(draw_scene(highlight=i, cal_week=i + 1).resize((960, 600)))
    frames.append(frames[-1])
    frames[0].save(ASSETS / "demo.gif", save_all=True, append_images=frames[1:],
                   duration=650, loop=0, optimize=True)
    print("wrote", ASSETS / "print.png", "and", ASSETS / "demo.gif")


if __name__ == "__main__":
    main()
