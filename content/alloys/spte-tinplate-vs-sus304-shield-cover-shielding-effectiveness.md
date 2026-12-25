---
title: "SPTE Tinplate vs SUS304 Shielding Effectiveness and Solderability"
seoTitle: "SPTE Tinplate vs SUS304 Shielding & Solderability"
description: "Evaluating low-frequency magnetic attenuation, skin depth, reflow solder wetting, and cut-edge rust between SPTE tinplate and SUS304 stainless steel."
date: 2026-12-24T03:04:29Z
lastmod: 2026-12-25T09:44:00Z
authorId: "ferrous-shielding-desk"
category: "Ferrous Shield Strips"
standardRef: "ASTM A240 / ASTM B545"
takeaway: "At 1 MHz in near-field magnetic waves, 0.20 mm SPTE tinplate (effective ur ~123, 12% IACS) achieves 39.4 dB total shielding effectiveness versus 11.8 dB for non-magnetic SUS304 stainless (ur 1.02, 2.4% IACS). SPTE permeability rolls off toward 1.0 above 100 MHz, while exposed slit edges rust within 48 hours under ASTM B117."
chartImage: "/charts/spte-tinplate-vs-sus304-shield-cover-shielding-effectiveness.webp"
ogImage: "/charts/spte-tinplate-vs-sus304-shield-cover-shielding-effectiveness-og.jpg"
chartAlt: "Near-field magnetic shielding effectiveness curves from 100 kHz to 500 MHz for SPTE with permeability roll-off, C7521, and SUS304"
figcaption: "Near-field H-wave Schelkunoff shielding effectiveness (20 mm source, 0.20 mm strip) incorporating ferromagnetic permeability roll-off mu_r(f) in SPTE and a 120 dB board-level practical cap."
related:
  - "c7521-vs-c7701-nickel-silver-emi-shield-can-formability"
  - "electroless-nickel-phosphorus-astm-b733-salt-spray-corrosion"
faqs:
  - q: "Why does SUS304 fail to solder directly on standard lead-free SMT reflow lines?"
    a: "SUS304 rapidly forms a dense chromium oxide passive film that repels mild ROL0 no-clean fluxes; it requires a pre-plated Wood's nickel strike plus tin topcoat or mechanical clip retention."
  - q: "Does cold-rolling SUS304 into full-hard temper change its magnetic shielding?"
    a: "Heavy cold work induces partial strain-induced martensite in 304 stainless, nudging relative permeability from 1.02 toward 1.4 to 3.0, which remains far below soft steel SPTE."
  - q: "How should cut SPTE shield edges be protected against warehouse humidity rust?"
    a: "Keep relative storage humidity below 50 percent with VCI Kraft wrapping or specify post-stamped electrolytic tin seal on stamped tabs destined for high-humidity chassis."
citations:
  - code: "NIST Technical Note 1202"
    title: "NIST / NBS Technical Note 1202 — Electromagnetic Shielding Theory and Material Attenuation"
    publisher: "National Institute of Standards and Technology"
    url: "https://nvlpubs.nist.gov/nistpubs/Legacy/TN/nbstechnicalnote1202.pdf"
  - code: "ASTM B545-22"
    title: "ASTM B545-22 — Standard Specification for Electrodeposited Coatings of Tin"
    publisher: "ASTM International"
    url: "https://store.astm.org/b0545-22.html"
  - code: "CDA Copper Conductivity"
    title: "Properties of Copper and Copper Alloys — Conductivity & Relative Shielding Baseline"
    publisher: "Copper Development Association"
    url: "https://copper.org/resources/copper-alloys-properties-uses/properties-of-copper/"
  - code: "ASTM Metals Program"
    title: "ASTM International Ferrous & Non-Ferrous Metals Standards Directory"
    publisher: "ASTM International"
    url: "https://regional.astm.org/industry/metals"
---
## Ferromagnetic Absorption vs Non-Magnetic Conductivity

Low-frequency switching regulators and buck inductors operating between 100 kHz and 20 MHz generate low-impedance magnetic near fields that pierce thin non-magnetic metal easily. Choosing between electrolytic tinplate (SPTE) and austenitic ASTM A240/A240M-24 stainless steel SUS304 hinges on relative permeability as analyzed in <a href="https://nvlpubs.nist.gov/nistpubs/Legacy/TN/nbstechnicalnote1202.pdf" rel="noopener noreferrer">NIST Technical Note 1202 shielding attenuation physics</a>.

