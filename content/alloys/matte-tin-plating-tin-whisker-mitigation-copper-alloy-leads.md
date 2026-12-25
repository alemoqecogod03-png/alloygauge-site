---
title: "Matte Tin Plating and Tin Whisker Mitigation on Copper Alloys"
seoTitle: "Matte Tin Plating & Tin Whisker Mitigation on Copper"
description: "Preventing spontaneous tin whisker shorts on RoHS matte tin finishes using 1.5 um nickel underplates, grain size control, and 150 C annealing."
date: 2026-12-24T01:03:55Z
lastmod: 2026-12-25T09:31:00Z
authorId: "plating-corrosion-desk"
category: "Surface Finishes"
standardRef: "ASTM B545-22 / NASA NEPP"
takeaway: "Electroplated bright tin over unbarriered brass grows whiskers exceeding 145 um within 4,000 hours as zinc diffuses into tin grain boundaries. Switching to 5 um large-grain matte tin under ASTM B545-22 over a 1.5 to 2.0 um nickel underplate plus 150 C 1-hour baking caps whisker growth below 18 um."
chartImage: "/charts/matte-tin-plating-tin-whisker-mitigation-copper-alloy-leads.webp"
ogImage: "/charts/matte-tin-plating-tin-whisker-mitigation-copper-alloy-leads-og.jpg"
chartAlt: "Tin whisker growth curves over 4,000 hours comparing bright tin on brass versus matte tin with nickel barrier and post-bake"
figcaption: "Maximum measured tin whisker length over 4,000 hours at 55 C / 85% RH, contrasting 145 um growth on bright tin over brass against 18 um with matte tin, a 1.8 um nickel underplate, and 150 C post-bake."
related:
  - "c7521-vs-c7701-nickel-silver-emi-shield-can-formability"
  - "gold-flash-over-nickel-underplate-astm-b488-contact-resistance"
faqs:
  - q: "Why does pure copper form whiskers beneath matte tin even without zinc present?"
    a: "Copper diffuses rapidly into tin at ambient temperature, forming irregular Cu6Sn5 intermetallic wedges along tin grain boundaries that generate localized compressive stress extruded upward as whiskers."
  - q: "Does post-plating reflow at 255 C eliminate all tin whisker risk?"
    a: "Fusing tin melts out plating compressive stresses and forms smooth equiaxed grains, lowering whisker risk dramatically, though a nickel barrier remains mandatory to block substrate intermetallic growth."
  - q: "What minimum matte tin grain size reduces columnar whisker extrusion?"
    a: "Methane sulfonic acid (MSA) matte tin baths plated to 2 um to 6 um polygonal grains minimize vertical grain-boundary volume and cut residual compressive film stress."
  - q: "Does conformal coating completely block tin whiskers from piercing adjacent pads?"
    a: "No; thin acrylic or urethane coatings under 25 um can still be punctured by stiff whiskers over 100 um long, so nickel barrier underplates remain the primary root-cause mitigation."
citations:
  - code: "NASA NEPP Whisker"
    title: "NASA Goddard Tin Whisker Research and Mitigation Database"
    publisher: "NASA NEPP"
    url: "https://nepp.nasa.gov/whisker/"
  - code: "NASA NEPP Whisker Background"
    title: "NASA NEPP — Tin Whisker Growth Mechanisms, Compressive Stress, and Barrier Underplates"
    publisher: "NASA NEPP"
    url: "https://nepp.nasa.gov/whisker/background/index.htm"
  - code: "Directive 2011/65/EU"
    title: "EU RoHS 2 Directive 2011/65/EU — Hazardous Substance Restrictions"
    publisher: "EUR-Lex"
    url: "https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A32011L0065"
  - code: "NIST Tin Whisker Method"
    title: "NIST — Tin Whisker Test Method Development and Accelerated Growth Stress Controls"
    publisher: "National Institute of Standards and Technology"
    url: "https://www.nist.gov/publications/tin-whisker-test-method-development"
  - code: "NASA NEPP Leidecker 2007"
    title: "Metal Whiskering Failure Mechanisms in High-Reliability Electronics"
    publisher: "NASA NEPP"
    url: "https://nepp.nasa.gov/whisker/reference/tech_papers/2007-Leidecker-Metal-Whiskering.pdf"
---
## Root Cause of Compressive Stress in Pure Tin Coatings

