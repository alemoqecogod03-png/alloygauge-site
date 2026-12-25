---
title: "C51000 Phosphor Bronze vs C26000 Cartridge Brass for EMI Grounding Clips"
seoTitle: "C51000 Phosphor Bronze vs C26000 Brass for EMI Clips"
description: "Compare C51000 phosphor bronze vs C26000 brass EMI shield clips on season cracking, stress relaxation, solder wetting, and yield life."
date: 2027-01-11T12:14:00Z
lastmod: 2027-01-11T12:14:00Z
authorId: "copper-strip-desk"
category: "Spring Alloys"
standardRef: "ASTM B103 / ASTM B36"
takeaway: "While C26000 cartridge brass stamps cleanly at lowest raw strip cost, its high 30% zinc content invites ammonia stress-corrosion season cracking and relaxes to 68.5% clamping force after 100,000 deflection cycles. Switching to 0.15 mm C51000 spring-temper phosphor bronze sustains 92.4% retention and eliminates embrittlement."
chartImage: "/charts/c51000-phosphor-bronze-vs-c26000-cartridge-brass-shield-clips.webp"
ogImage: "/charts/c51000-phosphor-bronze-vs-c26000-cartridge-brass-shield-clips-og.jpg"
chartAlt: "Grouped bar chart comparing 100k-cycle clamping retention, yield strength, and stress-corrosion resistance across C51000, C26000, and C7521"
figcaption: "Comparative spring contact retention after 100,000 wipe deflections, 0.2% offset yield strength (scaled x10 MPa), and ammonia stress-corrosion resistance for 0.15 mm stamped grounding clips."
related:
  - "beryllium-copper-c17200-emi-fingerstock-stress-relaxation"
  - "c7521-vs-c7701-nickel-silver-emi-shield-can-formability"
faqs:
  - q: "Why do formed C26000 brass spring clips crack in coastal or cleaning-solvent environments?"
    a: "Copper alloys exceeding 15 percent zinc undergo rapid intergranular stress-corrosion cracking when residual stamping bend stress meets trace atmospheric ammonia or alkaline flux residues."
  - q: "Does C51000 phosphor bronze require post-stamp heat treatment like C17200 beryllium copper?"
    a: "No; C51000 derives high spring temper directly through work hardening during cold rolling, avoiding batch furnace fixture distortion while tolerating mild 150 C stress relief."
  - q: "When can C26000 cartridge brass still be used safely on shielded electronic assemblies?"
    a: "Restrict C26000 strictly to low-stress deep-drawn shield covers, static soldering lugs, or fully stress-relieved brackets annealed above 260 C after forming."
citations:
  - code: "CDA UNS C51000"
    title: "Copper Development Association — Alloy C51000 (Grade A Phosphor Bronze) Datasheet"
    publisher: "Copper Development Association"
    url: "https://datasheets.copper.org/wrought-bronzes.pdf"
  - code: "CDA UNS C26000"
    title: "Copper Development Association — Alloy C26000 (Cartridge Brass 70%) Datasheet"
    publisher: "Copper Development Association"
    url: "https://datasheets.copper.org/wrought-brasses.pdf"
  - code: "CDA Copper Properties"
    title: "Copper Development Association — Properties of Copper and Copper Alloys"
    publisher: "Copper Development Association"
    url: "https://copper.org/resources/copper-alloys-properties-uses/properties-of-copper/"
---

## Metallurgical Root of Season Cracking in Brass Clips

Stamped PCB ground clips and shield cover retention springs sit under permanent cantilever strain the moment a lid is snapped shut. Selecting cost-driven <a href="https://datasheets.copper.org/wrought-brasses.pdf" rel="noopener noreferrer">C26000 cartridge brass (70% Cu, 30% Zn)</a> for tight-radius spring tabs introduces an insidious field failure risk known historically as season cracking.

