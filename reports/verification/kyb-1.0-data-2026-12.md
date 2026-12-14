# KYB 1.0 data pass, 11 to 14 Dec 2026

Scope: every provider the KYB 1.0 scorer can rank (records with `kyb_registry`), 28 records. Rules: docs/scoring-kyb.md sections 5 and 9. Every new key is recorded for every provider; "not_disclosed" means not found on the vendor's KYB pages and docs on the check date.

## Method

- Vendor KYB pages, developer docs and coverage pages, read with WebFetch or in the owner's Chrome (Persona, Zyphe, Didit, Strise, KYC Hub, Complead, iDenfy, Signicat and Shufti Pro pages only rendered there).
- Shufti Pro: the 27 EU country pages under shuftipro.com/supported-countries/ were read one by one on 13 Dec 2026; each names the national register used for KYB.
- iDenfy: the coverage table at documentation.idenfy.com/kyb/coverage (US Secretary of State in all 50 states, UK government registry, all 27 EU member states).
- A market counts as `via: direct` only when the vendor's own page names the registry.

## Not found or not checkable

- Markets with a named source: not found for GBG, Ondato, Trulioo, KYC Hub, Veriff, LexisNexis, Incode (coverage page returned 404 on 13 Dec 2026).
- Complead pages did not render; all new keys are not_disclosed.

## Owner decisions on eligibility, 13 Dec 2026

Veriff and Vespia out (Veriff KYB still in early access); KYC Hub out (registry checks only as an Enterprise add-on); Enigma out (officers from state filings, not beneficial owners). KYCAID: owners declared by the applicant, then verified by KYC; rule 3 question under the owner's review.

## Dry run (not written to records)

```
rank,slug,kyb_score,unrounded,data,registry,ownership,screening,monitoring,integration,pricing,security
1,shufti-pro,3.9,3.913,data pass,5,4.5,2.25,4,4,2,2
2,sumsub,3.8,3.813,data pass,5,4,2.75,3,4.5,2,3
3,didit,3.8,3.750,data pass,4.5,4,3,2.5,4,4,4
4,idenfy,3.7,3.737,data pass,5,3,3.75,3.5,4,2,3
5,persona,3.6,3.575,data pass,3.5,3.5,3.5,4.5,4,2,2.5
6,zyphe,3.3,3.250,data pass,4.5,2.5,2.5,4,3,3,1.5
7,middesk,2.7,2.713,data pass,2.5,2.5,3.25,4,2,2,1.5
8,signicat,2.7,2.675,data pass,2.5,2.5,3.25,2.75,2.5,2,3.5
9,smartsearch,2.7,2.663,data pass,2,2.5,2.75,4.5,3,2,1
10,signzy,2.6,2.575,data pass,1.5,3,3,3.5,3,2,1.5
11,gbg,2.5,2.525,data pass,1,3.5,2.5,4.5,1.5,2,2
```

Full output: reports/rescore-kyb-1.0.csv; reasons per criterion: `node scripts/rescore-kyb.mjs --why`.
