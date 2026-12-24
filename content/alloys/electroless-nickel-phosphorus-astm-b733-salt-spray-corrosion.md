---
title: "Electroless Nickel-Phosphorus Salt Spray Under ASTM B733 & B117"
seoTitle: "Electroless Nickel Salt Spray Under ASTM B733 & B117"
description: "Comparing Low-P, Medium-P, and High-P electroless nickel coatings for porosity, hardness, magnetic permeability, and ASTM B117 salt spray survival."
date: 2026-12-24T01:41:17Z
lastmod: 2026-12-24T04:08:22Z
authorId: "plating-corrosion-desk"
category: "Corrosion & Plating"
standardRef: "ASTM B733-22 / ASTM B117-19"
takeaway: "Autocatalytic electroless nickel performance hinges on phosphorus content under ASTM B733-22. On carbon steel substrates, 12.5 um High-P (10-12% P) amorphous coatings survive 520 hours of ASTM B117 neutral salt spray before first red rust, versus just 96 hours for crystalline Low-P (2-4% P) deposits."
chartImage: "/charts/electroless-nickel-phosphorus-astm-b733-salt-spray-corrosion.webp"
ogImage: "/charts/electroless-nickel-phosphorus-astm-b733-salt-spray-corrosion-og.jpg"
chartAlt: "ASTM B117 salt spray survival hours and microhardness across Low-P, Medium-P, High-P, and Duplex electroless nickel"
figcaption: "ASTM B117 5% neutral salt-spray hours to first substrate red rust and Knoop microhardness across Low-P, Medium-P, High-P, and duplex electroless nickel-phosphorus deposits."
related:
  - "gold-flash-over-nickel-underplate-astm-b488-contact-resistance"
  - "matte-tin-plating-tin-whisker-mitigation-copper-alloy-leads"
faqs:
  - q: "Why does High-P electroless nickel resist salt spray so much longer than Low-P?"
    a: "Above 10 percent phosphorus, the deposit forms an amorphous metallic glass with zero crystalline grain boundaries, blocking chloride ion penetration down to the steel substrate."
  - q: "Can High-P electroless nickel be soldered reliably without gold flash?"
    a: "No; passive high-phosphorus surface films resist rosin fluxes, so specify Medium-P or topcoat with immersion gold or matte tin whenever SMT solderability is required."
  - q: "Is High-P electroless nickel magnetic?"
    a: "Above 10.5 percent phosphorus as-plated, electroless nickel is paramagnetic with relative permeability near 1.0, whereas Low-P deposits remain ferromagnetic."
  - q: "How thick must electroless nickel be to pass 500 hours of ASTM B117?"
    a: "On smooth rolled steel (Ra under 0.4 um), 12.5 um to 25 um of High-P or a duplex Medium-P/High-P stack reliably exceeds 500 hours when free of base-metal inclusions."
  - q: "When is a duplex Medium-P and High-P nickel stack justified over single-layer High-P?"
    a: "Specifying a 7.5 um Medium-P build layer beneath 12.5 um High-P lowers bath cycle time while creating an electrochemical step that delays rust bleed-through past 720 hours."
citations:
  - code: "NIST Material Measurement"
    title: "NIST Materials Measurement Science Division — Alloy Microstructure and Surface Analysis"
    publisher: "National Institute of Standards and Technology"
    url: "https://www.nist.gov/mml/materials-measurement-science-division"
  - code: "ASTM B117-19"
    title: "ASTM B117-19 — Standard Practice for Operating Salt Spray (Fog) Apparatus"
    publisher: "ASTM International"
    url: "https://store.astm.org/b0117-19.html"
  - code: "NIST Structural Materials"
    title: "NIST Materials and Structural Systems Division — Mechanical and Corrosion Testing"
    publisher: "National Institute of Standards and Technology"
    url: "https://www.nist.gov/el/materials-and-structural-systems-division"
---
## Autocatalytic Throw Power vs Electroplated Current Crowding

