# Liveness test protocols compared (2026-12-01)

Why this file exists: ISO/IEC 30107-3 defines how to test and report presentation attack detection, but it has no levels. "Level 1, 2, 3" belong to each lab's own protocol, so the same words can mean different tests. Liveness 1.1 (`docs/scoring-liveness.md`) scores by the lab's level and names the lab on the page. This table records what each protocol tests, so the rule can move to "strength of the protocol" once the gaps below are filled.

Only public sources; "not public" means we did not find it. Accessed 1 Dec 2026; rows marked (3 Dec) were filled from the letters and lab pages on 3 Dec 2026.

## Presentation attacks (PAD)

| Lab and level | Attack instruments | Attacks and genuine users | Pass rule | BPCER | Public list of results | Source |
|---|---|---|---|---|---|---|
| iBeta Level 1 | Home or office equipment, artefact cost up to $30, about 8 hours per subject or species | Target 150 attacks and 50 genuine presentations (liveness-only test). Six species across vendors | 0% attack success | Limit 15%. The letter says it is in the final report, not the value | Yes: letters posted with vendor consent | iBeta letters page |
| iBeta Level 2 | 3D-printed, resin or latex masks, cost up to $300, 2 to 4 days per subject or species | Example: Didit Level 2 (Nov 2026): 6 subjects, 5 species, 300 attacks | 1% attack success | Limit 15%, value not in the letter | Yes | iBeta letters page; Didit letter |
| iBeta Level 3 (3 Dec) | Hyper-realistic masks with special environments and accessories; tester with at least 16 hours of research on the modality; 7 days per species, 4 days per subject | Same in the three letters opened (Incode Feb 2026, Shufti Pro Apr 2026, Sumsub Sep 2026): 3 species, 150 attacks per species per device, 450 per device, 900 across two devices; 50 genuine presentations per species. Subjects "cooperative", count not stated | Page: 5% penetration or match rate per species. Letters state only "in compliance with Level 3" and APCER 0% (all three) | Page: BPCER or FNMR at most 10%, reviewed every six months. Letters: BPCER calculated, value only in the final report | Yes | iBeta letters page; Incode, Shufti Pro and Sumsub Level 3 letters |
| BixeLab Level 3 (3 Dec) | "Level C" instruments. BixeLab's guidance post (Feb 2026) only says Level 3 uses instruments that reflect more attacker effort, skill and resources; no level table, counts or thresholds | Aware letter (Nov 2025): 100 Level C attacks, 4 species, instruments made for 5 subjects; 75 genuine presentations from 15 subjects. Earlier examples: Oz Forensics 100 attacks, 4 species, 50 genuine from 10 subjects; Verichains 100 attacks, 4 species, 40 genuine from 8 subjects | Not public. The Aware letter gives error counts (0 of 100 attacks, 1 of 75 genuine) and no pass threshold | Reported as counts in the letter (Aware: 1 error in 75; Oz: 0%) | No register. Letters sit on BixeLab's and vendors' sites, news via Biometric Update | BixeLab guidance post; BixeLab Aware letter; Biometric Update reports |
| Ingenium Level 3 (3 Dec) | Level C species for the first time (3D-printed masks, deepfake sequences); Level 1 = Level A and B species, Level 2 = more Level B | 1,900 attack transactions and 250 genuine transactions; two devices chosen by the client, each subject and instrument presented five times. Total transactions per level on Ingenium's cost page: L1 1,100, L2 1,600, L3 1,900, L4 2,300, L5 2,500. Paravision: 1,900 attacks with 190 instruments | "Four demanding criteria": not public (not on Ingenium's PAD pages or in the Paravision post). APCER and BPCER thresholds not public | Part of the criteria; FaceTec's Ingenium Level 3 result says BPCER "met", no value | No register | Ingenium PAD testing pages; Ingenium on Paravision; FaceTec testing report |
| FIDO Face Verification (IdV Face), Levels 1 and 2 | FIDO's species per level, tested by FIDO-accredited labs (Ingenium, BixeLab, TÜV IT and others) | Per FIDO Biometrics Requirements v4.x | IAPAR limit per FIDO requirements; FRR and FAR limits too | FRR is published on the certificate (iProov 0.14%) | Yes: FIDO certified products list with FAR, FRR, IAPAR | FIDO list; FIDO Biometrics Requirements |
| DHS RIVR 2025 Track 3 (3 Dec) | Three attack classes, real people on several phones, active and passive groups | 6 active and 12 passive systems, anonymous aliases. Active metrics: BPCER, APCER, satisfaction, average transaction time; passive: BPCER, APCER, average run time | Goal and threshold numbers are not on the results page (colour legend only: met goal, met threshold, did not meet threshold). Printable PAD PDF not opened in this run (its storage link was refused). BPCER threshold 5% "usability threshold" per Biometric Update (Mar and Apr 2026), for active and passive; APCER, satisfaction and time values not public to us yet | Published for every alias as an upper bound (e.g. PAD-A4 BPCER < 6.4%, APCER < 1.7%, satisfaction > 90.8%, transaction time < 23.0 s; PAD-P1 BPCER < 1.7%, APCER < 13.3%, run time < 2.3 s) | Yes: mdtf.org results; an alias counts only when the vendor discloses it | mdtf.org results; Biometric Update; vendor releases |

