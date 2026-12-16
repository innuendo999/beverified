# KYB data pass 4, 16 Dec 2026

Scope: all 25 providers with a KYB score. Reason: AiPrise sent links on 16 Dec that closed gaps from the 11 to 14 Dec passes, so the other providers got the same check. Pages read in Chrome. Data: `scripts/kyb-data/batch-4.json`; sources are in each record. Rubric and weights unchanged.

| New | Provider | Before | Score before | Score now |
|---|---|---|---|---|
| 1 | shufti-pro | 2 | 3.9 | 4.2 |
| 2 | sumsub | 1 | 4 | 4.1 |
| 3 | aiprise | 14 | 2.5 | 4.1 |
| 4 | zyphe | 5 | 3.6 | 4 |
| 5 | idenfy | 3 | 3.9 | 4 |
| 6 | persona | 6 | 3.6 | 4 |
| 7 | didit | 4 | 3.8 | 3.9 |
| 8 | signzy | 11 | 2.8 | 3.3 |
| 9 | smartsearch | 8 | 2.9 | 3.2 |
| 10 | middesk | 7 | 3 | 3 |
| 11 | complead | 19 | 2.2 | 3 |
| 12 | trulioo | 9 | 2.9 | 3 |
| 13 | complycube | 10 | 2.9 | 2.9 |
| 14 | strise | 18 | 2.2 | 2.8 |
| 15 | signicat | 12 | 2.7 | 2.8 |
| 16 | ondato | 15 | 2.4 | 2.7 |
| 17 | gbg | 13 | 2.6 | 2.7 |
| 18 | advance-ai | 21 | 2 | 2.5 |
| 19 | socure | 16 | 2.4 | 2.4 |
| 20 | fullcircl | 17 | 2.2 | 2.2 |
| 21 | incode | 23 | 1.8 | 2.2 |
| 22 | membercheck | 20 | 2.1 | 2.1 |
| 23 | au10tix | 22 | 1.9 | 2 |
| 24 | namescan | 24 | 1.7 | 1.9 |
| 25 | horuscheck | 25 | 1.5 | 1.5 |

21 rose, 0 fell, 4 unchanged (unrounded). "Before" is the KYB score on main with the 14 Dec data (AiPrise 2.5).

## How unclear evidence was read

- Sold separately = `add_on` (half). Beta = no points (Strise webhooks).
- Audit trail needs a stated export, else `partial`: Trulioo, GBG, Ondato, Advance.AI, Middesk stay without the point.
- Risk score must cover the business: Shufti Pro describes a score per user only.
- Industry codes passed through from the registry = `partial`. iDenfy had `yes` and Shufti Pro and AiPrise did not for the same thing; now all read the same way. This puts Zyphe above iDenfy.
- Trulioo flags sanctioned owners through structures but does not describe adding up stakes: `partial`. Complead describes it, with the OFAC 50% rule: `yes`, vendor-stated.
- Signzy names every Secretary of State it reads, like Middesk; its record said `yes` without the market list, so the US point was missing. Added; Signzy is #8.
- Middesk and Complead tie at 3.025 with the same ownership score; Middesk keeps #10 by the old-order rule in docs/scoring-kyb.md.

## Other

- Didit: "staging rates" is gone from its pricing page and KYB docs on 16 Dec 2026; price text and con updated. Registry monitoring is still "coming soon".
- Dead source links: FullCircl solutions/kyb-software (redirects to Not Found on the nCino site), Incode docs/kyb-coverage (404). Not replaced yet.
- `last_verified` on the reviews was not changed: only KYB keys were checked.
- Shared keys (audit trail, risk score) also move the Crypto, eKYC and iGaming scorers slightly; those pages were not rescored here.
