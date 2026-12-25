---
title: "How to Verify a Liveness Certificate (iBeta, ISO 30107-3)"
seoTitle: "How to Verify an iBeta Liveness Certificate | BeVerified"
seoDescription: "A vendor says its liveness is iBeta certified. How to find the lab letter, what to check in it, what Levels 1, 2 and 3 mean, and what the letter does not prove."
lede: "A liveness certificate is usually a short letter from a test lab. Find it on the lab's own site, then check five things: the company, the product version, the devices, the level and the date."
section: guide
cover_label: "Liveness certificates"
cover_motif: seal
article_style: accent
published: 2026-12-25
updated: 2026-12-25
author: andrii-klymenko
takeaways:
  - "iBeta publishes confirmation letters, and says a result does not translate to a certification of the vendor's product."
  - "Look the letter up on the lab's own list. Search by product name too, because the company on the letter can differ from the brand you know."
  - "A letter covers one version on named devices. Ask what has changed since and whether the version you will use was tested."
  - "Levels 1, 2 and 3 are the lab's own steps. ISO/IEC 30107-3 does not define any levels."
  - "A spoof test does not cover video fed in through a virtual camera. That needs a separate injection test."
topics: [Liveness Detection, iBeta, ISO 30107-3, Vendor Due Diligence]
provider_slugs: [sumsub, mitek, lexisnexis, ondato, hyperverge]
ranking_keys: [liveness-detection, identity-verification]
about_terms: [liveness-detection, iso-iec-30107-3, injection-attack-detection]
mention_orgs:
  - name: "iBeta Quality Assurance"
    url: "https://www.ibeta.com/"
  - name: "BixeLab"
    url: "https://bixelab.com/"
  - name: "FIDO Alliance"
    url: "https://fidoalliance.org/"
  - name: "National Institute of Standards and Technology"
    url: "https://www.nist.gov/"
faq:
  - q: "How do I check if a company is iBeta certified?"
    a: "Open the list of confirmation letters on ibeta.com and search for the company and for the product name. If nothing comes up, ask the vendor for the PDF. iBeta posts letters only with the vendor's written consent, so a missing entry is a question to ask, not proof of a false claim."
  - q: "Is iBeta Level 2 a certification?"
    a: "Not in iBeta's own words. The lab stopped using the term in 2019 after an accreditation audit and now reports conformance. A Level 2 letter says that a named product version passed the lab's second level of spoof tests under ISO/IEC 30107-3."
  - q: "Does an iBeta letter expire?"
    a: "The letters we opened show no expiry date. A letter describes one version at one moment, so its value drops as the product changes. FIDO certificates are different: each one shows an expiration date."
  - q: "Does iBeta Level 3 cover deepfakes?"
    a: "Only when the fake is shown to the camera, for example on a mask or a screen. Video sent past the camera by software is an injection attack, which ISO/IEC 30107-3 leaves out. Ask for a separate injection attack test."
sources:
  - title: "ISO 30107-3 Presentation Attack Detection Test Methodology and Confirmation Letters"
    publisher: "iBeta Quality Assurance"
    url: "https://www.ibeta.com/iso-30107-3-presentation-attack-detection-confirmation-letters/"
    accessed: 2026-12
  - title: "PAD Level 3 confirmation letter, Sumsub Liveness, 17 September 2026"
    publisher: "iBeta Quality Assurance"
    url: "https://www.ibeta.com/wp-content/uploads/2026/09/260917-Sumsub-PAD-Level-3-Confirmation-Letter.pdf"
    accessed: 2026-12
  - title: "Letters of Confirmation"
    publisher: "BixeLab"
    url: "https://bixelab.com/confirmation-letter/"
    accessed: 2026-12
  - title: "FIDO Certified IDV Face Verification Products"
    publisher: "FIDO Alliance"
    url: "https://fidoalliance.org/certification/identity-verification/face-verification/fido-certified-identity-verification-products/"
    accessed: 2026-12
  - title: "NIST SP 800-63A-4, Digital Identity Guidelines: Identity Proofing and Enrollment"
    publisher: "National Institute of Standards and Technology"
    url: "https://pages.nist.gov/800-63-4/sp800-63a.html"
    accessed: 2026-12
---
{%- set lp = livenessProofView -%}
"iBeta Level 2 certified" is a common claim on identity verification sites, and an easy one to check. Of the {{ lp.claims }} providers we have reviewed that claim a liveness test under ISO/IEC 30107-3, we could confirm {{ lp.confirmed }} with the lab's own record. For the other {{ lp.stated }} we have only the vendor's word, or a letter that belongs to another company.

## Find the letter first

Start on the lab's site, not the vendor's. A badge or a press release can leave out the version, the date and the devices.