## Injection attacks (IAD)

| Lab | Basis | What a published test covered | Levels | Public list | Source |
|---|---|---|---|---|---|
| BixeLab | CEN/TS 18099:2024 ("in close alignment"; NVLAP does not accredit IAD to it) | Aware (2026): 600 injection transactions, 10 instrument species, 4 methods (virtual camera, USB camera, function hooking, rooted device), 300 genuine transactions, BPCER 0% against CEN/TS 18099 Annex A. FaceTec (Oct 2025): 48 injection transactions (virtual sensor, rooted device, emulator, API injection), 50 genuine presentations with 1 error, user-level BPCER 0% | Not published. The FaceTec letter names no level and no threshold; "Level 5" is FaceTec's wording (3 Dec) | No | IDTechWire on Aware; FaceTec testing report; FaceTec BixeLab IAD letter |
| Ingenium (3 Dec) | CEN/TS 18099 | FaceTec (Nov 2025, Android SDK): 4 injection methods (emulators, function hooking, rooted phone with dynamic hooking, emulators with hooking), 15 instrument species, none successful; genuine count not reported | Ingenium IAD Level 2 = CEN/TS 18099 "High": at least 3 methods, at least 15 species, species of Ingenium levels 1 to 3, more than 40 attack types, at least 300 genuine transactions, BPCER at most 15%, no successful attack at or below the level. The file is named "Level 5" (FaceTec's own scale); the letter says Level 2. Other Ingenium IAD levels: not public | No | FaceTec's Ingenium letter |
| iBeta, CLR Labs, KPMG Switzerland (STS 0789) | CEN/TS 18099 | Offered; examples not opened yet | Not checked | No | Biometric Update, Aug and Sep 2026 |
| FIDO IdV Face | Injection requirement only in the 2026 draft (v5.0) | Current certificates show no injection result | n/a | FIDO list | FIDO Biometrics Requirements v5.0 draft |

## What this means for scoring

1. **Levels are not comparable across labs yet.** iBeta publishes its pass rules. BixeLab and Ingenium publish test sizes (letters, Ingenium's PAD pages) but no pass thresholds (checked 3 Dec 2026). Until we hold the protocol for each lab and level, Liveness 1.1 scores by the lab's level and the page names the lab.
2. **A passed iBeta test bounds BPCER, but does not publish it.** Passing means BPCER is at most 15% (Level 1 and 2) or 10% (Level 3). That is a ceiling, not a value. Under 1.1 "BPCER public" still needs a figure (BixeLab letter, FIDO certificate, RIVR, or the vendor quoting the lab's report).
3. **FIDO and RIVR are the only sources with numbers for every listed product.** That is why 1.1 counts them per metric.
4. **IAD is the least standard area.** "Level 5", "CEN High" and "close alignment" are each lab's own wording. 1.1 keeps the coarse steps (opened letter, High, both capture types) until labs publish comparable protocols.

## Effect on the dry run (3 Dec 2026)

No score changes; scripts and records untouched.

- **iBeta letters never publish BPCER.** The Incode, Shufti Pro and Sumsub Level 3 letters all say BPCER sits in the final report. So "BPCER public" for an iBeta-only vendor needs another source. Shufti Pro's `bpcer_public: true` rests on Shufti's own release (0% BPCER on both platforms), not on the letter. Under 1.1 a vendor quoting the lab's report still counts; if the owner wants the letter itself, Shufti Pro's genuine-users criterion drops by 1.
- **Incode PAD-A4.** BPCER < 6.4% against the 5% threshold: the record (`bpcer_met: false`) is right. The APCER bound (< 1.7%) fits "APCER threshold met"; the threshold value itself is still unknown.
- **Incode PAD-P1.** APCER < 13.3%. Incode's post says P1 met the BPCER threshold and the run-time goal and had the second-lowest APCER, but does not say P1 met the APCER threshold. The +0.5 on PAD still holds through PAD-A4; re-check the P1 APCER colour when the printable PDF opens.
- **Lab protocols differ in size.** An iBeta Level 3 letter covers 900 attacks with 3 species on two devices; a BixeLab Level 3 letter about 100 attacks with 4 species; Ingenium Level 3 1,900 attack transactions. None publishes a pass threshold in the letter except iBeta (on its page). This does not support ranking one lab's Level 3 above another's yet.

## To fill next

- Yoti iBeta Level 3 letter (Jan 2026): the PDF was not reachable in this run; Yoti's own paper gives no counts. Expect the same 3 species × 150 attacks per device as the other letters, but not confirmed.
- RIVR Track 3 goal and threshold values per metric: printable PAD PDF (`mdtf.org/Files/Open?key=RIVR-PAD-Printable-Results.pdf`) redirects to a storage link that was refused here. Only the 5% BPCER threshold is known, from press.
- Ingenium's four Level 3 criteria and its PAD thresholds: not public. Ingenium IAD levels other than Level 2: not public. Ask Ingenium.
- BixeLab level definitions and pass thresholds: not public; the Feb 2026 guidance post has none. Ask BixeLab, or read a full test report if a vendor publishes one.

## Sources

Added 3 Dec 2026 (accessed 3 Dec 2026):

- iBeta letter, Incode Deepsight, Level 3, Feb 2026: https://www.ibeta.com/wp-content/uploads/2026/02/260216-Incode-PAD-Level-3-Confirmation-Letter.pdf
- iBeta letter, Shufti Pro SDK, Level 3, Apr 2026: https://www.ibeta.com/wp-content/uploads/2026/05/260427-Shufti-Pro-PAD-Level-3-Confirmation-Letter.pdf
- iBeta letter, Sumsub Liveness (listed under Raritex Trade), Level 3, Sep 2026: https://www.ibeta.com/wp-content/uploads/2026/09/260917-Sumsub-PAD-Level-3-Confirmation-Letter.pdf
- iBeta letter, Yoti, Level 3, Jan 2026 (listed, not opened): https://www.ibeta.com/wp-content/uploads/2026/01/260123-Yoti-PAD-Level-3-Confirmation-Letter-1.pdf
- Yoti, MyFace liveness paper, Jan 2026: https://cdn.aws.yoti.com/wp-content/uploads/2026/01/Yoti-MyFace-Liveness-Paper-Jan-2026-public.pdf
- Shufti, iBeta Level 3 release (0% BPCER claim): https://shuftipro.com/press-release/shufti-wins-ibeta-level-3-certification-for-passive-liveness-detection/
- BixeLab, Interpreting Level 3 PAD evaluation: https://bixelab.com/iso-iec-30107-3-level-3-pad-evaluation-understanding-advanced-presentation-attack-detection/
- BixeLab letter of confirmation, Aware, Level 3, Nov 2025: https://bixelab.com/wp-content/uploads/2026/02/LoC_25_BXL053_L3.pdf
- FaceTec, third-party testing report (Nov 2025): https://www.facetec.com/FaceTec_3rd_Party_Testing_Report.pdf
- FaceTec, BixeLab IAD letter: https://facetec.com/FaceTec_Bixelab_Level_5_Pass_Letter.pdf
- Ingenium, PAD testing: https://ingeniumbiometrics.com/presentation-attack-detection-testing/
- Ingenium, PAD testing scope and costs: https://ingeniumbiometrics.com/pad-testing-scope-and-costs/
- Ingenium, Paravision reaches PAD Level 3: https://ingeniumbiometrics.com/paravision-biometric-liveness-detection-reaches-pad-level-3-in-ingenium-evaluation/
- Incode, RIVR Track 3 post (aliases PAD-P1, PAD-A4): https://www.incode.com/blog/incode-among-top-performers-in-dhs-st-rivr-track-3-presentation-attack-detection
- Biometric Update, RIVR liveness results (Mar 2026): https://www.biometricupdate.com/202603/rivr-results-show-biometric-liveness-detection-effectiveness-highly-variable
- Biometric Update, Aware in RIVR PAD track (Apr 2026, 5% BPCER threshold): https://www.biometricupdate.com/202604/aware-active-and-passive-liveness-tested-in-rivrs-biometric-pad-track

Earlier (accessed 1 Dec 2026):

- iBeta, ISO 30107-3 PAD confirmation letters: https://www.ibeta.com/iso-30107-3-presentation-attack-detection-confirmation-letters/
- iBeta letter, Didit Identity, Level 2, Nov 2026: https://www.ibeta.com/wp-content/uploads/2026/11/261109-Didit-Identity-PAD-Level-2-Confirmation-Letter-iOS.pdf
- Biometric Update, Oz Forensics passes Level 3 PAD by BixeLab: https://www.biometricupdate.com/202603/oz-forensics-passes-level-3-biometric-pad-evaluation-by-bixelab-with-no-errors
- Biometric Update, BixeLab testing activity (Verichains Level 3, Advance.AI IAD): https://www.biometricupdate.com/202606/bixelab-testing-activity-highlights-expansion-of-biometric-assurance
- Biometric Update, Paravision Level 3 PAD by Ingenium: https://www.biometricupdate.com/202508/paravision-biometric-liveness-detection-reaches-pad-level-3-in-ingenium-evaluation
- FIDO certified Face Verification products: https://fidoalliance.org/certification/identity-verification/face-verification/fido-certified-identity-verification-products/
- FIDO Biometrics Requirements v5.0 review draft (Sep 2026): https://fidoalliance.org/specs/biometric/requirements/Biometrics-Requirements-v5.0-rd02-20260901.pdf
- DHS RIVR results: https://mdtf.org/rivr/Results
- Identy.io RIVR release (5% active BPCER threshold), via Biometric Update: https://www.biometricupdate.com/202603/identy-biometric-pad-incode-and-microblink-document-validation-among-rivr-winners
- IDTechWire, Aware BixeLab CEN/TS 18099 evaluation: https://idtechwire.com/awares-intelligent-liveness-records-zero-injection-attack-bypasses-in-bixelab-cen-ts-18099-evaluation/
- FaceTec, Ingenium IAD evaluation statement: https://facetec.com/FaceTec_Ingenium_Level_5_Pass_Letter.pdf
- Biometric Update, accredited IAD lab options (iBeta, BixeLab, CLR Labs, Ingenium, KPMG STS 0789): https://www.biometricupdate.com/202609/accredited-testing-lab-options-grow-as-iad-providers-seek-edge-in-burgeoning-market
