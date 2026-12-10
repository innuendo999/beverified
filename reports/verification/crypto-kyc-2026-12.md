# Crypto KYC 1.0 evidence log (owner's Chrome, 10 Dec 2026)

## sumsub
- rule3: https://sumsub.com/crypto/ (crypto KYC page; Travel Rule, KYT, CARF)
- wallet_screening: yes, data_source Chainalysis, Elliptic, Crystal, TRM Labs, Merkle Science, Nominis, CipherOwl (BYOK for some) https://docs.sumsub.com/docs/crypto-monitoring
- kyt: yes (transaction screening with tx hash), same providers, same page
- travel_rule: own (same page: fully integrated with Sumsub Travel Rule)
- wallet_risk_profile: applicant's own wallet screened via Payment Method Check Advanced (same page)
- wallet_ownership: yes, methods signed_message, test_transfer, other (screenshot), manual mark https://docs.sumsub.com/docs/unhosted-wallet-verification (opened)
- geo_ip: yes, Advanced IP check (geolocation, VPN/proxy/TOR) https://docs.sumsub.com/docs/advanced-ip-check ; changelog Nov 2025
- vpn_detection: yes, same; cross-check variables vpn/tor/proxy https://docs.sumsub.com/docs/cross-check-rules-variables
- location_mismatch: yes, idDocCountryVsIpCountryMismatch, address vs IP country https://docs.sumsub.com/docs/conditional-node-variables
- face_search: yes, duplicate detection across user base incl. facial features https://docs.sumsub.com/docs/face-match ; https://docs.sumsub.com/docs/user-verification-check-results
- doc_reuse: yes, duplicates by same ID documents (same page)
- source_of_funds: yes, questionnaire with SoF documents https://docs.sumsub.com/docs/reusable-kyc-share
- trust_page: yes, Sumsub Trust Center linked in site footer (Google, sumsub.com pages)
- retention_controls: not found (privacy notices only)

## kycaid
- rule3: https://kycaid.com/crypto-compliance/ and https://kycaid.com/crypto-kyc (opened)
- wallet_screening: yes, data_source not_named ("blockchain analytics data"; "proprietary software" for risk scoring) https://docs.kycaid.com/risks-check/crypto (opened)
- kyt: yes (transaction-verification endpoint), not_named, same page
- travel_rule: not found on crypto pages (blog articles only)
- wallet_ownership: not found
- vpn_detection: yes, "VPN, proxy and Tor blocking" https://kycaid.com/blog/product-updates-summer-2026/ (opened)
- retention_controls: yes, "Data deletion after completion and callback" (same page)
- face_search: yes, "Face Duplicate Matching" https://kycaid.com/duplicates/ (opened); device duplicate blocking (same)
- geo_ip: yes, IP address check https://docs.kycaid.com/risks-check/ip-address (Google snippet)
- location_mismatch: yes, "Block country mismatch" IP vs document country, KYCAID Hub rules (Google snippet; page now 404)
- source_of_funds: yes https://kycaid.com/source-of-funds-check (Google snippet)
- doc_reuse: not found

## blockpass
- rule3: https://www.blockpass.org/crypto-kyc (Google; "Web3's Compliance Suite")
- wallet_screening: yes (Crypto AML, multi-chain risk score), data_source not_named https://www.blockpass.org/crypto-aml (opened)
- kyt: not found (record: no automated crypto KYT engine)
- wallet_ownership: yes, signed_message https://www.blockpass.org/unhostedwalletkyc/ (opened: "verifies the signature of the crypto address")
- travel_rule: own (Envoy/TRISA; existing travel-rule record)
- geo_ip: yes, geoblocking by country https://help.blockpass.org (Google snippet "configure geoblocking on your service")
- location_mismatch: yes, Advanced KYC Bot blocks on IP vs nationality mismatch (Google snippet, help.blockpass.org)
- vpn_detection: not found
- retention_controls: retention set by plan, not by client (help.blockpass.org, Google snippet) -> no
- source_of_funds: EDD add-on on Corporate "inquire" (record) -> not counted

## didit
- rule3: https://didit.me/solutions/crypto-travel-rule/ ; crypto KYC solution page linked
- wallet_screening: yes, $0.15; "Didit's managed screening" (source not named) or customer's own provider via Marketplace (names not on page) -> not_named https://didit.me/products/wallet-screening/ (opened)
- kyt: yes, same screening runs on every crypto transaction inside monitoring; not_named (same page)
- travel_rule: own (Didit Travel Rule, IVMS-101) https://didit.me/solutions/crypto-travel-rule/ (opened)
- wallet_ownership: yes, test_transfer (Satoshi test) and hosted ownership widget ("Proof of wallet control") (same page)
- trust_page: yes, "Security and Compliance center" linked (same page)
- vpn_detection / geo_ip: Didit blog posts on VPN/proxy/GPS spoofing detection with product settings (geolocation_position_source) (Google snippets) -> yes, to confirm in docs
- Google showed a CAPTCHA at 12:58 UTC; stopped Google site searches (no CAPTCHA solving). Discovery switched to WebSearch, pages opened in Chrome.

