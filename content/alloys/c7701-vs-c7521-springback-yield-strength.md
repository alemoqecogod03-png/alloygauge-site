---
title: "C7701 vs. C7521: Springback & High-Frequency Skin Limits"
seoTitle: "C7701 vs C7521 Springback & Skin Limits | AlloyGauge"
description: "Quantify C7701 vs C7521 yield strength, die springback compensation, and true mu_r=1.0 high-frequency eddy-current shielding ceilings."
date: 2026-12-27T10:24:00Z
lastmod: 2026-12-27T10:24:00Z
authorId: "copper-strip-desk"
category: "Copper Alloys"
standardRef: "ASTM B122 / IEEE 299"
url: "/c7701-vs-c7521-springback-yield-strength/"
takeaway: "Raising zinc from 18% in C7521 to 27% in C7701 lifts 1/2H yield strength and punch springback angle by ~1.5 degrees while lowering electrical conductivity from 6.2% to 4.8% IACS. Above 100 MHz both alloys share mu_r=1.0 and deliver similar solid-wall absorption (~40 to 65 dB fixture ceiling limited primarily by seam slots and apertures)."
chartImage: "/charts/nickel-silver-c7521-c7701-coupons.webp"
ogImage: "/charts/nickel-silver-c7521-c7701-coupons-og.jpg"
chartAlt: "Side-by-side macro photograph of brushed nickel-silver test coupons on dark slate showing cold-rolled grain versus etched microstructure"
figcaption: "Cold-rolled C7521/C7701 nickel silver coupons displaying parallel grain directionality beside etched crystal boundaries."
related:
  - "c7521-vs-c7701-nickel-silver-emi-shield-can-formability"
  - "beryllium-copper-c17200-emi-fingerstock-stress-relaxation"
faqs:
  - q: "Why does C7701 spring back more than C7521 in the same progressive forming station?"
    a: "C7701 contains 27% zinc instead of 18%, producing stronger solid-solution hardening, higher yield strength-to-modulus ratio (sy/E), and ~1.2 to 2.0 degrees greater elastic recovery."
  - q: "Does C7521 shield much better than C7701 at 2.4 GHz due to higher % IACS?"
    a: "No. While C7521 conducts ~29% better (6.2% vs 4.8% IACS), solid wall attenuation at 2.4 GHz already far exceeds practical PCB shield aperture and via-stitching leakage ceilings (~45 to 60 dB)."
  - q: "Why can non-magnetic mu_r=1.0 nickel silvers struggle below 5 MHz magnetic fields?"
    a: "Near-field H-field skin depth scales inversely with square root of permeability and conductivity; low-mu_r nickel silver stays thinner than one skin depth below ~2 MHz, limiting eddy cancellation."
  - q: "When should designers switch from C7521 1/2H to C7701 1/2H or extra-hard strip?"
    a: "Specify C7701 when stamping slim two-piece snap covers or spring ground clips that need elevated elastic deflection retention without cracking tight 1.2t bend flanks."
citations:
  - code: "ASTM B122/B122M"
    title: "Standard Specification for Copper-Nickel-Zinc Alloy (Nickel Silver) Plate, Sheet, Strip, and Rolled Bar"
    publisher: "ASTM International"
    url: "https://store.astm.org/b0122_b0122m-26.html"
  - code: "IEEE Std 299"
    title: "IEEE Standard Method for Measuring the Effectiveness of Electromagnetic Shielding Enclosures"
    publisher: "IEEE"
    url: "https://standards.ieee.org/ieee/299/3090/"
  - code: "DIN EN 1652"
    title: "Copper and copper alloys — Plate, sheet, strip and circles for general purposes"
    publisher: "CEN / DIN"
    url: "https://www.iso.org/standard/81744.html"
  - code: "IEC 61000-4-3"
    title: "Electromagnetic compatibility — Radiated, radio-frequency, electromagnetic field immunity test"
    publisher: "IEC"
    url: "https://webstore.iec.ch/en/publication/59849"
---

Hardware engineers routinely swap C7521 (64Cu-18Ni-18Zn) and C7701 (55Cu-18Ni-27Zn) across two-piece RF covers and spring-latch EMI shields, treating the two grades as drop-in equivalents. They are not. Both carry 18% nickel for atmospheric tarnish stability, but the 9% zinc shift moves yield strength, springback angle, and die compensation sharply while barely moving practical GHz isolation. The mechanical delta is real; the shielding delta is mostly fixture noise.

## Mechanical Springback & High-Frequency Physics Comparison

| Property Parameter (0.20 mm Strip, 1/2H) | C7521 Nickel Silver | C7701 Nickel Silver | Engineering Consequence |
| --- | --- | --- | --- |
| Nominal Alloy Composition (ASTM B122) | 64Cu – 18Ni – 18Zn | 55Cu – 18Ni – 27Zn | Higher Zn raises solid-solution strength |
| 0.2% Yield Strength (1/2H Temper) | 380 – 460 MPa | 440 – 540 MPa | C7701 holds clip detent force stronger |
| Elastic Modulus E | 124 – 130 GPa | 124 – 130 GPa | Shared stiffness; σ<sub>y</sub>/E drives recovery |
| Typical 90° Wipe Springback Angle | +2.8° to +4.2° | +4.0° to +6.0° | Mixed coils jam cover snap fit |
| Conductivity (% IACS) &amp; Permeability | 6.2% IACS / &mu;<sub>r</sub> &approx; 1.0 | 4.8% IACS / &mu;<sub>r</sub> &approx; 1.0 | Minimal real-world HF difference above 100 MHz |
| Practical PCB Enclosure Isolation (2.4 GHz) | ~45 – 62 dB (seam-limited) | ~44 – 60 dB (seam-limited) | Aperture &amp; via pitch cap total enclosure SE |

