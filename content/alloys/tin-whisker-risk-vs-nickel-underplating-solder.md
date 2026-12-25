---
title: "Tin Whisker Growth vs. Nickel Underplating on Soldered Shields"
seoTitle: "Tin Whisker & Nickel Barrier Guide | AlloyGauge"
description: "Suppress tin whisker nucleation over brass and copper alloys using ductile sulfamate nickel barriers and large-grain matte tin finishes."
date: 2027-01-04T08:39:00Z
lastmod: 2027-01-04T08:39:00Z
authorId: "copper-strip-desk"
category: "Plating Chemistry"
standardRef: "JEDEC JESD201 / ASTM B545"
url: "/tin-whisker-risk-vs-nickel-underplating-solder/"
takeaway: "Compressive stress from Cu6Sn5 intermetallic diffusion drives conductive tin whiskers long enough to bridge tight 0.4 mm fine-pitch pads adjacent to stamped shields. Interposing a 1.2–2.0 um ductile sulfamate nickel barrier beneath 3–5 um large-grain matte pure tin blocks copper/zinc migration cleanly per JEDEC JESD201 Class 2 qualification."
chartImage: "/charts/tin-whisker-matte-barrier-hero.webp"
ogImage: "/charts/tin-whisker-matte-barrier-hero-og.jpg"
chartAlt: "Macro metallography comparison of satin matte-tin plated copper alloy coupons beside brushed nickel underplate strip"
figcaption: "Contrast between large-grain satin matte-tin finish over nickel barrier and underlying bare barrier strip surface."
related:
  - "matte-tin-plating-tin-whisker-mitigation-copper-alloy-leads"
  - "c7521-vs-spte-shelf-life-cut-edge-corrosion"
faqs:
  - q: "Why does direct tin plating onto brass or C7521 without nickel grow long whiskers?"
    a: "Copper and zinc diffuse rapidly into pure tin at room temperature, growing irregular Cu6Sn5 wedges along grain boundaries whose volumetric expansion forces metal filaments outward."
  - q: "What minimum nickel underplate thickness reliably blocks copper diffusion over product life?"
    a: "Specify 1.2 um to 2.0 um of low-stress sulfamate nickel barrier beneath 3.0 um to 5.0 um matte pure tin per ASTM B545 and JEDEC JESD201 guidance."
  - q: "Does reflow soldering stamped shield legs eliminate all whisker risk?"
    a: "Reflow melts perimeter immersed solder feet cleanly, yet upper shield cover walls and two-piece lids remain unmelted—still requiring matte-over-nickel whisker control."
  - q: "How do dry cool warehouse rooms affect tin whisker incubation times?"
    a: "Keeping storage <50% RH and 20–25 C slows ambient corrosion-accelerated whisker extrusion cleanly compared with damp 85% RH / 55 C tropical storage bays."
citations:
  - code: "ASTM B545"
    title: "Standard Specification for Electrodeposited Coatings of Tin"
    publisher: "ASTM International"
    url: "https://store.astm.org/b0545-22.html"
  - code: "JEDEC J-STD-020"
    title: "Moisture/Reflow Sensitivity Classification for Nonhermetic Surface Mount Devices"
    publisher: "JEDEC"
    url: "https://www.jedec.org/standards-documents/docs/j-std-020e"
  - code: "IPC-A-610"
    title: "Acceptability of Electronic Assemblies"
    publisher: "IPC"
    url: "https://www.electronics.org/TOC/IPC-A-610G.pdf"
  - code: "ISO 9227"
    title: "Corrosion tests in artificial atmospheres — Salt spray tests"
    publisher: "ISO"
    url: "https://www.iso.org/standard/81744.html"
---

Lead-free electronics assembly removed eutectic tin-lead alloys that historically suppressed tin whisker growth. Whenever precision EMI shields made from brass, C7521, C7701, or steel receive pure tin electroplating for corrosion protection and solderability, internal lattice stress and intermetallic diffusion dictate whether microscopic metallic filaments erupt within months of shipping. Whisker mitigation is a metallurgical problem, not a cosmetic finish choice.

## Plating Stack Stress, Diffusion & Whisker Risk Matrix

| Plating Architecture on Alloy Frame | Grain Size &amp; Lattice Stress | Barrier Action vs. Cu/Zn Migration | Typical Whisker Risk (JESD201 Class) | Best Field Deployment Window |
| --- | --- | --- | --- | --- |
| Bright Acid Tin Direct on Cu Alloy | Fine (&lt;1 &mu;m), high compressive | None (rapid Cu<sub>6</sub>Sn<sub>5</sub> wedges) | Severe (&gt;150 &mu;m whiskers) | Prohibited near fine-pitch ICs |
| Unplated Bare C7521 Nickel Silver | Homogeneous wrought alloy | Zero pure Sn coat (immune) | Zero (naturally whisker-free) | Clean indoor RF modules (&lt;9 mo) |
| Matte Sn (3–5 &mu;m) + 1.5 &mu;m Ni Underplate | Coarse 3–8 &mu;m, low stress | Strong Ni-Sn smooth planar barrier | Negligible (passes Class 2 specs) | Automotive / Industrial high reliability |
| Post-Plate Baked Matte Sn (150 °C / 1 h) | Recrystallized relaxed stress | Low if paired with Ni barrier | Minimal residual growth drive | Extended &gt;12 mo warehouse shelf |

## Why Cu6Sn5 Intermetallic Wedges Drive Whisker Extrusion