The mechanism is intergranular stress-corrosion cracking, and it needs three ingredients at once: zinc above roughly 15 percent, trapped tensile stress, and trace ammonia or amine species. Cold-rolled brass at H08 temper carries 480–550 MPa of yield strength, and a 90° stamped flange root at a 0.5 mm inside radius retains 250–350 MPa of residual tensile hoop stress after springback. When coastal humidity condenses on that bend line and cleaning-solvent residues or outgassed amine curing agents supply ammonia, crack initiation occurs in weeks. Fracture surfaces show the classic intergranular "rock candy" morphology with no necking — the finger snaps across the bend line under zero external shock, often while the assembly sits in a warehouse.

Field forensics separates season cracking from fatigue in one step. Fatigue cracks initiate at the outer fiber of the bend and propagate transgranularly with striations; season cracks branch along grain boundaries and appear on parts that never saw a single mating cycle. A 24-hour ammonia vapor exposure per ASTM B858 on a sample lot is the fastest confirmation: brass clips crack, phosphor bronze does not.

Replacing brass with 5 percent tin-strengthened <a href="https://datasheets.copper.org/wrought-bronzes.pdf" rel="noopener noreferrer">C51000 Grade A phosphor bronze</a> removes zinc from the alloy matrix completely. Tin in solid solution raises stacking-fault energy resistance to stress corrosion while the 0.2 percent phosphorus deoxidizes the melt and refines grain size, so damp industrial service no longer drives intergranular attack.

<div class="alloy-tbl-box">
  <table>
    <caption>0.15 mm Stamped Spring &amp; Ground Clip Alloy Benchmarks (Temper Comparison)</caption>
    <thead>
      <tr>
        <th scope="col">Alloy &amp; Temper</th>
        <th scope="col">Nominal Chemistry</th>
        <th scope="col">0.2% Yield (MPa)</th>
        <th scope="col">Modulus E (GPa)</th>
        <th scope="col">Conductivity (% IACS)</th>
        <th scope="col">100k Cycle Retention</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>C51000 Spring (H08)</td>
        <td>94.8Cu-5.0Sn-0.2P</td>
        <td>610–675</td>
        <td>110</td>
        <td>15.0%</td>
        <td>92.4%</td>
      </tr>
      <tr>
        <td>C51000 Extra Hard (H06)</td>
        <td>94.8Cu-5.0Sn-0.2P</td>
        <td>540–620</td>
        <td>110</td>
        <td>15.0%</td>
        <td>89.8%</td>
      </tr>
      <tr>
        <td>C26000 Spring (H08)</td>
        <td>70.0Cu-30.0Zn</td>
        <td>480–550</td>
        <td>110</td>
        <td>28.0%</td>
        <td>68.5%</td>
      </tr>
      <tr>
        <td>C7521 Extra Hard (H06)</td>
        <td>65Cu-18Ni-17Zn</td>
        <td>560–620</td>
        <td>124</td>
        <td>6.2%</td>
        <td>86.2%</td>
      </tr>
    </tbody>
  </table>
</div>
<p class="alloy-scroll-note" data-nosnippet>Slide table sideways for full strip &amp; plating data.</p>

## Elastic Deflection Margin and Yield-to-Modulus Advantage

Spring force reliability scales with proof yield stress squared divided by Young's modulus, not with raw hardness. Per the <a href="https://copper.org/resources/copper-alloys-properties-uses/properties-of-copper/" rel="noopener noreferrer">Copper Development Association physical property curves</a>, C51000 and C26000 share an identical 110 GPa elastic modulus, so the entire advantage lives in the numerator.

Work the cantilever math on a 0.15 mm strip, 6 mm long, 2 mm wide, deflected 0.40 mm at the tip. Bending stress is σ = 3Etδ/(2L²) = 3 × 110,000 × 0.15 × 0.40 / (2 × 36) = 275 MPa. That sits comfortably under C51000 H08 yield at 640 MPa — a safety factor of 2.3 — but eats 55 percent of C26000 H08's 500 MPa yield. Push the lid gap to 0.55 mm and brass sees 378 MPa, leaving 24 percent margin; a single over-deflection during assembly puts it into permanent set and the clip never recovers its 1.2 N normal force.

