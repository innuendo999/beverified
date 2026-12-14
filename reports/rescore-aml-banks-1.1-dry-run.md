# AML for Banks 1.1 dry run (calibration), 2026-12-14

Not published. Records unchanged. Rule: the Travel Rule 1.0 calibration (top = best eligible result per criterion, never below 3 points, never above the criterion maximum; score = 1 + 4 x min(points, top) / top). Incident lookup fixed in the same run.

## Criterion tops

| Criterion | Max points | Best result | Top used |
|---|---|---|---|
| Detection | 4 | 3.5 | 3.5 |
| Alert quality and analyst workload | 3.5 | 3 | 3 |
| Tuning without depending on the vendor | 3 | 3 | 3 |
| Validation and audit for examiners | 3 | 2.5 | 3 |
| Implementation and data integration | 3.5 | 2.25 | 3 |
| Sanctions screening of customers and payments | 4 | 3.5 | 3.5 |
| Vendor risk and cost transparency | 2.5 | 1.5 | 2.5 |

## Before and after

| Provider | Live 1.0 | 1.0 recomputed | Rank | 1.1 calibrated | Grade | Rank |
|---|---|---|---|---|---|---|
| ComplyAdvantage | 3.3 | 3.3 | 1 | 3.8 (3.842) | Very Good | 1 |
| Unit21 | 2.9 | 2.9 | 2 | 3.4 (3.419) | Good | 2 |
| Abrigo | new | 2.8 | 3 | 3.3 (3.336) | Good | 3 |
| Napier | 2.7 | 2.7 | 4 | 3.2 (3.223) | Good | 4 |
| Hawk AI | 2.7 | 2.7 | 6 | 3.2 (3.182) | Good | 5 |
| NICE Actimize | 2.7 | 2.7 | 5 | 3.1 (3.113) | Good | 6 |
| Nasdaq Verafin | new | 2.6 | 7 | 3.0 (2.972) | Good | 7 |
| Feedzai | 2.5 | 2.5 | 8 | 2.8 (2.834) | Fair | 8 |
| Quantexa | 1.9 | 1.9 | 9 | 2.1 (2.075) | Fair | 9 |

## Sub-scores under 1.1

| Provider | Detection | Alert quality and analyst workload | Tuning without depending on the vendor | Validation and audit for examiners | Implementation and data integration | Sanctions screening of customers and payments | Vendor risk and cost transparency |
|---|---|---|---|---|---|---|---|
| ComplyAdvantage | 4.43 (3 pts) | 4.33 (2.5 pts) | 3 (1.5 pts) | 3 (1.5 pts) | 4 (2.25 pts) | 5 (3.5 pts) | 1.8 (0.5 pts) |
| Unit21 | 3.57 (2.25 pts) | 3.67 (2 pts) | 5 (3 pts) | 2.33 (1 pts) | 3.67 (2 pts) | 2.71 (1.5 pts) | 1 (0 pts) |
| Abrigo | 3.86 (2.5 pts) | 5 (3 pts) | 4 (2.25 pts) | 3.67 (2 pts) | 1 (0 pts) | 2.14 (1 pts) | 1 (0 pts) |
| Napier | 2.14 (1 pts) | 4.33 (2.5 pts) | 5 (3 pts) | 4.33 (2.5 pts) | 1 (0 pts) | 3.29 (2 pts) | 1 (0 pts) |
| Hawk AI | 2.71 (1.5 pts) | 3.67 (2 pts) | 5 (3 pts) | 3 (1.5 pts) | 1 (0 pts) | 3.86 (2.5 pts) | 3.4 (1.5 pts) |
| NICE Actimize | 5 (3.5 pts) | 3.67 (2 pts) | 4 (2.25 pts) | 1.67 (0.5 pts) | 1 (0 pts) | 3.29 (2 pts) | 1 (0 pts) |
| Nasdaq Verafin | 4.71 (3.25 pts) | 4.33 (2.5 pts) | 2 (0.75 pts) | 2.33 (1 pts) | 1.67 (0.5 pts) | 2.14 (1 pts) | 1 (0 pts) |
| Feedzai | 3.86 (2.5 pts) | 3.67 (2 pts) | 3 (1.5 pts) | 2.33 (1 pts) | 1 (0 pts) | 3.29 (2 pts) | 1 (0 pts) |
| Quantexa | 2.71 (1.5 pts) | 3.67 (2 pts) | 1 (0 pts) | 1 (0 pts) | 2.33 (1 pts) | 1 (0 pts) | 1 (0 pts) |

## Evidence gaps (for evidence-request letters)

Public evidence that would earn points under the same rules. Same questions to every provider.