SPTE consists of low-carbon cold-rolled steel base strip coated on both faces with flow-brightened tin. Below 1 MHz, low-carbon steel exhibits high effective relative permeability (rolling off smoothly from 200 near DC to roughly 123 at 1 MHz and toward 1.0 at gigahertz frequencies) alongside 12 percent IACS conductivity, shrinking 1 MHz skin depth to 41 um.

Annealed SUS304 covered under <a href="https://regional.astm.org/industry/metals" rel="noopener noreferrer">ASTM metals specifications</a> takes the opposite path: it stays austenitic and essentially non-magnetic at relative permeability 1.02 with only 2.4 percent IACS conductivity compared against <a href="https://copper.org/resources/copper-alloys-properties-uses/properties-of-copper/" rel="noopener noreferrer">Copper Development Association electrical conductivity baselines</a>. Its 1 MHz skin depth stretches to 422 um—more than double a standard 0.20 mm shield wall—cutting magnetic absorption severely.

## Reflow Solderability and Two-Piece Fence Cost

Manufacturing workflow differs sharply between the two ferrous strips. SPTE carries 2.8/2.8 g/m2 or 5.6/5.6 g/m2 of reflow-fused tin consistent with <a href="https://store.astm.org/b0545-22.html" rel="noopener noreferrer">ASTM B545-22 tin coating protection principles</a>, enabling direct SAC305 soldering on standard pick-and-place lines.

Raw SUS304 is virtually unsolderable with electronics-grade ROL0 flux because its self-healing Cr2O3 surface film blocks tin wetting. To solder a SUS304 shield frame directly to PCB pads, mills must apply an acid Wood's nickel strike followed by 3 um of matte tin, wiping out stainless steel's raw cost edge.

In production builds, designers normally pair a solderable SPTE or <a href="/alloys/c7521-vs-c7701-nickel-silver-emi-shield-can-formability/">C7521 nickel-silver frame</a> on the PCB with a snap-on unplated SUS304 lid when high mechanical lid stiffness is required.

{{< yt_lite id="ElaVUdclFvM" title="Why Stainless Steel is Corrosion Resistant — Chromium Oxide Passivation Physics" >}}

<div class="alloy-tbl-box">
  <table>
    <caption>0.20 mm Ferrous &amp; Copper-Alloy Shielding Strip Comparison (1 MHz H-Wave &amp; SMT Readiness)</caption>
    <thead>
      <tr>
        <th scope="col">Strip Material</th>
        <th scope="col">Rel. &mu;r</th>
        <th scope="col">Conductivity</th>
        <th scope="col">1 MHz Skin Depth</th>
        <th scope="col">1 MHz Magnetic SE</th>
        <th scope="col">Cut-Edge B117 Corrosion</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>SPTE Tinplate (5.6/5.6 g/m2)</td>
        <td>123 (@1 MHz)</td>
        <td>12.0% IACS</td>
        <td>41.3 um</td>
        <td>39.4 dB</td>
        <td>Red rust at 24–48 h on slit edges</td>
      </tr>
      <tr>
        <td>C7521 Nickel Silver</td>
        <td>1.0</td>
        <td>6.2% IACS</td>
        <td>201 um</td>
        <td>16.5 dB</td>
        <td>Green/brown tarnish; no red rust</td>
      </tr>
      <tr>
        <td>SUS304 Stainless (Annealed)</td>
        <td>1.02</td>
        <td>2.4% IACS</td>
        <td>422 um</td>
        <td>11.8 dB</td>
        <td>&gt;500 h free of red rust</td>
      </tr>
      <tr>
        <td>SUS304 + 2 um Ni / 3 um Sn</td>
        <td>1.05</td>
        <td>2.8% IACS</td>
        <td>385 um</td>
        <td>12.6 dB</td>
        <td>&gt;240 h (Sn sacrifices slowly)</td>
      </tr>
    </tbody>
  </table>
</div>
<p class="alloy-scroll-note" data-nosnippet>Slide table sideways for full strip &amp; plating data.</p>

## Cut-Edge Corrosion and Storage Risks on SPTE

While SPTE wins clearly on material price, low-frequency magnetic attenuation, and bare solderability, stamping shears raw carbon steel edges bare. Whenever sheared SPTE cans sit in humid warehouses or coastal electronics enclosures, exposed steel edges rust rapidly under galvanic attack from the surrounding tin.