Pure copper and zinc-rich copper alloys plated directly with bright tin suffer continuous solid-state grain boundary diffusion even at `25 °C`. Copper atoms migrate into the tin grain boundaries to form `Cu6Sn5` intermetallic compounds whose crystal volume expands asymmetrically beneath the flat tin layer per <a href="https://store.astm.org/b0545-22.html" rel="noopener noreferrer">ASTM B545 plating rules</a>.

The driving stress is calculable. Copper-tin intermetallic formation carries a molar volume ratio near 1.28 against consumed tin, and the resulting compressive stress scales with the square root of the reaction layer thickness:

σ ≈ (E / 1 − ν) · (ΔV / 3V) · (h<sub>IMC</sub> / h<sub>Sn</sub>)

With tin modulus E ≈ 45 GPa, Poisson ratio ν ≈ 0.36, and an IMC layer reaching 1.5 µm beneath a 4 µm tin skin, the compressive term climbs past 40 MPa within weeks at ambient. Locked against rigid base metal underneath, expanding intermetallic wedges squeeze soft tin atoms outward through weak surface oxide cracks as single-crystal needle whiskers. Whisker length correlates with stress relaxation rate, not with plating thickness alone — a 5 µm bright tin deposit can still extrude 200 µm filaments.

Interposing `1.2–2.0 um` of ductile low-stress sulfamate nickel swaps rapid irregular copper penetration for a slow uniform `Ni3Sn4` reaction front that barely stresses the outer tin skin. Nickel-tin intermetallic grows at roughly one-tenth the copper-tin rate at 25 °C, and its planar morphology distributes compressive load laterally instead of concentrating it at grain boundary triple junctions. The nickel underplate barrier thickness is therefore the single most controllable variable in the stack.

![Macro metallography photograph of multi-layer nickel barrier and matte tin finish along a bent copper alloy edge](/charts/tin-nickel-underplate-crossgrain-macro.webp "Raking-light crystal uniformity along a ductile sulfamate nickel barrier and large-grain matte tin layer.")

## Specifying Ductile Barrier Thickness Along Bent Corners

Remember that barrel electroplating builds uneven thickness across folded corners and concave pockets. Current density falls off inside tight radii, and nickel deposits thin by 30–50% at inner flange bends compared with flat faces. Verify minimum barrier thickness directly along tight inner flange bends so `1.2 um` minimum nickel stays unbroken around perimeter shield legs under <a href="https://www.electronics.org/TOC/IPC-A-610G.pdf" rel="noopener noreferrer">IPC assembly acceptance standards</a> and <a href="https://www.iso.org/standard/81744.html" rel="noopener noreferrer">salt spray resistance qualification</a>.

Inspection specification, written for the drawing and the receiving dock:

- **Cross-section metallography** at three locations per lot: flat face, 90° outer bend, 90° inner bend. Reject if nickel underplate measures below 1.2 µm at any inner bend or below 1.5 µm nominal on flat faces.
- **Nickel ductility check:** bend a coupon 180° over a mandrel equal to the sheet thickness. Reject any cracking, flaking, or orange-peel delamination at the barrier interface. Sulfamate nickel passes; bright nickel and sulfamate baths with high sulfur additive content fail.
- **Tin grain size via raking-light macro or SEM:** accept 3–8 µm equiaxed matte grains. Reject columnar, nodular, or bright-reflective deposits outright.
- **Intermetallic thickness audit** after 168 h at 55 °C / 85% RH: reject if `Ni3Sn4` exceeds 0.5 µm or if any `Cu6Sn5` is detected at the tin-nickel interface, which signals barrier discontinuity.
- **Whisker acceptance per JESD201 Class 2:** zero whiskers exceeding 40 µm length, zero filaments capable of bridging a 0.5 mm gap.

Also compare shelf degradation carefully against <a href="/c7521-vs-spte-shelf-life-cut-edge-corrosion/">unplated C7521 vs SPTE corrosion life</a> and review <a href="/alloys/matte-tin-plating-tin-whisker-mitigation-copper-alloy-leads/">alloy whisker testing metrics</a> before releasing drawings.

## Four Practical Specification & Storage Safeguards

1. **Ban undocumented bright acid tin near &le;0.5 mm BGA pitch zones:** Brighteners trap organic carbon inclusions and compressive stress that guarantee early whisker failures. A 0.3 µm bright deposit over copper has produced 180 µm filaments in 60 days at 30 °C.
2. **Enforce matte grain size 3–8 um over &ge;1.2 um sulfamate nickel:** Eliminates rapid Cu/Zn grain diffusion cleanly across multi-year thermal shock service. Grain boundary density drops by an order of magnitude versus bright tin, cutting diffusion flux proportionally.
3. **Require optional 150 °C / 1-hour thermal bake stress relief within 24 h of plating:** Relaxes residual electroplating tensile-compressive gradients without harming shelf wettability when nitrogen packed. Bake before the nickel-tin interface coarsens; baking a three-week-old part drives IMC growth instead of relieving it.
4. **Control warehouse relative humidity below 50% RH:** Humid cyclic condensation accelerates corrosion-assisted whisker eruption at exposed unmelted two-piece shield covers. Zinc oxide and copper oxide corrosion products at cut edges add volume beneath the tin, and that added volume behaves exactly like intermetallic wedges.

## Which Inspection Gates Catch Latent Whisker Risk?

Latent risk hides in three places: thin nickel at inner bends, bright tin substituted for matte during a supply interruption, and aged stock past its diffusion window. None of these show up in a visual finish check. Cross-section metallography, bend ductility, and post-humidity IMC thickness measurement catch all three before shipment. A part that passes visual inspection and fails at 168 h humidity exposure was never a compliant part.
