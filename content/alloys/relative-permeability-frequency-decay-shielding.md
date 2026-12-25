---
title: "Relative Permeability Decay vs. Frequency in Shielding Alloys"
seoTitle: "Alloy Permeability Decay & Shielding Limits | AlloyGauge"
description: "Examine mu_r(f) domain-wall roll-off in ferromagnetic EMI strip alloys versus real IEEE 299 fixture and seam-slot attenuation boundaries."
date: 2026-12-30T14:51:00Z
lastmod: 2026-12-30T14:51:00Z
authorId: "copper-strip-desk"
category: "Electromagnetic Alloys"
standardRef: "IEEE Std 299 / ASTM A753"
url: "/relative-permeability-frequency-decay-shielding/"
takeaway: "High-permeability ferrous alloys (SPTE steel, Permalloy) attenuate sub-5 MHz H-fields better than non-magnetic C7521 because elevated mu_r pulls magnetic flux inside metal walls. Above 10–50 MHz, eddy-current screening causes effective mu_r(f) to decay sharply toward unity, while real PCB shield cans remain capped around 40 to 65 dB by seam slots and via pitch."
chartImage: "/charts/nickel-silver-c7521-c7701-coupons.webp"
ogImage: "/charts/nickel-silver-c7521-c7701-coupons-og.jpg"
chartAlt: "Macro metallography photograph comparing cold-rolled non-magnetic nickel-silver alloy strip grain against etched crystal boundaries"
figcaption: "Metallographic surface comparison highlighting cold-rolled strip microstructure governing conductivity and high-frequency skin depth."
related:
  - "spte-tinplate-vs-sus304-shield-cover-shielding-effectiveness"
  - "c7521-vs-spte-shelf-life-cut-edge-corrosion"
faqs:
  - q: "Why does magnetic permeability drop cleanly as frequency climbs into the MHz region?"
    a: "Alternating magnetic fields drive eddy currents inside conductive ferrous sheets while magnetic domain-wall motion lags behind high-frequency reversal, pushing effective relative permeability downward."
  - q: "Why must realistic PCB shield datasheets ignore theoretical 600+ dB Schelkunoff numbers?"
    a: "Ideal infinite-sheet absorption equations ignore open corner fold reliefs, snap-dimple contact resistance, and finite via fence spacing—which physically cap real PCB enclosures near 40 to 65 dB."
  - q: "At what frequency do SPTE and C7521 perform nearly identically in real stamped cans?"
    a: "Above ~30 to 100 MHz, both 0.20 mm shields far exceed a single skin depth; seam slot length and perimeter solder impedance govern shielding effectiveness equally."
  - q: "Does bending or cold stamping degrade ferromagnetic permeability near fold heels?"
    a: "Yes. Severe cold work along 90-degree stamping corners introduces crystal dislocation strain that lowers low-frequency initial permeability locally unless post-annealed."
citations:
  - code: "IEEE Std 299"
    title: "IEEE Standard Method for Measuring the Effectiveness of Electromagnetic Shielding Enclosures"
    publisher: "IEEE"
    url: "https://standards.ieee.org/ieee/299/3090/"
  - code: "IEC 61000-4-3"
    title: "Electromagnetic compatibility — Radiated, radio-frequency, electromagnetic field immunity test"
    publisher: "IEC"
    url: "https://webstore.iec.ch/en/publication/59849"
  - code: "ASTM B122/B122M"
    title: "Standard Specification for Copper-Nickel-Zinc Alloy (Nickel Silver) Plate, Sheet, Strip, and Rolled Bar"
    publisher: "ASTM International"
    url: "https://store.astm.org/b0122_b0122m-26.html"
  - code: "IEC 61000-4-8"
    title: "Power frequency magnetic field immunity test"
    publisher: "IEC"
    url: "https://webstore.iec.ch/en/publication/4229"
---

Low-frequency magnetic fields below 5 MHz pass straight through bare copper and non-magnetic `C7521` nickel silver (`mu_r = 1.0`) unless heavy wall gauges or ferromagnetic steel alloys intervene. Marketing tables still misuse textbook solid-plate equations, printing unphysical multi-hundred-dB numbers while ignoring both domain-wall permeability decay `mu_r(f)` and practical test-fixture limits. The gap between datasheet and bench is where EMC programs lose schedule.

