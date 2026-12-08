# Singapore: Singpass / Myinfo evidence check, 8 Dec 2026

Question from the owner: which of our reviewed providers have a proven Singpass / Myinfo integration and clients supervised by MAS? Build a Singapore ranking only if at least 4 qualify.

Method: all 70 provider records on `main` (0e3b2f8) searched for Singpass / Myinfo (none mention it). Web search and WebFetch of vendor docs, vendor news, the Singpass developer docs and GovTech pages, 8 Dec 2026. Singpass publishes no list of approved aggregators (developer docs `llms.txt` and the Myinfo key principles page checked), so approval can only come from the vendor's own statement.

## Result: 1 proven, 1 partly proven, 1 claim only. No ranking.

| Provider | Singpass / Myinfo evidence | Status | MAS-supervised client named for it |
|---|---|---|---|
| Sumsub | Press release 21 Nov 2025: aggregator for Singpass inside Non-Doc verification; client requests approved by Singpass case by case; client needs a Singapore UEN. API docs list a Singapore check `sgp_gov_singpass` (docs.sumsub.com/reference/singapore). | Proven (docs + release) | None named |
| Persona | Blog 6 Jul 2026 (updated 13 Jul): Persona registered a Singapore entity and "secured GovTech approval to operate as an aggregator"; "accepting early access requests". | Partly: vendor-stated approval, early access | None named |
| Shufti Pro | Singapore KYC guide (marketing page) has one capability row: "Singpass / MyInfo integration supporting MyInfo-based CDD workflows". No docs, no release, no approval statement. | Claim only | None named |
| Didit | Blog 26 Mar 2026 said it connects to MyInfo APIs. Its newer guide (6 Oct 2026, updated 2 Dec 2026) says Singpass is not on its published list and is not advertised as available. Newer page wins. | Out | n/a |
| Jumio, Onfido (Entrust), Trulioo, AU10TIX, ADVANCE.AI, GBG, Veriff, Incode, Signicat, AiPrise, iDenfy, Zyphe, Ondato, ComplyCube, others | Nothing found. Onfido's DBS case study is about Card+ and is not tied to Singpass; Singpass docs say Entrust-issued certificates are not accepted for Myinfo v3 (not relevant to Onfido). Trulioo only explains Myinfo in a blog. | Not found | n/a |

Second condition (MAS-supervised clients): no Singpass source above names a client. Not checked further because the first condition already fails (at most 2 to 3 of 4). The MAS Financial Institutions Directory was not opened (MAS pages are unreadable by our tools, see working notes).

## Next time

- Re-check in Q1 2027: Persona general availability, Shufti docs, Didit status, any Jumio or Veriff announcement.
- Count a provider only with: (1) Singpass or Myinfo in its own docs or a dated release that says it is live, and (2) one named client found in the MAS Financial Institutions Directory (owner's Chrome).
- Local Singapore vendors we do not review yet may carry the category; check before building.