- **ComplyAdvantage**: named monitoring scenarios or typologies; the payment channels monitored, by name; entity resolution or links across accounts; the filing channel (FinCEN BSA E-Filing, goAML); a second reviewer or approval step; rule changes by the client without the vendor; simulation, back-testing or shadow mode on client data; model documentation or a validation pack; a log of rule and model changes with approvers; a published data model or ingestion spec; batch and streaming ingestion; an ISO/IEC 27001 certificate or SOC 2 report we can open (NDA route allowed).
- **Unit21**: named monitoring scenarios or typologies; a stated monitoring latency; the payment channels monitored, by name; customer segmentation or peer groups; which rules or risk factors an alert shows; a second reviewer or approval step; model documentation or a validation pack; a log of rule and model changes with approvers; the sanctions lists screened, by name (OFAC, EU, UK, UN); the time to load a list change, in hours; an ISO/IEC 27001 certificate or SOC 2 report we can open (NDA route allowed).
- **Abrigo**: a stated monitoring latency; the payment channels monitored, by name; entity resolution or links across accounts; customer segmentation or peer groups; a second reviewer or approval step; rule changes by the client without the vendor; model documentation or a validation pack; a log of rule and model changes with approvers; a published data model or ingestion spec; batch and streaming ingestion; the sanctions lists screened, by name (OFAC, EU, UK, UN); the time to load a list change, in hours; an ISO/IEC 27001 certificate or SOC 2 report we can open (NDA route allowed).
- **Napier**: named monitoring scenarios or typologies; a stated monitoring latency; the payment channels monitored, by name; entity resolution or links across accounts; customer segmentation or peer groups; the filing channel (FinCEN BSA E-Filing, goAML); a second reviewer or approval step; model documentation or a validation pack; a log of rule and model changes with approvers; a published data model or ingestion spec; batch and streaming ingestion; the sanctions lists screened, by name (OFAC, EU, UK, UN); the time to load a list change, in hours; an ISO/IEC 27001 certificate or SOC 2 report we can open (NDA route allowed).
- **Hawk AI**: a stated monitoring latency; the payment channels monitored, by name; entity resolution or links across accounts; customer segmentation or peer groups; alert prioritisation or alert risk scores; which rules or risk factors an alert shows; model documentation or a validation pack; a log of rule and model changes with approvers; a published data model or ingestion spec; batch and streaming ingestion; the time to load a list change, in hours.
- **NICE Actimize**: named monitoring scenarios or typologies; a stated monitoring latency; which rules or risk factors an alert shows; the filing channel (FinCEN BSA E-Filing, goAML); a second reviewer or approval step; rule changes by the client without the vendor; model documentation or a validation pack; a log of rule and model changes with approvers; a published data model or ingestion spec; batch and streaming ingestion; the sanctions lists screened, by name (OFAC, EU, UK, UN); the time to load a list change, in hours; an ISO/IEC 27001 certificate or SOC 2 report we can open (NDA route allowed).
- **Nasdaq Verafin**: a stated monitoring latency; the payment channels monitored, by name; customer segmentation or peer groups; which rules or risk factors an alert shows; a second reviewer or approval step; rule changes by the client without the vendor; simulation, back-testing or shadow mode on client data; model documentation or a validation pack; a log of rule and model changes with approvers; a published data model or ingestion spec; batch and streaming ingestion; the sanctions lists screened, by name (OFAC, EU, UK, UN); the time to load a list change, in hours; an ISO/IEC 27001 certificate or SOC 2 report we can open (NDA route allowed).
- **Feedzai**: a stated monitoring latency; the payment channels monitored, by name; customer segmentation or peer groups; which rules or risk factors an alert shows; the filing channel (FinCEN BSA E-Filing, goAML); a second reviewer or approval step; simulation, back-testing or shadow mode on client data; model documentation or a validation pack; a log of rule and model changes with approvers; a published data model or ingestion spec; batch and streaming ingestion; the sanctions lists screened, by name (OFAC, EU, UK, UN); the time to load a list change, in hours; an ISO/IEC 27001 certificate or SOC 2 report we can open (NDA route allowed).
- **Quantexa**: named monitoring scenarios or typologies; a stated monitoring latency; the payment channels monitored, by name; customer segmentation or peer groups; which rules or risk factors an alert shows; a second reviewer or approval step; rule changes by the client without the vendor; simulation, back-testing or shadow mode on client data; model documentation or a validation pack; a log of rule and model changes with approvers; a published data model or ingestion spec; batch and streaming ingestion; the sanctions lists screened, by name (OFAC, EU, UK, UN); the time to load a list change, in hours; an ISO/IEC 27001 certificate or SOC 2 report we can open (NDA route allowed).