Unlike electrolytic nickel baths that deposit twice as much metal onto sharp stamped corners while starving recessed shield pockets, autocatalytic electroless nickel reduces nickel ions chemically across every wetted surface. Governed by <a href="https://www.nist.gov/mml/materials-measurement-science-division" rel="noopener noreferrer">NIST Materials Measurement surface analysis benchmarks</a> and ASTM B733-22 electroless nickel-phosphorus classes, deposit thickness stays uniform within plus or minus 10 percent inside deep-drawn cans and threaded standoffs.

That uniform coverage eliminates thin blind-zone porosity where galvanic rust typically initiates. However, corrosion life, hardness, and magnetic response vary dramatically across the five ASTM B733 phosphorus alloy classes.

Specifying generic "electroless nickel" on a part print invites plating shops to run fast, bright Medium-P baths that fail harsh coastal humidity tests. Always call out the exact phosphorus range and service thickness class.

## How Phosphorus Percentage Controls Structure and Salt Life

At 2 percent to 4 percent phosphorus (Low-P), deposits crystallize into fine-grained nickel that exhibits high as-plated hardness near 680 HK100. Unfortunately, dense crystalline grain boundaries create microscopic pathways for chloride attack during <a href="https://store.astm.org/b0117-19.html" rel="noopener noreferrer">ASTM B117-19 neutral salt spray exposure</a>.

Medium-P coatings (5 percent to 9 percent phosphorus) mix nanocrystalline and amorphous zones, doubling bath deposition speed while reaching roughly 210 hours to first red rust at 12.5 um thickness on carbon steel.

High-P deposits (10 percent to 13 percent phosphorus) solidify as a completely amorphous glass devoid of grain boundaries. Because nickel-phosphorus is cathodic to steel, even one pinhole causes galvanic rust; amorphous High-P dramatically suppresses through-pores and sustains 520 hours or more at 12.5 um when applied over smooth strip.

<div class="alloy-tbl-box">
  <table>
    <caption>ASTM B733-22 Electroless Nickel Grades: Corrosion, Hardness &amp; Magnetic Trade-Offs (12.5 um on Steel)</caption>
    <thead>
      <tr>
        <th scope="col">ASTM B733 Alloy Class</th>
        <th scope="col">Phosphorus (wt%)</th>
        <th scope="col">Microstructure</th>
        <th scope="col">As-Plated Hardness</th>
        <th scope="col">ASTM B117 Red Rust</th>
        <th scope="col">Magnetic &amp; Solder Notes</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Low-P (Type II)</td>
        <td>2–4% P</td>
        <td>Crystalline</td>
        <td>650–700 HK100</td>
        <td>96 h</td>
        <td>Ferromagnetic; fair solderability</td>
      </tr>
      <tr>
        <td>Medium-P (Type IV)</td>
        <td>5–9% P</td>
        <td>Mixed Nano/Amorphous</td>
        <td>530–590 HK100</td>
        <td>210 h</td>
        <td>Weakly magnetic; good bright finish</td>
      </tr>
      <tr>
        <td>High-P (Type V)</td>
        <td>10–13% P</td>
        <td>Amorphous Glass</td>
        <td>490–530 HK100</td>
        <td>520 h</td>
        <td>Non-magnetic (&mu;r ~1.0); poor bare solder</td>
      </tr>
      <tr>
        <td>Duplex Mid + High-P (20 um)</td>
        <td>6% base / 11% cap</td>
        <td>Compressive Dual Seal</td>
        <td>520–550 HK100</td>
        <td>960+ h</td>
        <td>Requires 10+10 um minimum stack</td>
      </tr>
    </tbody>
  </table>
</div>
<p class="alloy-scroll-note" data-nosnippet>Slide table sideways for full strip &amp; plating data.</p>

## Why Heat-Treating High-P Destroys Corrosion Margin

Baking electroless nickel at 400 C for one hour precipitates hard Ni3P particles, boosting surface hardness past 950 HK100 as verified via <a href="https://www.nist.gov/el/materials-and-structural-systems-division" rel="noopener noreferrer">NIST mechanical and microindentation testing benchmarks</a> aligned with ASTM E384-22. That hardening step is standard for sliding wear shafts, yet catastrophic for corrosion resistance.

