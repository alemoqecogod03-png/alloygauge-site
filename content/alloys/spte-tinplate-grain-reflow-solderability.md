---
title: "SPTE Tinplate Crystal Grain Size vs. N2 Reflow Solderability"
seoTitle: "SPTE Tinplate Grain & Reflow Wetting Guide | AlloyGauge"
description: "Evaluate electrolytic SPTE tinplate crystal coating weights, warehouse shelf oxidation, and nitrogen reflow solder wetting margins for EMI cans."
date: 2026-12-24T09:00:00Z
lastmod: 2026-12-24T09:00:00Z
authorId: "copper-strip-desk"
category: "Coating & Wetting"
standardRef: "ASTM A624 / J-STD-002"
url: "/spte-tinplate-grain-reflow-solderability/"
takeaway: "Bright flow-melted SPTE tinplate forms a dense FeSn2 intermetallic alloy layer that slows solderability aging compared with thin unmelted matte coatings, yet raw sheared foot edges oxidize first in humid factories. Specifying >=5.6 g/m2 nominal tin coat and MBB dry storage holds wetting balance T0 under 1.2 seconds."
chartImage: "/charts/spte-tinplate-brushed-grain-macro.webp"
ogImage: "/charts/spte-tinplate-brushed-grain-macro-og.jpg"
chartAlt: "Macro metallurgical photograph of brushed electrolytic tinplate strips showing silvery directional grain lines next to matte tin coupon"
figcaption: "Electrolytic tinplate directional cold-rolled steel base grain compared against an adjacent uniform matte electrodeposit finish."
related:
  - "spte-tinplate-vs-sus304-shield-cover-shielding-effectiveness"
  - "matte-tin-plating-tin-whisker-mitigation-copper-alloy-leads"
faqs:
  - q: "Why do bare sheared SPTE shield feet dewet first after several months of storage?"
    a: "Stamping progressive dies leaves bare exposed low-carbon steel edges along perimeter cuts; in humid rooms red iron oxide forms on those unplated walls faster than top tin skins."
  - q: "What minimum tin coating weight should buyers specify on SPTE EMI shield strip coils?"
    a: "Select at least 5.6 g/m2 (No. 50 equal coat) per ASTM A624 or higher differential weights to balance free tin volume against FeSn2 intermetallic consumption during baking."
  - q: "Does nitrogen inerted reflow help slightly aged SPTE tinplate wet SAC305 paste?"
    a: "Yes. Dropping reflow chamber oxygen below 800 ppm limits secondary surface oxide growth through the 180 C soak zone, recovering clean vertical fillet wetting."
  - q: "How does tin coating crystal grain structure influence whisker susceptibility on SPTE?"
    a: "Reflowed flow-brightened tinplate and matte large-grain coatings (3 to 8 um crystals) show low compressive lattice stress compared with un-melted fine-grain bright acid tin."
citations:
  - code: "ASTM A624/A624M"
    title: "Standard Specification for Tin Mill Products, Electrolytic Tin Plate, Single Reduced"
    publisher: "ASTM International"
    url: "https://store.astm.org/a0624_a0624m-22.html"
  - code: "JEDEC J-STD-020"
    title: "Moisture/Reflow Sensitivity Classification for Nonhermetic Surface Mount Devices"
    publisher: "JEDEC / IPC"
    url: "https://www.jedec.org/standards-documents/docs/j-std-020e"
  - code: "IPC-A-610"
    title: "Acceptability of Electronic Assemblies — Solder Joint Visual Criteria"
    publisher: "IPC"
    url: "https://www.electronics.org/TOC/IPC-A-610G.pdf"
  - code: "ISO 9227"
    title: "Corrosion tests in artificial atmospheres — Salt spray tests"
    publisher: "ISO"
    url: "https://www.iso.org/standard/81744.html"
---

