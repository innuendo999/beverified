# Liveness test protocols compared (2026-12-01)

Why this file exists: ISO/IEC 30107-3 defines how to test and report presentation attack detection, but it has no levels. "Level 1, 2, 3" belong to each lab's own protocol, so the same words can mean different tests. Liveness 1.1 (`docs/scoring-liveness.md`) scores by the lab's level and names the lab on the page. This table records what each protocol tests, so the rule can move to "strength of the protocol" once the gaps below are filled.

Only public sources; "not public" means we did not find it. Accessed 1 Dec 2026.

## Presentation attacks (PAD)

| Lab and level | Attack instruments | Attacks and genuine users | Pass rule | BPCER | Public list of results | Source |
|---|---|---|---|---|---|---|
| iBeta Level 1 | Home or office equipment, artefact cost up to $30, about 8 hours per subject or species | Target 150 attacks and 50 genuine presentations (liveness-only test). Six species across vendors | 0% attack success | Limit 15%. The letter says it is in the final report, not the value | Yes: letters posted with vendor consent | iBeta letters page |
| iBeta Level 2 | 3D-printed, resin or latex masks, cost up to $300, 2 to 4 days per subject or species | Example: Didit Level 2 (Nov 2026): 6 subjects, 5 species, 300 attacks | 1% attack success | Limit 15%, value not in the letter | Yes | iBeta letters page; Didit letter |
| iBeta Level 3 | Hyper-realistic masks and special environments, 7 days per species | Not public on the page | 5% attack success | Limit 10%, value not in the letter | Yes | iBeta letters page |
| BixeLab Level 3 | "Level C" instruments | Examples: Oz Forensics 100 Level C attacks, 4 species, 50 genuine transactions from 10 subjects; Verichains 100 attacks, 4 species, 40 genuine from 8 subjects | Not public on one page; letters report APCER and BPCER | Reported in the letter (Oz: 0%) | No register. Letters sit on vendors' sites, news via Biometric Update | Biometric Update reports of BixeLab letters |
| Ingenium Level 3 | 3D masks | Not public | "Four demanding criteria" (Ingenium on Paravision); criteria not published | Part of the criteria | No register | Biometric Update, Aug 2025 |
| FIDO Face Verification (IdV Face), Levels 1 and 2 | FIDO's species per level, tested by FIDO-accredited labs (Ingenium, BixeLab, TÜV IT and others) | Per FIDO Biometrics Requirements v4.x | IAPAR limit per FIDO requirements; FRR and FAR limits too | FRR is published on the certificate (iProov 0.14%) | Yes: FIDO certified products list with FAR, FRR, IAPAR | FIDO list; FIDO Biometrics Requirements |
| DHS RIVR 2025 Track 3 | Three attack classes, real people on several phones, active and passive groups | 6 active and 12 passive systems, anonymous aliases | DHS goals and thresholds for APCER, BPCER, satisfaction and time (active BPCER threshold 5%) | Published for every alias, worst case | Yes: mdtf.org results; an alias counts only when the vendor discloses it | mdtf.org; Biometric Update; vendor releases |

## Injection attacks (IAD)

| Lab | Basis | What a published test covered | Levels | Public list | Source |
|---|---|---|---|---|---|
| BixeLab | CEN/TS 18099:2024 ("in close alignment") | Aware (2026): 600 injection transactions, 10 instrument species, 4 methods (virtual camera, USB camera, function hooking, rooted device), 300 genuine transactions, BPCER 0% against CEN/TS 18099 Annex A | Not published as named levels on one page; FaceTec reports "Level 5" | No | IDTechWire on Aware; FaceTec testing report |
| Ingenium | CEN/TS 18099 | FaceTec (Nov 2025): "Level 2 IAD (CEN High)" evaluation statement | Ingenium levels mapped to CEN "High" | No | FaceTec's Ingenium letter |
| iBeta, CLR Labs, KPMG Switzerland (STS 0789) | CEN/TS 18099 | Offered; examples not opened yet | Not checked | No | Biometric Update, Aug and Sep 2026 |
| FIDO IdV Face | Injection requirement only in the 2026 draft (v5.0) | Current certificates show no injection result | n/a | FIDO list | FIDO Biometrics Requirements v5.0 draft |