In unsealed <a href="/alloys/electroless-nickel-phosphorus-astm-b733-salt-spray-corrosion/">ASTM B117 neutral salt-spray chambers</a>, raw sheared SPTE tabs exhibit orange rust bloom within 24 to 48 hours. Even though thin edge rust rarely degrades bulk electrical shielding, automotive Tier-1 cosmetic audits reject visible iron oxide flakes near high-voltage pins.

For harsh automotive under-hood or marine modules, replace SPTE with post-plated nickel-phosphorus over steel or <a href="/alloys/c7521-vs-c7701-nickel-silver-emi-shield-can-formability/">C7521 nickel silver</a>. Compare exact shielding curves across thickness gauges using our <a href="/calculator/">SE(dB) Material Comparison Calculator</a>.

## Reflow Coplanarity and Thermal Expansion Mismatch

Both SPTE and ferritic steels offer a thermal expansion coefficient near 11.5 ppm/K, whereas austenitic SUS304 expands at 17.3 ppm/K—closely tracking standard FR4 PCB X-Y expansion around 15 to 17 ppm/K. Across wide 45 mm shield frames, SPTE's lower CTE induces slightly higher fillet shear strain during 260 C peak reflow.

Specify T3 or T4-BA continuous-annealed SPTE tempers with smooth bright stone finish and enforce 0.08 mm maximum coplanarity inspection before tape-and-reel packaging.

## Continuous Annealed (CA) vs Batch Annealed (BA) SPTE Tempers

Not all SPTE tinplate behaves identically inside high-speed progressive stamping dies. Batch-annealed (BA) SPTE produces slightly softer, more isotropic grains suited for deep-drawn joint-free cans where corner wall thinning must stay uniform without tearing.

Continuous-annealed (CA) T3 or T4 strip yields finer grain size and higher directional stiffness, resisting buckling during automated vacuum pick-and-place nozzle handling on 0.15 mm thin lids. Always match Rockwell HR30T temper specifications (57 +/- 3 for T3 vs 61 +/- 3 for T4) to draw depth before releasing die prints.

## When Should Teams Choose Laser-Welded SUS304 Over Drawn SPTE Cans?

When mechanical drop-test stiffness or extreme corrosion resistance forces selection of unplated SUS304 covers, verify corner construction carefully. Open folded SUS304 corners leave 1.5 mm vertical gaps that radiate strongly above 1.8 GHz, eroding high-frequency EMI margin despite thick steel walls.

Spot-welding or micro-laser welding folded SUS304 corners every 0.4 mm closes gigahertz slot leakage effectively, though laser weld heat tint must stay clear of mating clip retention zones. Alternatively, pair a deep-drawn C7521 one-piece joint-free can with matte tin finish for zero corner gaps.

## How Does Shield Thickness Affect Lead-Free Reflow Heat Sinking?

Increasing shield wall thickness from 0.15 mm to 0.30 mm boosts low-frequency magnetic absorption on SPTE, yet doubles thermal mass along SMT perimeter solder pads. Thick 0.30 mm steel or copper-alloy frames wick heat rapidly away from SAC305 paste joints, risking tombstoning or cold solder voids on adjacent 0402 passives.

Check thermal soak profiles and add small perimeter thermal-relief notches along the shield foot flange whenever wall gauge exceeds 0.25 mm. For spring-clip ground retention tabs mated to SUS304 lids, verify stress relaxation stability in our <a href="/alloys/beryllium-copper-c17200-emi-fingerstock-stress-relaxation/">C17200 beryllium copper benchmark</a>.

## Coating Weight Verification by Coulometric Stripping

Inspect incoming SPTE tin coating weights (2.8/2.8 vs 5.6/5.6 g/m2) using coulometric stripping per ASTM A630 rather than relying solely on raw XRF scans, because XRF averages free tin together with the underlying brittle FeSn2 alloy layer. Preserving at least 0.50 um of unalloyed free tin guarantees rapid 255 C solder wetting after six months of warehouse storage.

## Passivation Film Aging and Flux Compatibility

Mills apply mild dichromate-free or low-chromate passivation dips onto SPTE coils to prevent yellow tin oxide yellowing during maritime shipping. Verify RoHS compliance and wetting-balance zero-cross times on aged coils because excessive silicate passivation slows mild no-clean paste coalescence along narrow SMT shield tabs.

When specifying exposed unplated perimeters on ferrous covers, review sheared-edge wetting decay in the <a href="/c7521-vs-spte-shelf-life-cut-edge-corrosion/">C7521 vs. SPTE shelf-life analysis</a> and reflow passivation behavior in our <a href="/spte-tinplate-grain-reflow-solderability/">SPTE grain and reflow solderability note</a>.