## Permeability Roll-Off vs. Physical Enclosure Ceilings

| Frequency Band | SPTE Mild Steel (`mu_r(f)` est.) | C7521 Nickel Silver (`mu_r`) | 0.20 mm Dominant Mechanism | Real IEEE 299 PCB Fixture Ceiling |
| --- | --- | --- | --- | --- |
| 10 kHz – 100 kHz | 150 – 280 | 1.0 | Magnetostatic flux shunting | 12 – 28 dB (ferrite/steel wins) |
| 500 kHz – 5 MHz | 80 – 160 | 1.0 | Transition skin eddy damping | 25 – 42 dB (switching harmonics) |
| 30 MHz – 300 MHz | 10 – 35 (decaying) | 1.0 | Reflection + fast skin roll-off | 42 – 58 dB (slot/via limited) |
| 1 GHz – 6 GHz | ~1.5 – 4 (eddy-damped) | 1.0 | Surface impedance + aperture | 40 – 62 dB (lambda/20 slot ceiling) |

Read the last column first. Every row is capped by geometry, not alloy chemistry.

## Physical Domain-Wall Roll-Off Under Alternating Fields

Inside ferromagnetic low-carbon steel (`SPTE`) or nickel-iron strips, static magnetization arises from mobile magnetic domain boundaries aligning with external flux. As excitation sweeps past tens of kilohertz into megahertz frequencies per <a href="https://webstore.iec.ch/en/publication/4229" rel="noopener noreferrer">IEC magnetic immunity fundamentals</a>, internal eddy currents and spin-relaxation damping impede domain-wall motion. Effective relative permeability `mu_r(f)` drops inversely toward `1/sqrt(f)` in thick plates until approaching low single digits in the low-gigahertz range.

Run the numbers on 0.20 mm SPTE at 1 MHz. Skin depth in mild steel (`sigma ≈ 7.5e6 S/m`, `mu_r ≈ 100`) is `delta = 1/sqrt(pi * f * mu0 * mu_r * sigma) ≈ 0.058 mm`. The 0.20 mm wall is already 3.4 skin depths thick, so the flux that domain walls were supposed to shunt now sits in a thin surface layer. Effective permeability collapses toward the eddy-damped value, and the alloy behaves like a mediocre conductor. Compare copper at the same frequency: `delta ≈ 0.066 mm` with `mu_r = 1`. Skin depth steel vs copper converges once the ferrous core saturates into eddy screening, which is why the permeability advantage evaporates above ~10 MHz.

Simultaneously, high-frequency skin effect confines surface current tightly inside the outer tin coating (~2 um at 2.4 GHz), rendering bulk core permeability minor at Wi-Fi or cellular bands. The tin layer itself carries `sigma ≈ 8.7e6 S/m`; at 2.4 GHz its skin depth is ~0.11 um, so the 2 um coating is ~18 skin depths and behaves as a pure conductor. Permeability roll-off shielding is a sub-10 MHz game.

![Macro photograph of a 90-degree folded alloy corner showing smooth ductile bend microstructure](/charts/nickel-silver-bend-grain-metallography.webp "Formed alloy bend grain structure where local cold-work strain subtly modifies ferromagnetic domain pinning.")

## Why Realistic Test Fixtures Never Measure 600–1300 dB Attenuation

Evaluating solid-sheet Schelkunoff formulas blindly (`A = 8.686 * t / delta`) at 5 GHz predicts absurd absorption figures past 600 dB simply because 0.20 mm represents dozens of theoretical skin depths. Physically, zero board-level shield assembly measured under <a href="https://standards.ieee.org/ieee/299/3090/" rel="noopener noreferrer">IEEE Std 299</a> or <a href="https://webstore.iec.ch/en/publication/59849" rel="noopener noreferrer">IEC 61000-4-3 test environments</a> ever achieves such numbers.

Even trace coaxial crosstalk, thermal spectrum analyzer noise floors (~100 to 120 dB dynamic range ceiling), open corner fold slots, and FR4 via fence gaps clamp achievable PCB shield performance realistically between `40 dB and 65 dB` (rising near 70–80 dB only on seam-free milled coax boxes). A 12 mm seam slot at 2.4 GHz (`lambda = 125 mm`) radiates as a slot antenna with `lambda/10` length; attenuation through that aperture alone caps the can near 45 dB regardless of wall alloy. Model aperture and slot leak bounds via our <a href="/calculator/">Metal Shielding Effectiveness SE(dB) Calculator</a> rather than extrapolating bare foil math.