Electrolytic tinplate (SPTE) remains one of the lowest-cost coil substrates for commercial EMI shield covers because its ferrous base adds sub-5 MHz eddy-current loss while factory tin skins solder straight from the die. Yet raw coil grain, coating weight, and sheared edge exposure create sharp shelf-life cliffs across humid assembly plants. Evaluating free pure tin depth versus iron-tin intermetallic compound (`FeSn2`) conversion explains why identical drawing callouts solder flawlessly on fresh deliveries yet experience heel dewetting after six months in open warehouse racks.

## SPTE Tin Coating Weight & Solderability Matrix

| Coating Designation (ASTM A624) | Nominal Tin Weight (g/m2 per side) | Typical Coat Depth | Dry Sealed Air Wetting (SAC305) | N2 Inert (<800 ppm O2) Aged Margin | Primary Shelf Failure Mode |
| --- | --- | --- | --- | --- | --- |
| E2.8 / 2.8 (No. 25) | 2.8 g/m2 | ~0.38 um | Borderline after >3 mo | Moderate (~6 mo MBB) | Rapid FeSn2 alloy depletion |
| E5.6 / 5.6 (No. 50) | 5.6 g/m2 | ~0.77 um | Good (<6 mo sealed) | Strong (~9–12 mo MBB) | Slow sheared-edge rust creep |
| E8.4 / 8.4 (No. 75) | 8.4 g/m2 | ~1.15 um | Reliable (<9 mo sealed) | Excellent (>12 mo MBB) | Minimal surface oxide drag |
| Flow-Brightened vs. Unmelted Matte | 5.6 – 11.2 g/m2 | 0.77 – 1.54 um | Brighter flow reduces pores | Both wet cleanly in N2 | High porosity on thin unmelted coats |

## How Does Free Tin Depth Deplete Into FeSn2 Intermetallic During Storage?

During mill production per <a href="https://store.astm.org/a0624_a0624m-22.html" rel="noopener noreferrer">ASTM A624 electrolytic tin mill specifications</a>, electrodeposited tin is flash-reflowed above 232 C to melt surface grains into a reflective barrier. That flash heat grows an initial thin `FeSn2` intermetallic sublayer (~0.10 to 0.15 um) right at the mild-steel boundary. The conversion math is unforgiving. Tin density is 7.28 g/cm3, so 1 g/m2 of coating equals 0.137 um of metal. `FeSn2` carries 81.1 wt% tin; every micrometer of alloy grown therefore consumes roughly 0.81 um of pure tin thickness. A 0.12 um as-reflowed alloy layer already locks up ~0.10 um of the reservoir before the coil leaves the mill.

Isothermal aging drives the layer deeper. Diffusion-controlled growth follows a parabolic law, `x = k·√t`, with `k ≈ 0.02–0.05 um/√day` at 55 C / 85% RH. Over 180 warehouse days at the upper rate, `x = 0.05 × √180 ≈ 0.67 um` of total alloy. Subtract the 0.12 um baseline: 0.55 um of fresh alloy forms, consuming `0.55 × 0.81 ≈ 0.45 um` of free tin. On `2.8 g/m2` stock (~0.38 um total), the reservoir is mathematically exhausted — free tin reaches zero and the surface converts to passive oxide over bare alloy. On `5.6 g/m2` (~0.77 um), roughly 0.32 um of active tin survives, enough for SAC305 wetting but with thin margin. On `8.4 g/m2` (~1.15 um), ~0.70 um remains and dewetting risk collapses. The same arithmetic at 40 C storage (k ≈ 0.02) yields only 0.27 um total alloy after 180 days — a 0.12 um free-tin penalty. Warehouse temperature, not calendar age, sets the shelf cliff.

![Macro surface photograph of fine-grained matte tin electrodeposit crystallite structure along a sheared alloy coupon edge](/charts/spte-tin-crystallite-surface-texture.webp "Fine-grained matte tin crystallite structure contrasting flat rolled skin against sheared base edge.")

## Microstructure Differences Between Matte and Flow-Melted Coatings