Following the phase-out of lead-bearing SnPb solder finishes under <a href="https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A32011L0065" rel="noopener noreferrer">EU RoHS Directive 2011/65/EU</a>, pure electroplated tin became the standard solderable finish across stamped terminals and shielding cans. Yet pure tin deposits suffer from spontaneous single-crystal filaments known as tin whiskers.

As documented extensively in the <a href="https://nepp.nasa.gov/whisker/" rel="noopener noreferrer">NASA NEPP Tin Whisker Database</a>, whisker extrusion is driven by compressive stress inside the tin film. When copper or brass substrates sit directly beneath tin, copper atoms migrate upward at room temperature and grow irregular Cu6Sn5 intermetallic wedges along vertical grain boundaries.

Those intermetallic wedges expand molar volume and squeeze adjacent tin grains upward, bridging 0.4 mm fine-pitch connector leads with conductive filaments capable of carrying tens of milliamps before fusing, as cataloged in <a href="https://nepp.nasa.gov/whisker/reference/tech_papers/2007-Leidecker-Metal-Whiskering.pdf" rel="noopener noreferrer">NASA NEPP metal whiskering field failure analyses</a>. When validating RoHS-compliant plating baths, correlate lot screening against <a href="https://www.nist.gov/publications/tin-whisker-test-method-development" rel="noopener noreferrer">NIST tin whisker test method development protocols</a> rather than relying on brief room-temperature shelf audits.

## Bright Tin vs Large-Grain Matte Tin Morphology

Plating bath chemistry dictates crystal grain size and residual film stress under <a href="https://nepp.nasa.gov/whisker/background/index.htm" rel="noopener noreferrer">NASA NEPP whisker mitigation architecture guidance</a> alongside ASTM B545-22 electrodeposited tin specifications. Bright tin baths rely on heavy organic brightener additives that refine grains below 0.5 um and trap carbon co-deposits inside the lattice.

Sub-micron bright tin builds severe internal compressive stress and offers dense vertical grain-boundary highways for rapid copper diffusion. Never specify bright tin on electronic leads, shield tabs, or spring terminals.

Matte satin tin plated from low-organic methane sulfonic acid baths produces polygonal grains averaging 2 um to 6 um across. Larger grains reduce total grain-boundary volume and relieve compressive strain, cutting peak whisker lengths by more than half before secondary barriers are added.

<div class="alloy-tbl-box">
  <table>
    <caption>Tin Finish Architecture Comparison Against 4,000-Hour Environmental Whisker Risk (55 C / 85% RH)</caption>
    <thead>
      <tr>
        <th scope="col">Plating Stackup</th>
        <th scope="col">Sn Grain Size</th>
        <th scope="col">Underplate Barrier</th>
        <th scope="col">Post-Plate Thermal Process</th>
        <th scope="col">Max Whisker @ 4,000 h</th>
        <th scope="col">Reflow Wetting Balance</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Bright Sn (1.5 um) on Brass</td>
        <td>0.3–0.5 um</td>
        <td>None</td>
        <td>As-plated</td>
        <td>145 um (Fail)</td>
        <td>0.75 s (Degrades fast)</td>
      </tr>
      <tr>
        <td>Matte Sn (5.0 um) on Copper</td>
        <td>2.5–4.5 um</td>
        <td>None</td>
        <td>As-plated</td>
        <td>63 um (Marginal)</td>
        <td>0.60 s</td>
      </tr>
      <tr>
        <td>Matte Sn (5.0 um) on C7521</td>
        <td>3.0–5.0 um</td>
        <td>1.8 um Sulfamate Ni</td>
        <td>150 C for 1 h bake</td>
        <td>18 um (Pass)</td>
        <td>0.55 s (Stable 12 mo)</td>
      </tr>
      <tr>
        <td>Fused Matte Sn (4.0 um) on Cu</td>
        <td>6.0–10.0 um</td>
        <td>1.5 um Sulfamate Ni</td>
        <td>255 C hot-air fuse</td>
        <td>&lt;10 um (Pass)</td>
        <td>0.45 s</td>
      </tr>
    </tbody>
  </table>
</div>
<p class="alloy-scroll-note" data-nosnippet>Slide table sideways for full strip &amp; plating data.</p>

## Why a 1.5 to 2.0 um Nickel Underplate Is Mandatory

Even coarse-grained matte tin fails long-term thermal cycling if plated directly onto copper, brass, or <a href="/alloys/c7521-vs-c7701-nickel-silver-emi-shield-can-formability/">C7521 nickel-silver strip</a> without a diffusion barrier. Inserting 1.5 um to 2.0 um of ductile nickel sulfamate blocks copper and zinc atoms from feeding Cu6Sn5 intermetallic wedges.