## Where Stamping and Plating Actually Break the Shield

Shop-floor failures cluster around three mechanisms that datasheets never mention.

**Fold-heel cold work.** A 90-degree bend at `r/t = 0.5` on 0.20 mm SPTE induces ~15–25% surface strain. Dislocation density rises, domain-wall pinning increases, and local initial permeability near the corner drops 30–50% unless the part is post-annealed. On Mu-metal cups the penalty is worse: forming stress can cut `mu_r` from 80,000 to below 5,000. Specify vacuum anneal at 1100 °C after forming, or accept the corner as a leak path.

**FeSn2 intermetallic growth.** Electrolytic tinplate carries a 0.05–0.15 um FeSn2 layer at the steel/tin interface, growing to 0.3–0.5 um after 12 months at 40 °C/90% RH. The intermetallic is brittle and non-magnetic; at a stamped cut edge it exposes bare steel to red rust within weeks. Rejection threshold: any visible rust bloom on a cut edge after 96 h neutral salt spray per ASTM B117 fails incoming inspection.

**Snap-dimple contact resistance.** Dimple-to-ground-pad contact impedance of 20–50 mΩ at 100 MHz creates a local seam impedance that shunts shield current into the PCB plane. Above 500 MHz, a 30 mΩ contact with 1 nH parasitic inductance gives `Z = 2*pi*f*L ≈ 3.1 Ω`, effectively an open circuit. Keep dimple pitch under `lambda/20` (6 mm at 2.4 GHz) and specify gold-flash or tin-lead pad finish.

## Selecting Ferrous vs. Non-Ferrous Strips Correctly

1. **Specify SPTE for sub-5 MHz buck converter magnetic coupling:** High initial `mu_r` suppresses nearby SMPS coil H-fields better than non-magnetic brass or <a href="https://store.astm.org/b0122_b0122m-26.html" rel="noopener noreferrer">C7521 nickel silver</a>. At 100 kHz, 0.20 mm SPTE delivers 15–20 dB more attenuation than C7521 of equal gauge.
2. **Switch to bare C7521 for clean RF coexistence above 100 MHz:** Beyond VHF bands, zero rust risk at cut edges and crisp bare wetting outweigh SPTE's diminishing permeability edge. C7521 also solders without flux activation headaches on cut edges.
3. **Avoid quoting unphysical theoretical SE tables on drawings:** Specify measurable delta insertion loss (`e.g. >= 35 dB @ 2.4 GHz`) tied strictly to realistic <a href="/alloys/spte-tinplate-vs-sus304-shield-cover-shielding-effectiveness/">fixture and aperture limits</a>. A drawing that says "SE > 600 dB" will be rejected by any competent test house.
4. **Control post-stamping cold work on precision Mu-metal cups:** Heavy forming stress knocks down ultra-high initial permeability sharply unless vacuum-annealed afterward. Budget the anneal into the process flow, not as a rework step.
5. **Verify stack-up tolerance before tooling release:** Can height 1.20 ±0.05 mm, PCB pad flatness 0.03 mm, and dimple deflection 0.15 ±0.03 mm stack to a worst-case gap of 0.11 mm — a slot that leaks 10–15 dB at 1 GHz. Tolerance the stack, not the alloy.

## Does Bending or Cold Stamping Degrade Ferromagnetic Permeability Near Fold Heels?

Yes, and the damage is local but measurable. Severe cold work along 90-degree stamping corners introduces crystal dislocation strain that lowers low-frequency initial permeability near the heel unless the part is post-annealed. On 0.20 mm SPTE, a `r/t = 0.5` bend drops local `mu_r` by 30–50%; on Mu-metal the same bend can cut `mu_r` from 80,000 to below 5,000. The practical consequence: a shield can that measures 28 dB on a flat coupon can read 18–22 dB once the corners are formed, and the delta is invisible on a datasheet. If your EMC budget depends on sub-5 MHz attenuation, either anneal after forming or over-design the wall gauge to absorb the corner penalty.