Unmelted matte tinplate exhibits a dull poly-crystalline topography with larger surface roughness and higher microscopic pinholes over cold-rolled steel peaks. Its electrodeposit nucleates as fine columnar grains with high facet density; the coarse crystal facets resist bright glare during optical inspection cameras, but open micro-pores invite sub-surface corrosion under damp tropical humidity. Pore density on 2.8–5.6 g/m2 matte stock commonly runs 5–20 pores/cm2, each a direct electrolyte path to the iron substrate.

Flow-brightened tinplate passes through a resistance or induction reflow zone at 240–260 C for 1–3 seconds. Surface grains melt, coalesce, and resolidify into large equiaxed crystals 1–10 mm across; pores heal, roughness drops below 0.3 um Ra, and the `FeSn2` layer thickens to its 0.10–0.15 um baseline. The trade is baked in: reflow buys a dense barrier at the cost of pre-consumed free tin. Matte stock starts with the full reservoir intact but pays in porosity. Verify both surface finishes against our <a href="/alloys/matte-tin-plating-tin-whisker-mitigation-copper-alloy-leads/">tin-whisker grain size guidelines</a> whenever shield edges pass close to 0.4 mm QFN pads.

## How Can SMT Lines Control Sheared Edge Oxidation in Air vs. N2 Reflow?

No matter how heavy top-face mill tin runs, blanking punches leave raw uncoated low-carbon steel exposed around perimeter solder tabs and corner bend notches. Under clean-air convection profiles (~209,000 ppm O2), mildly activated ROL0 no-clean paste cannot strip aged red iron oxides along sheared tabs cleanly. Switching the reflow chamber atmosphere below `600–800 ppm O2` cuts ambient oxygen attack during the 160 C–190 C thermal soak plateau. Molten SAC305 wets upward along vertical tab walls smoothly per <a href="https://www.electronics.org/TOC/IPC-A-610G.pdf" rel="noopener noreferrer">IPC-A-610</a> wetting fillet height rules, cutting cold perimeter skips cleanly without aggressive halide fluxes.

Hydrogen bake-out is the second lever, and it has a narrow window. A 150 C / 2 h nitrogen or forming-gas bake strips adsorbed moisture and reduces surface SnO2, but each hour at 150 C grows `FeSn2` at roughly 0.01–0.02 um/h — a 2 h bake costs ~0.02–0.04 um of free tin, tolerable on 5.6 g/m2 stock, fatal on 2.8 g/m2. Bake above 170 C and the alloy growth rate doubles; bake beyond 4 h and you have manufactured the shelf failure you were trying to prevent. Cap pre-reflow bakes at 150 C / 2 h, and never bake reels destined for storage — bake only immediately before reflow.

## Incoming Coil & Storage Qualification Rules for Shield Buying

1. **Mandate >=5.6 g/m2 minimum tin coat weight on stamped SMT cans:** Reject ultra-light 2.8 g/m2 food-can steel grades that lose pure free tin margin within 90 warehouse days.
2. **Require nitrogen-purged Moisture Barrier Bags (MBB) with HIC indicators:** Seal stamped SPTE reels right off the stamping line alongside bentonite desiccant packs rather than shipping in unsealed open trays.
3. **Run 8-hour steam-aging J-STD-002 wetting-balance audits:** Dip three tail coupons at 245 C in SAC305; confirm zero-crossing wetting force occurs within 1.2 seconds before releasing coil lots.
4. **Evaluate corrosion endurance alongside non-ferrous options:** Compare post-reflow <a href="/alloys/spte-tinplate-vs-sus304-shield-cover-shielding-effectiveness/">SPTE vs SUS304 trade-offs</a> and check <a href="https://www.iso.org/standard/81744.html" rel="noopener noreferrer">ISO 9227 salt-spray thresholds</a> before finalizing BOM specs.

For open-air warehouse storage windows beyond 90 days, evaluate sheared steel rust kinetics in our <a href="/c7521-vs-spte-shelf-life-cut-edge-corrosion/">C7521 vs. SPTE cut-edge corrosion benchmark</a>.