Nickel reacts with tin far more slowly to form a thin, planar Ni3Sn4 layer rather than jagged grain-boundary spears. Verify nickel deposit thickness via XRF at bend corners as well as flat tabs, because sharp stamping radii often plate thinner than flat surfaces.

Avoid bright sulfonate nickel undercoats containing high sulfur stress additives when parts require post-plate forming. Low-stress sulfamate nickel bends cleanly around 1t radii without cracking the barrier and exposing raw copper beneath.

## How Does Post-Plating 150 C Annealing Relieve Film Stress?

Baking matte tin parts at 150 C for 60 minutes within 24 hours of electroplating relaxes residual lattice compression and coarsens intermetallic islands uniformly. Wait no longer than one day between plating and baking, because room-temperature diffusion begins locking in localized grain-boundary stress immediately.

If parts undergo high-temperature lead-free reflow soldering anyway, note that un-reflowed perimeter tabs and snap-on shield lids remain exposed to ambient moisture unless baked. Keep matte tin thickness between 3.5 um and 7.5 um to balance solderability against excessive compressive volume.

For sliding electrical contacts where whisker-free dry-circuit stability matters more than soldering, compare matte tin directly against <a href="/alloys/gold-flash-over-nickel-underplate-astm-b488-contact-resistance/">ASTM B488 gold-over-nickel finishes</a> and check corrosion resistance in <a href="/alloys/electroless-nickel-phosphorus-astm-b733-salt-spray-corrosion/">ASTM B733 electroless nickel benchmarks</a>.

## Thermal Cycling CTE Mismatch Between Brass and Tin

Even when a nickel barrier blocks copper-tin intermetallic diffusion, pure tin still exhibits a coefficient of thermal expansion near 22 ppm/K compared with 17 ppm/K for copper and 13 ppm/K for nickel underplates. Rapid thermal cycling between minus 55 C and plus 85 C builds cyclic biaxial stress inside the tin film.

Because tin undergoes recrystallization and creep readily at room temperature, repeated thermal expansion mismatches pump residual shear stress toward weak grain triple junctions. Alloying 2 percent to 4 percent bismuth or 0.5 percent copper into the tin bath disrupts pure tin slip planes and suppresses thermal-cycling whisker nucleation.

When thermal cycling requirements exceed 1,000 automotive qualification cycles without conformal coating protection, validate candidate finishes using standardized 55 C / 85 percent RH damp heat alongside minus 55 C to plus 85 C air-to-air shock chambers.

## Why Immersion Tin Fails High-Reliability Shielding Clips

Cheaper electroless immersion tin deposits typically measure just 0.8 um to 1.2 um thick and lack an intermediate nickel barrier entirely. At ambient warehouse temperatures, copper-tin intermetallic growth consumes the entire free tin layer within four to six months.

Once intermetallic compounds reach the outer surface and oxidize, solder wetting balance collapses completely during reflow assembly. Always restrict immersion tin strictly to rigid bare PCB pads slated for immediate assembly, never stamped copper-alloy shield cans or spring clips.

## How Should Thickness Be Measured Around Stamped Corners?

Electroplated tin current density concentrates sharply along outer stamped perimeter edges while dropping inside recessed shield pockets. A flat XRF scan showing 5.0 um nominal tin on the lid top frequently hides 1.8 um thin spots along inside wall radii or 12 um thick corner build-up.

Specify minimum local deposit thickness of 3.0 um on functional solder feet and enforce 10.0 um maximum corner build-up so progressive reel carriers do not jam automated tape-and-reel pockets. Pair XRF thickness audits with 8-hour steam-aging tests per IPC J-STD-002 protocols before releasing plating lots.

## Conformal Coating Protection Limits Against Whiskers

Acrylic or polyurethane conformal coatings slow external whisker bridging yet cannot stop whisker growth completely. Sharp tin whiskers under high compressive stress readily pierce thin 25 um acrylic films or lift edge fillets. Rely primarily on large-grain matte tin, 1.8 um sulfamate nickel barriers, and 150 C annealing rather than coating barriers alone.

Before approving bright versus matte tin coatings for ferrous shield stock, check grain flow stability under lead-free soak in our <a href="/spte-tinplate-grain-reflow-solderability/">SPTE reflow solderability guide</a>.