## persona
- rule3: https://withpersona.com/industry/cryptocurrency (opened)
- rule4: page lists wallet screening, wallet ownership verification, Travel Rule, transaction monitoring (opened; partners/methods not named)
- wallet_screening: yes, Crypto Address Watchlist Report screens addresses against OFAC sanctions (named list, sanctions only) https://help.withpersona.com/articles/562IPh6XJ91ekE3kAEOrLj/ (search result of vendor help page)
- wallet_ownership: listed, method not named -> 0
- travel_rule: listed, route not named -> 0.5
- kyt: "transaction monitoring" listed for crypto, source not named -> 0.5

## idenfy
- rule3: https://documentation.idenfy.com/guides/use-cases/crypto (opened): recommends KYC, AML screening, ongoing monitoring, face authentication, questionnaire for source of funds
- rule4: no wallet screening, wallet ownership, KYT or Travel Rule route found (docs page opened; site search) -> FAILS rule 4 (tentative)
- source_of_funds: yes, questionnaire (same page)

## Rule 3 and 4 gate for the rest (WebSearch to find pages, 10 Dec 2026)
- complycube: PASS. Trust Node Level 2 "VASP and wallet transaction screening" on complycube.com; partnership with Scorechain (wallet screening, risk scoring) announced on complycube.com -> named source Scorechain
- shufti-pro: PASS. https://shuftipro.com/crypto-wallet-screening/ (wallet screening vs 215+ sanctions lists, own engine, government sources), https://shuftipro.com/travel-rule/ (own Travel Rule, Satoshi test for wallet ownership), https://shuftipro.com/casp/
- socure: PASS (to confirm on socure.com). WalletConnect partnership: Socure adds the verified wallet to the identity record (The Paypers, IDTechWire) -> wallet_ownership via named partner WalletConnect
- ondato: UNCLEAR. Scorechain partnership (scorechain.com press, 24 Jul 2024); no wallet screening on ondato.com product pages found -> not counted until Ondato's own site shows it
- zyphe: FAIL. Positions itself as the KYC layer next to analytics vendors; no wallet screening, wallet ownership, KYT or Travel Rule route found
- veriff: FAIL. https://www.veriff.com/industry/crypto: KYC only
- jumio: FAIL. https://www.jumio.com/crypto/ and crypto datasheet: KYC, AML name screening, GeoIP, device checks; no crypto controls
- idenfy: FAIL (see above)
- idnow, signicat, fourthline, veridas, incode, onfido (entrust): FAIL. No crypto-specific control found (searches 10 Dec 2026)

## Repeat in the owner's Chrome, 10 Dec 2026 ~15:45 Bucharest (direct page opens, no Google)
- complycube: PASS. https://www.complycube.com/en/use-cases/industry/crypto/trust-node-level-2-on-chain-kyc/ (opened): VASP and wallet risk scoring, crypto transaction screening, blockchain transaction monitoring (source not named on page); IP verification, geolocation matching, network spoofing; risk scoring with audit trail; KYB; Trust Center in footer. Scorechain partnership announced on complycube.com (opened) -> wallet_screening/kyt data_source Scorechain (partner)
- shufti-pro: PASS. https://shuftipro.com/crypto-wallet-screening/ (opened): screens wallets and holders against 215+ sanctions lists, data from government and regulatory sources incl. OFAC, refreshed every 15 min (own, sanctions only). https://shuftipro.com/travel-rule/ (opened): own Travel Rule, four wallet ownership methods incl. Satoshi Test and Signature
- socure: PASS. https://www.socure.com/industries/crypto (opened): risk triggers include high-risk wallets, connections to other wallets, proximity to sanctioned wallets; device risk incl. IP address; source not named -> wallet_screening not_named, wallet_risk_profile yes. WalletConnect partnership (wallet linked to identity) only in press (The Paypers, IDTechWire), not on socure.com
- veriff: FAIL confirmed (https://www.veriff.com/industry/cryptocurrency opened: KYC, AML screening, network and device analytics; no crypto controls)
- jumio: FAIL confirmed (https://www.jumio.com/industries/crypto/ opened: KYC, AML, device checks; no crypto controls)
- idenfy: FAIL confirmed (https://idenfy.com/identity-verification-crypto/ opened: KYC, fraud scoring, Travel Rule only explained in FAQ)
- zyphe: FAIL confirmed (https://www.zyphe.com/industry/kyc-for-crypto opened: "Travel Rule-ready" means its KYC record feeds a Travel Rule tool; no route, no wallet checks)
- ondato: FAIL (https://ondato.com/industries/crypto/ redirects to a blog post; Scorechain partnership only on scorechain.com)
- idnow: FAIL confirmed (https://idnow.io/industry/crypto/ opened: KYC, MFA, device fingerprinting for wallets; no crypto controls)
- incode: FAIL confirmed (https://www.incode.com/industries/crypto/ opened: KYC, sanctions screening; no crypto controls)
- signicat: FAIL (no crypto industry page; /industries/crypto lands on the homepage) -> fails rule 3 too
- fourthline: FAIL (no crypto industry page on the homepage menu) -> fails rule 3 too
- veridas: FAIL (crypto link in menu; no crypto controls found on site)
- onfido (entrust): not re-opened: entrust.com showed a Cloudflare check page; not bypassed. Earlier search found no crypto controls -> FAIL