Because C51000 spring-temper strip pushes 0.2 percent yield toward 640 MPa without brittle zinc embrittlement, cantilever clips deflect 32 percent further before permanent set. After 100,000 shield lid insertions or vibration fretting cycles, phosphor bronze retains 92.4 percent normal contact pressure against 68.5 percent for cartridge brass. That retention gap matters for EMI: contact resistance climbs roughly 4 percent per 10 percent loss of normal force on a tin-plated interface, so brass clips drift from 8 mΩ to 14 mΩ across a product life while phosphor bronze holds near 9 mΩ.

## Solderability, Shelf Tarnish, and Reflow Wetting Behavior

Both bare C51000 and bare C26000 tarnish slowly in open air if stamped without protective coatings, yet their failure modes diverge sharply on SMT assembly lines. Zinc has a vapor pressure high enough that bare brass outgasses at 255 °C lead-free peak reflow, swelling void pockets beneath the pad unless sealed under heavy copper and nickel barriers. Dezincification pitting during acidic pre-plate activation is the second brass hazard: a 10-second immersion in a sulfuric acid activator at 40 °C can leach zinc from a 30 percent Zn surface, leaving a porous copper sponge that wets unevenly and fails 85 °C/85% RH storage.

Low-zinc C51000 avoids zinc outgassing completely and accepts bright or matte sulfamate nickel plus tin or gold flash without dezincification pitting. Keep the nickel underplate at 1.5–2.5 µm; thinner layers let copper diffuse into the tin and form Cu6Sn5 intermetallics that consume free tin and drive whisker growth. Check our <a href="/alloys/matte-tin-plating-tin-whisker-mitigation-copper-alloy-leads/">matte tin barrier specification guide</a> when soldering high-reliability clips directly onto ground planes.

## Progressive Tool Wear and Strip Grain Layout

Cartridge brass punches cleanly with low die-wall galling due to soft zinc-alpha grains, whereas 5 percent tin bronze work-hardens rapidly around pierce edges and demands sharper punch-to-die clearances — roughly 6 percent of strip thickness per side, so 0.009 mm per side on 0.15 mm stock — with titanium-carbide coated die steel. Run brass at 8 percent clearance and it will still shear acceptably; run phosphor bronze at 8 percent and burr height climbs past 0.02 mm, which then interferes with the mating shield lip.

Always orient spring cantilever legs perpendicular to strip rolling direction ("good-way" bend) so hard H08 phosphor bronze folds cleanly around a 1.5t radius without cracking. A 0.15 mm strip needs a 0.225 mm minimum inside bend radius; bending across the rolling direction at 1.0t produces orange-peel surface cracks that act as season-cracking initiation sites even in bronze.

## When Does Brass Still Win, and When Do You Step Up?

C26000 remains the right call for deep-drawn shield covers, static soldering lugs, and brackets that get fully stress-relieved above 260 °C after forming — the anneal erases the residual tensile stress that season cracking needs. It is also 28 percent IACS versus 15 percent for phosphor bronze, which matters on clips carrying more than 1 A of ground return current.

When assembly thermal limits climb above 125 °C or high cycle deflections exceed 50 percent slot compression, step up to age-hardened <a href="/alloys/beryllium-copper-c17200-emi-fingerstock-stress-relaxation/">C17200 beryllium copper fingerstock</a> rather than pushing phosphor bronze past its stress-relaxation knee. C51000 tolerates a mild 150 °C stress relief for 1 hour with no fixture distortion, but sustained 150 °C service at 70 percent yield stress relaxes it 12–18 percent over 1,000 hours.

<p>Compare spring deflection limits on folded copper-alloy clips alongside our <a href="/c7701-vs-c7521-springback-yield-strength/">C7701 vs. C7521 springback yield datasheet</a> and <a href="/tin-whisker-risk-vs-nickel-underplating-solder/">nickel underplate whisker study</a>.</p>