## Springback Angle Shift & Yield Strength Ratio

Elastic recovery after a 90° progressive die wiping stroke scales with the yield-to-modulus ratio, σ<sub>y</sub>/E. Take a mid-temper C7521 at 420 MPa over 127 GPa: the ratio is 3.31 × 10⁻³. C7701 at 490 MPa over the same modulus gives 3.86 × 10⁻³ — a 16.6% jump in elastic recovery. On a 90° wipe that maps to roughly +1.2° to +2.0° of extra springback, which is exactly the spread between the two rows in the table above.

The practical consequence shows up fast. A progressive die ground and coined for C7521 overbend targets, then fed a mislabeled C7701 coil, flares two-piece frame sidewalls outward by about 1.5°. Those flared walls push perimeter solder feet above the 0.05 mm optical coplanarity limit, and the snap-cover retention dimples lose preload — the lid rattles or pops free under 2 N of lateral shock. Re-coining the wipe heel by 1.5° to 2.0° and tightening the overbend clearance by 0.01–0.02 mm per side restores the fit, but only if the alloy grade is locked before the blocks are ground. Per <a href="https://store.astm.org/b0122_b0122m-26.html" rel="noopener noreferrer">ASTM B122 strip temper tolerances</a>, yield bands overlap enough between tempers that a coil certificate alone will not flag the substitution — only a first-article springback check will.

![Macro photograph of a 90-degree folded nickel-silver alloy corner displaying smooth grain flow without cracks](/charts/nickel-silver-bend-grain-metallography.webp "90-degree bend grain flow along rolled nickel silver corner showing ductile deformation zone.")

## Realistic Physical Boundaries of &mu;<sub>r</sub>(f) & Skin-Depth Attenuation

Textbook Schelkunoff solid-plate equations tempt analysts into computing absorption losses past several hundred dB at gigahertz by stacking skin depths inside thick walls. Real board-level enclosures measured per <a href="https://standards.ieee.org/ieee/299/3090/" rel="noopener noreferrer">IEEE Std 299</a> never observe those numbers. Seam contact impedance, corner fold reliefs, and PCB ground via pitch cap practical isolation around 40 to 65 dB across 1–6 GHz.

Run the skin depth math at 2.4 GHz. For C7521 at 6.2% IACS (σ ≈ 3.59 × 10⁶ S/m), δ = 1/√(πfμσ) ≈ 27 µm. For C7701 at 4.8% IACS (σ ≈ 2.78 × 10⁶ S/m), δ ≈ 30.8 µm. Both sit roughly seven times thinner than a standard 0.20 mm roof, so solid-wall penetration is negligible for either alloy. The 1.4% IACS gap buys about 1 dB of bulk absorption — invisible next to a 20 mm seam slot, which radiates at λ/20 ≈ 6.25 mm at 2.4 GHz and dominates the measured ceiling.

Below roughly 2 MHz the picture inverts. Near-field H-field skin depth scales as 1/√(μ<sub>r</sub>σ), and with μ<sub>r</sub> = 1.0 both alloys stay thinner than one skin depth, so eddy cancellation is weak. That is why non-magnetic nickel silvers underperform ferrous covers for low-frequency magnetic coupling — a different failure mode than the GHz aperture limit. Validate seam-limited versus bulk absorption interactively in our <a href="/calculator/">Metal Shielding Effectiveness SE(dB) Calculator</a>, or compare low-frequency ferrous skin absorption inside <a href="/alloys/spte-tinplate-vs-sus304-shield-cover-shielding-effectiveness/">SPTE tinplate shield covers</a>.

## Shop-Floor Coil Selection & Formability Rules

1. **Lock alloy grade strictly before hardening progressive wipe blocks.** Never substitute C7701 for C7521 on the fly without adjusting overbend coining clearances and wipe-steel heel angles.
2. **Keep C7521 for deep draws and unplated folded frames.** Lower work-hardening preserves smooth 0.6t–0.8t tight bend margins and clean bare solderability compared with zinc-heavy strip.
3. **Reserve C7701 for spring-temper snap lids and retention clips.** When thin 0.15 mm spring clips must clear 500+ MPa deflection stress without permanent set, step up to C7701 1/2H or consult our <a href="/alloys/c7521-vs-c7701-nickel-silver-emi-shield-can-formability/">C7521 vs C7701 formability benchmark</a>.
4. **Orient transverse grain carefully across tight corner ears.** Align critical snap detents along longitudinal strip grain to stop micro-fissures under high-speed cyclic forming.

## When Does the 1.4% IACS Gap Actually Matter?

Almost never at board level. The gap matters only when the shield wall itself is the dominant loss path — a solid, seam-free, gasketed cavity with no apertures larger than λ/50, or a low-frequency magnetic application where μ<sub>r</sub> and σ both enter the skin-depth term. For a stamped two-piece cover with snap dimples and a 0.3 mm perimeter gap, aperture leakage sets the floor at 45–60 dB regardless of alloy. Choose C7701 for its yield strength and spring retention, not for shielding. Choose C7521 when formability and solderability outweigh clip stiffness. The progressive die springback angle is the number that will actually bite you on the floor.