## What this means for scoring

1. **Levels are not comparable across labs yet.** iBeta publishes its pass rules. BixeLab and Ingenium publish them only inside letters we have to open one by one. Until we hold the protocol for each lab and level, Liveness 1.1 scores by the lab's level and the page names the lab.
2. **A passed iBeta test bounds BPCER, but does not publish it.** Passing means BPCER is at most 15% (Level 1 and 2) or 10% (Level 3). That is a ceiling, not a value. Under 1.1 "BPCER public" still needs a figure (BixeLab letter, FIDO certificate, RIVR, or the vendor quoting the lab's report).
3. **FIDO and RIVR are the only sources with numbers for every listed product.** That is why 1.1 counts them per metric.
4. **IAD is the least standard area.** "Level 5", "CEN High" and "close alignment" are each lab's own wording. 1.1 keeps the coarse steps (opened letter, High, both capture types) until labs publish comparable protocols.

## To fill next

- iBeta Level 3: number of attacks and genuine presentations (in the letters; open the Sumsub, Yoti, Incode and Shufti Level 3 letters).
- Ingenium's four Level 3 criteria and its IAD level definitions (ask Ingenium, or open a published letter).
- BixeLab's level definitions (BixeLab's guidance post on Level 3, Feb 2026).
- RIVR Track 3 goal and threshold values per metric (printable results PDF on mdtf.org).

## Sources

- iBeta, ISO 30107-3 PAD confirmation letters: https://www.ibeta.com/iso-30107-3-presentation-attack-detection-confirmation-letters/
- iBeta letter, Didit Identity, Level 2, Nov 2026: https://www.ibeta.com/wp-content/uploads/2026/11/261109-Didit-Identity-PAD-Level-2-Confirmation-Letter-iOS.pdf
- Biometric Update, Oz Forensics passes Level 3 PAD by BixeLab: https://www.biometricupdate.com/202603/oz-forensics-passes-level-3-biometric-pad-evaluation-by-bixelab-with-no-errors
- Biometric Update, BixeLab testing activity (Verichains Level 3, Advance.AI IAD): https://www.biometricupdate.com/202606/bixelab-testing-activity-highlights-expansion-of-biometric-assurance
- Biometric Update, Paravision Level 3 PAD by Ingenium: https://www.biometricupdate.com/202508/paravision-biometric-liveness-detection-reaches-pad-level-3-in-ingenium-evaluation
- FIDO certified Face Verification products: https://fidoalliance.org/certification/identity-verification/face-verification/fido-certified-products/
- FIDO Biometrics Requirements v5.0 review draft (Sep 2026): https://fidoalliance.org/specs/biometric/requirements/Biometrics-Requirements-v5.0-rd02-20260901.pdf
- DHS RIVR results: https://mdtf.org/rivr/Results
- Identy.io RIVR release (5% active BPCER threshold), via Biometric Update: https://www.biometricupdate.com/202603/identy-biometric-pad-incode-and-microblink-document-validation-among-rivr-winners
- IDTechWire, Aware BixeLab CEN/TS 18099 evaluation: https://idtechwire.com/awares-intelligent-liveness-records-zero-injection-attack-bypasses-in-bixelab-cen-ts-18099-evaluation/
- FaceTec, Ingenium IAD evaluation statement: https://facetec.com/FaceTec_Ingenium_Level_5_Pass_Letter.pdf
- Biometric Update, accredited IAD lab options (iBeta, BixeLab, CLR Labs, Ingenium, KPMG STS 0789): https://www.biometricupdate.com/202609/accredited-testing-lab-options-grow-as-iad-providers-seek-edge-in-burgeoning-market