| Lab or scheme | Where to look | What you will find |
|---|---|---|
| iBeta | [Table of confirmation letters](https://www.ibeta.com/iso-30107-3-presentation-attack-detection-confirmation-letters/) | Date, vendor, level, product, version and a PDF |
| BixeLab | [Letters of Confirmation](https://bixelab.com/confirmation-letter/) | 107 evaluations on 25 December 2026, 12 of them injection tests |
| FIDO Alliance | [Certified face verification products](https://fidoalliance.org/certification/identity-verification/face-verification/fido-certified-identity-verification-products/) | Software version, error rates and an expiration date |

Search by product as well as by company, since the two names do not always match. If there are several letters, open the newest one for the product you plan to buy.

Nothing found? iBeta and BixeLab publish letters only when the vendor agrees, so ask the vendor for the full PDF. If you have doubts about a file, write to the lab. iBeta says its messages come only from ibeta.com.

## Read the letter line by line

This is the main part of a Level 3 letter from September 2026.

<figure class="art-fig art-fig--img"><a href="/assets/img/guides/liveness/ibeta-letter-level-3.webp"><img src="/assets/img/guides/liveness/ibeta-letter-level-3.webp" srcset="/assets/img/guides/liveness/ibeta-letter-level-3-720.webp 720w, /assets/img/guides/liveness/ibeta-letter-level-3.webp 1320w" sizes="(max-width: 760px) calc(100vw - 40px), 720px" width="1320" height="1280" loading="lazy" decoding="async" alt="Excerpt from an iBeta confirmation letter dated 17 September 2026 for the Sumsub Liveness application: accreditation, tested version and phones, test dates, Level 3, 900 attacks and an attack error rate of 0%"></a><figcaption>Part of iBeta's <a href="https://www.ibeta.com/wp-content/uploads/2026/09/260917-Sumsub-PAD-Level-3-Confirmation-Letter.pdf" rel="nofollow noopener" target="_blank">Level 3 letter for Sumsub Liveness</a>. Captured by BeVerified, December 2026. Tap to enlarge.</figcaption></figure>

| Line in the letter | In this one | Your question |
|---|---|---|
| Product and version | Sumsub Liveness, backend 2026.08.13 | Is this the version we will run? |
| Devices | Galaxy S24 Ultra with Android 16, iPhone 13 with iOS 16.6, both in the browser | Do we use the browser, the app SDK or both? |
| Test dates | 20 August to 17 September 2026 | What has changed in the product since? |
| Level | Level 3 | Which level does our risk call for? |
| Attacks | 900, with 0% accepted | How many kinds of fake were used? Here, three |
| Genuine users | Calculated, but only in the final report | Can we see the figure? |

The last line is easy to miss. A tool that rejects everyone would stop every attack, so the share of real people it turns away matters just as much. iBeta caps that share at 15% for Levels 1 and 2 and 10% for Level 3, and keeps the actual figure for the report the vendor holds.

## Whose name is on the letter

The name can differ from the brand. That can be harmless, or it can mean the test says little about what you are buying.

- **Same product, legal name.** iBeta lists Sumsub's letters under Raritex Trade. Searching for the product name finds them.
- **A company bought later.** The letters behind [Mitek](/providers/mitek/)'s face liveness name ID R&D, which Mitek bought in 2021. The one behind [LexisNexis Risk Solutions](/providers/lexisnexis/) names OCR Labs, renamed IDVerse and bought in 2025. Both Level 2 letters date from 2020, so ask for a newer test.
- **A supplier's letter.** [Ondato](/providers/ondato/) says its facial technology comes from a third party, and iBeta's table has no entry under its own name. Ask which engine and version you will get, and who retests it after an update.

## What Levels 1, 2 and 3 mean

[ISO/IEC 30107-3](/glossary/iso-iec-30107-3/) tells labs how to test and report. It sets no levels and no pass mark. The steps below are iBeta's own.

| iBeta level | Fakes used | Time to prepare and attack | Attacks allowed through |
|---|---|---|---|
| Level 1 | Things found in a home or office, up to $30 | 8 hours per person or type of fake | 0% |
| Level 2 | 3D prints, resin or latex masks, up to $300 | 2 to 4 days per person or type of fake | 1% |
| Level 3 | Hyper-realistic masks with special settings and accessories | 7 days per type of fake, 4 days per person | 5% |

A higher level means harder fakes, not a lower error rate. Other labs use their own scales, so "Level 3" from two labs is not the same test. Always name the lab together with the level.

## What the letter does not prove

**Injection attacks.** The test covers fakes held in front of a camera. It does not cover video sent straight into the software through a virtual camera or an emulator. NIST's [identity proofing guidelines](https://pages.nist.gov/800-63-4/sp800-63a.html) treat this as a separate risk (section 3.14) and say spoof detection alone is not enough against it. Look for a test under CEN/TS 18099, such as the BixeLab letter [HyperVerge](/providers/hyperverge/) received in October 2026, and read more in our entry on [injection attack detection](/glossary/injection-attack-detection/).

**Today's product.** The same NIST guidelines ask for periodic independent testing. If a letter is several years old, ask for the vendor's retest policy.

**The rest of the check.** A spoof test says nothing about matching the face to the ID or catching a forged document.

## Six questions for the vendor

1. Which lab tested you, at what level, and where can we read the letter?
2. Does it name your company and the exact product we will use?
3. Which version was tested, and which version runs today?
4. Was the test done in the browser, in the app or both?
5. What share of genuine users did the test reject?
6. Do you have a separate injection attack test, and against which methods?

To skip the search, open our [KYC Certification Tracker](/kyc-certification-tracker/). It shows which providers have a result we confirmed with the lab and which ones only state it. The [liveness detection ranking](/providers/liveness-detection/) scores the tests themselves, and our guide on [how to choose a KYC provider](/guide/how-to-choose-a-kyc-provider/) covers the rest of the contract.
