# AML Fines Tracker, batch 7: FINRA

Checked 9 Dec 2026 in the owner's Chrome. Owner scope (8 Dec 2026): every FINRA firm action with an AML finding, no amount threshold; individuals only when sanctioned for AML control failures.

## Method

- List: FINRA Disciplinary Actions Online, full-text search "3310" and "anti-money laundering", 1 Jan 2025 to 8 Dec 2026: 44 documents (see batch 6 log).
- Reading: WebFetch is blocked by robots.txt, so each PDF was fetched inside a finra.org tab and its text layer decoded in the page (FlateDecode content streams, plain-text fonts). 36 documents gave usable text. The other 8 (Redbridge, Woodside, Flesche, EFG, Brentwood, Pictet, Centeno, Webull) were read in the Chrome PDF viewer. Robinhood, UBS (earlier AWC), BTG (consent clause) and Network 1 (sanctions) were also checked in the viewer.
- Pins: AWCs follow one structure, so findings cite "§ I.A, Overview" and fines cite "§ I.B" (sanctions). Page numbers are added only where the page was seen in the viewer.
- Dates: the date on FINRA's list (`date_basis: published`).
- Text: FINRA is not a federal agency, so every finding is paraphrased; no excerpts.
- Where the fine covers non-AML findings too, the entry says so in a finding. FINRA AWCs do not split the fine by violation.

## Added (43 entries, 41 documents)

Banyan; Young America; Network 1 (firm) and Michael Molinaro (AMLCO, suspension, no money sanction: inability to pay); Robinhood ($26m joint fine, restitution not counted); Redbridge; Sanctuary; Tigress; Liberty Partners; Sonenshine; SpeedRoute ($300,000, of which $75,000 to FINRA); US Tiger and TradeUP (one case, two entries); BTG Pactual US; Diane Daly (Canaccord CCO and AMLCO); Velox; Isaak Bond; U.S. Bancorp Investments; Woodside; EFG Capital; Mundial; Osaic Institutions; Cetera (three firms, joint fine); Herold & Lantern; Canaccord Genuity (same case as FinCEN 2026-01); Ultima Global Markets; Stash Capital; MCAP; Brentwood; Blue Ocean ATS; Moody Capital; Pictet Overseas; TradingBlock; Prime Number; Outset; Beta Capital (Creand); RBC Capital Markets; UBS Financial Services (same case as FinCEN 2026-02); Moors & Cabot; Revere; Webull; Citigroup Global Markets; Simetria.

FINRA total in the tracker: $81,795,000 over 43 entries.

## Left out

- Paul Eric Flesche, NAC decision 24 Sep 2025: on remand, the NAC dismissed the findings and reversed the sanctions; the hearing panel had already found him not liable for the AML claims.
- Jose L. Centeno, SEC decision 30 Sep 2026: the violation is Rule 2010 (marking exception reports as reviewed), not an AML rule.
- Sutter Securities and Boustead Securities, complaint 16 Jan 2026: allegations only, no final action (docs/aml-fines.md section 2 excludes complaints).

## Data changes outside FINRA

- `fincen-2026-02` (UBS): the combined credit "CFTC, SEC and FINRA, $48m" is split into three credits ($8m, $20m, $20m) using the amounts the same order lists on p. 36, so the case total does not count FINRA's $20m twice now that the FINRA AWC is in the same case. Case total stays $125m.

## Open points for the owner

- Repeat flags: EFG (new conduct starts in May 2018, the month of the earlier $800,000 AWC) and UBS (earlier $4.5m AWC, Dec 2018) are `repeat: false` with a note, because the FINRA AWCs list the earlier action but do not themselves say the conduct continued. FinCEN's UBS order does say so, and its row stays `repeat: true`.
- Herold & Lantern and Outset: the conduct period sits in a part of the text layer that did not decode, so no period is shown.
- The document workflow cannot fetch finra.org (robots and Cloudflare), so the FINRA entries have no archive copy or hash, the same as FDIC.
