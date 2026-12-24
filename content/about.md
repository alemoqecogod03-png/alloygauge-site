---
title: "About AlloyGauge Engineering"
seoTitle: "About AlloyGauge | Strip Alloys & Plating Reference"
description: "Editorial verification workflow, ASTM & NIST standards alignment, and non-sponsored materials engineering scope of AlloyGauge."
schemaType: "AboutPage"
type: "page"
url: "/about/"
date: 2026-12-24T00:10:45Z
lastmod: 2026-12-24T04:06:19Z
---
AlloyGauge Engineering is an independent, non-commercial technical materials reference covering cold-rolled electronic metal strips, surface plating stacks, salt-spray corrosion resistance, and tin-whisker mitigation. Built specifically for stamping process engineers, EMC packaging specialists, and supplier quality auditors, the handbook consolidates reproducible strip property tables, temper limits, and metallurgy failure mechanisms in one structured index.

## Why Unified Strip & Plating Data Matters

Board-level shielding engineers frequently optimize electrical conductivity or low-frequency magnetic absorption without verifying progressive stamping bend radii, cut-edge galvanic corrosion, or whisker growth across fine-pitch solder joints. Conversely, metal fabricators occasionally substitute C7701 spring strip or unplated stainless steel into soldered assemblies without checking SAC305 flux wetting or high-temperature contact stress relaxation. Bringing mechanical formability, electroplating microstructure, and Schelkunoff electromagnetic shielding tradeoffs together eliminates late-stage tooling redesigns between EVT and mass production.

## Source Cross-Verification & Primary Data Validation

Every conductivity rating (% IACS), 0.2 percent yield strength envelope, minimum bend radius-to-thickness ratio (`R/t`), and tin-whisker barrier guideline published on this site is cross-checked directly against public primary technical institutions and official specification frameworks rather than unverified broker brochures:

- **Copper Development Association (CDA):** Electrical conductivity, thermal relaxation curves, and cold-rolled temper tolerances across C1100 ETP copper, C5191 phosphor bronze, C7521/C7701 nickel silvers, and C17200 copper-beryllium alloys.
- **NIST Electromagnetics & Materials Divisions:** Electromagnetic shielding attenuation theory (including NIST Technical Note 1202), microindentation hardness benchmarks, and statistical capability methodology via the NIST/SEMATECH e-Handbook.
- **NASA NEPP & EUR-Lex Directives:** Pure matte tin whisker extrusion kinetics, intermetallic `Cu6Sn5` growth beneath compressive film strain, mandatory 1.5 to 2.0 um sulfamate nickel barrier layers, and hazardous substance limits under EU RoHS Directive 2011/65/EU and REACH Regulation (EC) No 1907/2006.
- **OSHA & Industry Test Standards:** Workplace beryllium alloy exhaust controls under OSHA 29 CFR 1910.1024 alongside standardized designations for ASTM B117 neutral salt fog, ASTM B122 nickel silver, ASTM B194 BeCu, ASTM B488 engineering gold, ASTM B545 tin coatings, ASTM B733 electroless nickel-phosphorus, ASTM A240 stainless sheet, and IPC plating benchmarks.

## Physical Modeling Transparency in the SE(dB) Comparator

Our interactive [Metal Shielding Effectiveness SE(dB) Material Comparison Calculator](/calculator/) models ferromagnetic relative permeability (`μr(f)`) for low-carbon SPTE tinplate as a smooth frequency-dependent roll-off toward unity rather than holding an unphysical static low-frequency permeability constant into gigahertz bands. To prevent misleading textbook extrapolations, total board-level shielding outputs enforce a realistic 120 dB practical engineering ceiling and display explicit guidance noting that real-world can attenuation is capped by perimeter solder gaps, ventilation apertures, and common-mode PCB coupling.

## Editorial Independence & Non-Sponsorship Policy

AlloyGauge Engineering operates strictly without rolling-mill sponsorships, alloy distributor placements, affiliate commissions, paid catalog listings, or third-party advertising networks. No coil supplier, plating chemical house, or progressive stamping vendor influences temper recommendations, failure mode tables, or property ratings. Noticeable typographical errors or updated ASTM/IPC edition clauses reported by practicing engineers are audited against primary reference documents and recorded transparently inside revision timestamps.

## Editorial Desks & Technical Scope

- **Copper Alloys & Strip Desk** — Metallurgy & Formability Contributor. Focuses on C7521, C7701, C5191, and C17200 copper-alloy strip formability, grain-direction anisotropy, and cold-rolled temper qualification.
- **Surface Finishing & Corrosion Desk** — Plating & Reliability Contributor. Covers matte tin whisker suppression, electroless nickel-phosphorus barrier chemistry, cobalt hard gold porosity, and neutral salt-spray evaluation.
- **Ferrous Shielding Desk** — Strip Gauge & Solderability Contributor. Specializes in SPTE tinplate permeability roll-off, SUS304 stainless spring strips, cut-edge oxidation, and reflow coplanarity stability.

## Deterministic Property Visualization & Unit Discipline

Quantitative charts rendered across AlloyGauge—comparing 0.2 percent yield strength, % IACS electrical conductivity, salt-spray hours to red rust, and cumulative contact resistance—are generated programmatically from structured property JSON specifications via matplotlib rather than synthetic AI plots. Every figure uses consistent millimeter, micrometer, MPa, HV, and hour scales paired with an accessible tabular summary directly below the chart so practicing engineers can read exact values across desktop and smartphone viewports without guessing tick marks.

To maintain strict transparency across revisions, each alloy datasheet tracks its UTC publication and verification timestamp independently, keeps all citations anchored to publicly accessible institutions and primary standards descriptors, and never blends unplated bare strip metrics with plated barrier stacks. Consult our [SE(dB) Material Comparison Calculator](/calculator/), review our [zero-tracking privacy policy](/privacy-policy/), read the [material qualification terms of reference](/terms/), or reach our desk via the [editorial contact page](/contact/).