Crystallizing Ni3P shrinks film volume and generates micro-cracks radiating straight down to the base steel. Never specify 400 C bake hardening on High-P housings exposed to salt fog; restrict post-plate baking on steel springs solely to 190 C hydrogen-embrittlement relief.

## Substrate Roughness, Solderability, and RF Contact Finishes

Salt spray survival hinges as heavily on base metal cleanliness as bath phosphorus percentage. Stamped burr edges, embedded mill scale, or surface roughness above Ra 0.8 um trap plating hydrogen bubbles and leave open pores through a 12.5 um High-P film.

Because passive High-P resists mild electronics fluxes, add an immersion gold flash when designing RF connector shells or <a href="/alloys/gold-flash-over-nickel-underplate-astm-b488-contact-resistance/">ASTM B488 low-resistance ground contacts</a>. For solderable stamped cans, compare electroless nickel barrier options against <a href="/alloys/spte-tinplate-vs-sus304-shield-cover-shielding-effectiveness/">SPTE tinplate and SUS304 stainless strip</a>.

When shielding low-frequency magnetic noise, note that High-P coatings add zero ferromagnetic flux path because relative permeability sits at 1.0. Verify frequency-dependent shielding attenuation across substrate metals in our <a href="/calculator/">SE(dB) Material Comparison Calculator</a>.

## Duplex Medium-P and High-P Barrier Architecture

When industrial or marine enclosures demand 720 to 1,000 hours of neutral salt spray survival without stepping up to solid stainless steel, specify a duplex electroless nickel stack. First plate 10 um of compressive Medium-P nickel (6 to 8 percent P), followed immediately by 10 to 15 um of amorphous High-P nickel (10 to 12 percent P).

Because the outer High-P layer is slightly anodic relative to the underlying Medium-P layer, any rare microscopic pit stalls laterally at the interface rather than drilling vertically into the carbon steel substrate. That sacrificial lateral spread extends time to first red rust past 960 hours consistently.

## How Do Bath Age and Stabilizer Chemistry Shift Internal Film Stress?

Electroless nickel bath chemistry ages across successive metal turnovers (MTO), accumulating sodium orthophosphite byproducts. Beyond 4 to 5 MTOs, internal deposit stress shifts from compressive to tensile—even in High-P formulations—raising blister and micro-cracking susceptibility on stamped bends.

Require plating suppliers to log MTO bath age on quality certificates and enforce periodic nitric-acid porosity checks alongside cross-section thickness verification. Also ensure cadmium-free and lead-free bath stabilizers are specified so coated components remain 100 percent compliant with EU RoHS homogeneous limits.

## Hydrogen Embrittlement Relief on High-Strength Springs

Acid pickling and electroless plating liberate atomic hydrogen that diffuses into cold-rolled spring steels exceeding 1,000 MPa tensile strength. Without prompt thermal outgassing, delayed brittle fracture snaps spring clips under static assembly load days after installation.

Bake high-strength steel parts at 190 C to 210 C for at least 8 hours within 4 hours of exiting the plating tank. Note that 190 C baking safely drives out mobile hydrogen without precipitating brittle Ni3P cracks inside High-P coatings.

## How Does Static ASTM B117 Fog Compare With Cyclic Corrosion Testing?

Remember that continuous 35 C 5 percent NaCl fog under ASTM B117 keeps surfaces constantly wet, accelerating sacrificial corrosion differently than real dry-wet atmospheric cycles. Use B117 primarily as a lot-to-lot plating porosity quality gate rather than a literal calendar-year life predictor.

## Ferroxyl Paper Porosity Testing on Thin Deposits

Before committing 480 hours of chamber time to a new plating vendor, run a 10-minute potassium ferricyanide ferroxyl paper porosity check on coated steel coupons. Blue spots pinpoint open substrate pores immediately, letting quality engineers adjust pre-plate acid pickling or bath filtration before mass production begins.


