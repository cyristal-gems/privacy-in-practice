# Privacy law update

Prepared November 30, 2026.

The prepared dataset contains **341 records**: 323 unchanged existing records and 18 reconstructed additions. The Desktop checkout has not been modified because it is read-only in this session.

The exclusions JSON file is deleted. Its build-time dependency is removed. Validation still rejects unresolved placeholders and now verifies record totals, state summaries, all 500 coverage rows, public summaries and the source index.

TypeScript, lint with zero warnings, publication checks and the production webpack build pass. No deployment or browser verification was performed.

## Added records

| State | Record | Supporting source |
|---|---|---|
| OH | Private-sector breach notification | [Ohio Rev. Code §§ 1349.19, 1349.192](https://codes.ohio.gov/ohio-revised-code/section-1349.19) |
| OH | Interception of wire, oral or electronic communications | [Ohio Rev. Code §§ 2933.52, 2933.65](https://codes.ohio.gov/ohio-revised-code/section-2933.52) |
| ME | Confidentiality of health care information | [22 M.R.S. § 1711-C](https://legislature.maine.gov/legis/statutes/22/title22sec1711-C.html) |
| NV | Security and privacy of consumer health data | [NRS §§ 603A.400–603A.550](https://www.leg.state.nv.us/NRS/NRS-603A.html) |
| FL | Genetic testing consent and unlawful use of DNA | [Fla. Stat. §§ 760.40, 817.5655](https://www.leg.state.fl.us/statutes/index.cfm?App_mode=Display_Statute&URL=0700-0799/0760/Sections/0760.40.html) |
| RI | Student Social Media Privacy | [R.I. Gen. Laws chapter 16-103](https://webserver.rilegislature.gov/Statutes/TITLE16/16-103/INDEX.htm) |
| MS | State Longitudinal Data System privacy governance | [Miss. Code §§ 37-154-1, 37-154-3](https://law.justia.com/codes/mississippi/title-37/chapter-154/section-37-154-3/) |
| LA | Genetic information consent and confidentiality in insurance | [La. R.S. 22:1023](https://legis.la.gov/legis/Law.aspx?d=507863) |
| MD | Student Data Privacy Act: school-service operators | [Md. Code, Education § 4-131](https://mgaleg.maryland.gov/mgawebsite/Laws/StatuteText?article=ged&section=4-131) |
| CO | Automated Decision-Making Technology: 2027 requirements | [2026 Colorado SB 26-189, chapter 131](https://www.leg.colorado.gov/bills/SB26-189) |
| SC | Age-Appropriate Code Design | [S.C. Code chapter 39-80; 2026 Act 96](https://www.scstatehouse.gov/code/t39c080) |
| CA | Shine the Light: direct-marketing disclosures | [Cal. Civ. Code §§ 1798.83–1798.84](https://law.justia.com/codes/california/code-civ/division-3/part-4/title-1-81/section-1798-83/) |
| TX | Unlawful interception, use or disclosure of communications | [Tex. Penal Code § 16.02](https://tcss.legis.texas.gov/docs/PE/htm/PE.16.htm) |
| PA | Unlawful dissemination of artificially generated intimate images | [18 Pa.C.S. § 3131(a)(2); 2024 Act 125](https://www.legis.state.pa.us/WU01/LI/LI/CT/HTM/18/00.031..HTM) |
| IA | Unlawful interception of communications | [Iowa Code §§ 808B.2, 808B.8](https://www.legis.iowa.gov/docs/code/2026/808B.2.pdf) |
| OR | Genetic information and DNA sample privacy | [ORS §§ 192.531–192.549, 192.581](https://www.oregonlegislature.gov/bills_laws/ors/ors192.html) |
| AZ | Interception of communications and unauthorized pen registers | [A.R.S. §§ 13-3005, 13-3012](https://www.azleg.gov/ars/13/03005.htm) |
| MT | Montana Consumer Data Privacy Act | [MCA title 30, chapter 14, part 28](https://mca.legmt.gov/bills/mca/title_0300/chapter_0140/part_0280/sections_index.html) |

## Records still outside publication

The replaced Colorado AI framework (`co-ai-current`) is consolidated into `co-admt-2027` amendment history rather than added as a second current framework.

The following eleven records still need additional verification. Their current-law source leads were located, but complete publishable records were not established. They have not been relabeled verified.

| Record ID | Remaining verification |
|---|---|
| `mt-health-disclosure` | Current §50-16-525 and remedies located; complete part-wide coverage and historical commencement review still needed, especially HIPAA applicability under §50-16-505. |
| `mt-communications` | Current §45-8-213 and 2025 chapter686 located; historical commencement and complete amendment-date evidence still needed. |
| `sd-eavesdropping` | Current offense and history located; original commencement and complete exception review still needed. |
| `sd-disease-report-confidentiality` | Current confidentiality text and history located; original effective-date and cross-referenced enforcement review still needed. |
| `ri-health-confidentiality` | Current disclosure and penalty provisions located; original1978 and later amendment commencement review still needed. |
| `wy-public-records-privacy` | Current official Title16 located; original enactment/commencement and complete cross-referenced remedies review still needed. Working drafts are not enactment evidence. |
| `ny-genetic` | Current §79-l located; Senate revision date is not treated as original legal commencement. Original chapter497 and effective-date evidence still needed. |
| `ca-cmia` | Current official statute endpoints returned403; agency overview and historical code copies alone do not establish a complete current record and amendment history. |
| `ar-genetic-research` | Original2001 Act1251 and current reproduction located; original commencement and complete current remedies verification still needed. |
| `wi-treatment-confidentiality` | Current official statute endpoint timed out; DHS guidance and statutory reproduction located, but complete commencement/amendment review still needed. |
| `nv-private-conversations` | Current §200.650 and remedies located;1957/1989 act history still needs a completed commencement review. Telephone wire interceptions must be distinguished from private conversations. |

Full source leads are in `research/RESTORATION_REVIEW.json`. This document does not establish an exhaustive inventory or a comprehensive subsequent litigation/session-law search.

## Apply to the Desktop checkout

The companion `privacy-in-practice-update.patch` applies only the data, research documentation and publication-check changes. From the Desktop repository, check the patch before applying it:

```sh
git apply --check /path/to/privacy-in-practice-update.patch
git apply /path/to/privacy-in-practice-update.patch
npm run check:publication
npm run typecheck
npm run lint -- --max-warnings=0
npm run build
```

The patch does not commit, push or deploy changes.
