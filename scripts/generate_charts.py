#!/usr/bin/env python3
"""Generate unique vector-crisp engineering charts (.webp) and 1200x630 OG images (.jpg) for alloygauge.site."""
from __future__ import annotations

import argparse
import json
from pathlib import Path
import numpy as np
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
DATA_DIR = ROOT / "data" / "charts"
OUT_DIR = ROOT / "static" / "charts"

PALETTE = ["#b45309", "#1c1917", "#15803d", "#0369a1", "#991b1b"]


def _load_font(size: int, bold: bool = False):
    candidates = [
        "C:/Windows/Fonts/arialbd.ttf" if bold else "C:/Windows/Fonts/arial.ttf",
        "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf" if bold else "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
    ]
    for p in candidates:
        if Path(p).exists():
            return ImageFont.truetype(p, size)
    return ImageFont.load_default()


def render_chart(spec: dict, slug: str) -> tuple[Path, Path]:
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    webp_path = OUT_DIR / f"{slug}.webp"
    og_path = OUT_DIR / f"{slug}-og.jpg"
    tmp_png = OUT_DIR / f"{slug}.tmp.png"

    plt.rcParams.update({"font.family": "DejaVu Sans", "axes.edgecolor": "#a8a29e"})
    fig, ax = plt.subplots(figsize=(10.0, 5.625), dpi=120)
    fig.patch.set_facecolor("#faf9f6")
    ax.set_facecolor("#f4f2ed")

    chart_type = spec.get("chart_type", "bar")
    title = spec.get("chart_title", slug)
    xlabel = spec.get("x_label", "Alloy / Finish")
    ylabel = spec.get("y_label", "Measured Value")
    series = spec.get("series", [])

    if chart_type == "bar":
        cats = spec.get("x_values", [])
        x = np.arange(len(cats))
        n = max(1, len(series))
        w = 0.72 / n
        for idx, s in enumerate(series):
            vals = s.get("values", [])
            off = (idx - (n - 1) / 2.0) * w
            bars = ax.bar(x + off, vals, width=w * 0.9, label=s.get("name", f"Metric {idx+1}"), color=PALETTE[idx % len(PALETTE)], alpha=0.92)
            for b in bars:
                h = b.get_height()
                ax.text(b.get_x() + b.get_width() / 2.0, h, f"{h:.1f}", ha="center", va="bottom", fontsize=8.5, color="#1c1917")
        ax.set_xticks(x)
        ax.set_xticklabels(cats, fontsize=9)
    else:
        xv = spec.get("x_values", [])
        for idx, s in enumerate(series):
            ls = "--" if s.get("dashed") else "-"
            ax.plot(xv, s.get("values", []), linestyle=ls, linewidth=2.4, marker="s" if not s.get("dashed") and len(xv) <= 15 else None, markersize=4.5, label=s.get("name", f"Curve {idx+1}"), color=PALETTE[idx % len(PALETTE)])
        if spec.get("x_log"):
            ax.set_xscale("log")

    if "threshold" in spec and isinstance(spec["threshold"], dict):
        th = spec["threshold"]
        ax.axhline(th["value"], color="#991b1b", linestyle=":", linewidth=1.8, label=th.get("label", "Threshold"))

    ax.set_title(title, fontsize=13, fontweight="bold", color="#1c1917", pad=12, loc="left")
    ax.set_xlabel(xlabel, fontsize=10, color="#44403c")
    ax.set_ylabel(ylabel, fontsize=10, color="#44403c")
    ax.grid(True, which="both", linestyle="--", linewidth=0.6, color="#d6d3cd")
    ax.spines["top"].set_visible(False)
    ax.spines["right"].set_visible(False)
    if series:
        ax.legend(frameon=True, facecolor="#faf9f6", edgecolor="#d6d3cd", fontsize=8.8)

    fig.text(0.99, 0.015, "alloygauge.site | Precision Strip & Plating Data", ha="right", va="bottom", fontsize=8, color="#78716c")
    plt.tight_layout(rect=[0, 0.03, 1, 1])
    fig.savefig(tmp_png, dpi=120)
    plt.close(fig)

    with Image.open(tmp_png) as im:
        im_rgb = im.convert("RGB").resize((1200, 675), Image.Resampling.LANCZOS)
        im_rgb.save(webp_path, format="WEBP", quality=88, method=6)

        og = Image.new("RGB", (1200, 630), (28, 25, 23))
        draw = ImageDraw.Draw(og)
        draw.rectangle([0, 0, 1200, 10], fill=(217, 119, 6))
        draw.rectangle([0, 588, 1200, 630], fill=(41, 37, 36))

        draw.text((48, 32), f"ALLOYGAUGE.SITE  |  {spec.get('standard_ref', 'MATERIALS HANDBOOK')}", fill=(245, 158, 11), font=_load_font(20, True))
        headline = spec.get("article_title", title)
        words, lines, cur = headline.split(), [], ""
        for w in words:
            t = (cur + " " + w).strip()
            if len(t) > 42 and cur:
                lines.append(cur)
                cur = w
            else:
                cur = t
        if cur:
            lines.append(cur)
        y = 72
        for ln in lines[:2]:
            draw.text((48, y), ln, fill=(250, 249, 246), font=_load_font(32, True))
            y += 42

        thumb = im_rgb.resize((720, 405), Image.Resampling.LANCZOS)
        og.paste(thumb, (432, 168))
        draw.rectangle([431, 167, 1152, 573], outline=(120, 113, 108), width=2)

        metric_box = spec.get("og_metric", "Materials Test Data")
        draw.rectangle([48, 185, 398, 330], fill=(41, 37, 36), outline=(217, 119, 6), width=2)
        draw.text((66, 205), "ALLOY BENCHMARK", fill=(245, 158, 11), font=_load_font(16, True))
        mlines, mcur = [], ""
        for w in metric_box.split():
            t = (mcur + " " + w).strip()
            if len(t) > 24 and mcur:
                mlines.append(mcur)
                mcur = w
            else:
                mcur = t
        if mcur:
            mlines.append(mcur)
        my = 238
        for ml in mlines[:3]:
            draw.text((66, my), ml, fill=(250, 249, 246), font=_load_font(22, True))
            my += 28

        draw.text((48, 598), "AlloyGauge Engineering  |  Strip Metallurgy & Surface Finish Reference", fill=(214, 211, 209), font=_load_font(18, False))
        og.save(og_path, format="JPEG", quality=88, optimize=True)

    if tmp_png.exists():
        tmp_png.unlink()
    return webp_path, og_path


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--slug", help="Generate charts for a single slug")
    args = parser.parse_args()
    DATA_DIR.mkdir(parents=True, exist_ok=True)
    files = [DATA_DIR / f"{args.slug}.json"] if args.slug else sorted(DATA_DIR.glob("*.json"))
    for f in files:
        if not f.exists():
            raise FileNotFoundError(f"Missing chart spec: {f}")
        spec = json.loads(f.read_text(encoding="utf-8"))
        w, o = render_chart(spec, f.stem)
        print(f"Generated {w.name} and {o.name}")


if __name__ == "__main__":
    main()
