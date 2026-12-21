# RSM Publishing Services | Public Verification Summary

## 2026-11-25

- Private staging source readback passed. Main excluded the import.
- Synthetic cover geometry accepted a matching template and rejected a wrong binding, page count, width, and rotation.
- Prior verified results remain in force: isolated revision and recovery checks, paperback rendering and package integrity, payment and release controls, authorized synthetic download, and EPUB archive and XML checks.
- Isolated deployment parity, full cover quality review, EPUBCheck, reading-system preview, and KDP Previewer remain open.

## 2026-11-27 | Paperback release review

- Authenticated synthetic paperback acceptance remains verified. External print preview and production activation remain pending. Private evidence references: 6d42885, 8834941 and 10fb8a0.

## 2026-11-27 | Candidate verification

- Isolated verification passed for the cancelled-installment and superseding 50/50 case. Candidate runtime checks exercised authentication, denied actions and duplicate ZIP requests. The full authenticated workflow baseline remains 6d42885. Private candidate and verification references: 6d42885 and 97ed46f.

## 2026-11-27 | Fresh isolated paperback execution

- Fresh authenticated isolated paperback execution passed with candidate worker logic. The assigned synthetic author downloaded the new private ZIP and the project reached Completed. Replay and disablement checks passed. Private evidence: 54ca4e9. Prior authenticated baseline: 6d42885.

## 2026-11-27 | Controlled release decision

- Fresh isolated end-to-end acceptance remains verified. Targeted release checks passed for default-off project enrollment and administrator isolation. External print preview remains pending. Private evidence: 0812572, 54ca4e9, and 6d42885.

## 2026-11-28 | Production paperback installation

- Installed dashboard bytes matched live. Both production workers rejected missing JWTs with 401 and returned disabled 503 with a valid public gateway JWT. Enrollment remained empty. Private deployment evidence: 5943178.

## 2026-11-28 | Expanded package QA

- A fresh synthetic reflowable EPUB passed EPUBCheck v5.4.0 with zero errors or warnings. Isolated case-wrap and hardcover geometry fixtures passed. Nine invalid-scope or layout cases and a corrupt EPUB were rejected. Kindle rendering and KDP Print Previewer remain pending. Private evidence: 598565b.

## 2026-11-28 | Required operations manuals

- Documentation acceptance is pending. Verify stage and package coverage, procedure accuracy against accepted production, synthetic screenshot privacy, export quality, and administrator versus author help visibility. Private deliverable register: 5242ad7.

## 2026-11-28 | Signed Word-to-EPUB QA

- A fresh, scoped synthetic approved Word-to-EPUB conversion passed EPUBCheck 5.4.0 with zero errors or warnings. Six negative source, agreement, identity, integrity and layout checks passed. Private evidence: 0ae5f64.

## 2026-11-28 | Full Launch EPUB workflow QA

- Local synthetic Full Launch EPUB passed private proof, exact approval, verified installments and final download. Ten denials passed. Real authenticated Storage and payment integration and Kindle preview remain unverified.

Evidence: f4d4a15.

## 2026-11-28 | Isolated EPUB database and Storage controls

- The isolated Supabase EPUB intake denied a signed-in administrator using an out-of-scope project and denied author job creation and direct job reads. Private bucket, service-only registration and empty job state were verified. Positive EPUB artifact, proof and delivery acceptance remains pending.

Evidence: 2337748.

## 2026-11-28 | Synthetic Full Launch EPUB integration

- In isolated QA, administrator manuscript release and exact-version author approval passed in the portals. A fresh approved manuscript produced an EPUB with zero EPUBCheck errors or warnings. Authenticated retries used one durable job and one private file. Assigned-author download matched the registered digest and unauthenticated download was denied.
- Staff proof release, exact author proof approval and payment-gated final release passed via authenticated APIs. Dashboard final-download wiring, cross-author HTTP verification for this artifact, generalized processing and Kindle visual acceptance remain open.

## 2026-11-28 | EPUB worker and Author Dashboard QA

- A signed-in synthetic author used the final EPUB dashboard control and the browser verified the artifact digest before starting the download. Local worker testing passed actual EPUBCheck, exact-byte readback and duplicate retry with a simulated backend. Fresh hosted worker acceptance and cross-author HTTP denial remain open.

## 2026-11-28 | Full Launch completion QA

- An authenticated unrelated synthetic author received no bytes from the actual private EPUB object. An attempted early Full Launch completion left the synthetic project in Production. The QA database trigger rollback restored both triggers. Positive package completion and hosted worker acceptance remain unverified.

## 2026-11-28 | Hardcover artifact verification and Full Launch evidence

- The existing Full Launch synthetic project has an accepted EPUB release and no released print package. Accepted print releases belong to other projects. The staged hardcover verifier passed a synthetic full-wrap PDF with a synthetic guide and rejected a substituted interior, a guide used as artwork, and a cropped cover.

## 2026-11-28 | Full Launch signed dual-format QA

- Isolated QA accepted the new signed dual-format print profile and kept the synthetic project in Onboarding with no final installment or proof approvals. An ambiguous agreement and a replacement without a signed format record both denied print eligibility and payment eligibility in rolled-back checks. Positive release and stale-deliverable cases remain unverified. Private implementation: a621148.

## 2026-11-28 | Full Launch manuscript acceptance

- Authenticated QA administrator approved and released the synthetic manuscript and editorial report. The assigned author approved Version 1 through the Author Dashboard. The project advanced automatically to Production, and the print source guard returned Version 1. No print proof was registered by the attempted worker invocation. Dual-format delivery, separate negative cases and completion remain open.

## 2026-12-16 | Private draft download regression

- Reproduced in the authenticated administrator dashboard on a completed editorial run. The existing DOCX was present in private storage. The browser's overescaped extension check rejected the valid path before requesting the file. Commit `cc0f72e` corrects the check while keeping administrator authentication and private storage. Production browser acceptance requires the hosting deployment and an authenticated download.

## 2026-12-16 | Private Word draft reflow

- Completed editorial segments can be reflowed for an administrator download without starting another paid editorial run. Word review styling uses left-aligned body text and excludes tabbed contents entries from chapter page breaks. Original artifacts and report generation are preserved. Dashboard commit `04089f2`; the authenticated production download and print pagination remain unverified.

## 2026-12-16 | Paperback layout correction and private download

- Verified an administrator-only download from the existing Section 4 review list matched the revised 39-page 6 × 9 PDF byte for byte. All 13 contents references resolved to their rendered headings. Checked copyright placement, foreword closing and signature grouping, and bold subsection styling. The proof remains pending administrator review. KDP Print Previewer acceptance is unverified.

## 2026-12-17 | Glossary typography preflight

- A flattened glossary entry joined two terms into one body paragraph. Restored separate entries and verified every expected glossary label is bold exactly once in the rendered PDF, across page boundaries. All 13 contents destinations and the exact private administrator download were also verified. Carry the glossary boundary and font checks into automated print regression coverage.

## 2026-12-17 | Nonfiction source and print review checks

- Verified a privately staged 41-page paperback review PDF through the existing administrator download, with matching file digest. Checked inline references to government guidance and dated data against the bibliography, verified 13 contents destinations and 16 bold glossary labels, and checked trim and text bounds. Publication, KDP Print Previewer acceptance, and award submission are separate milestones.

## 2026-12-18 | Cover preview geometry verdict

- Dashboard commit `95f8033` adds a single-page PDF check and reports pass, fail, or pending in the existing private preview. The supported paperback path uses its current print proof and rounds the interior page count up to an even count for spine calculations. Script syntax and synthetic matching and mismatched widths passed. Production browser acceptance, artwork inspection, and automated wrap correction remain open.

## 2026-12-18 | Paperback cover generation

- A synthetic full-wrap cover was rebuilt against a 41-page PDF treated as 42 print pages. Both artwork panels remained at original scale. A changed spine containing visible artwork was rejected. Exact-dimension output was stable on a repeat run. Dashboard integration and KDP acceptance are unverified.

## 2026-12-20 | Money Matters in Matrimony branch checks

- GitHub readback verified the course, tools, student shell, candidate migrations, and dashboard change. Simulated DOM execution tested all 34 preview checkpoints, including the lesson activity requirement, failed attempts, perfect retakes, and sequential unlocking. The lesson and assessment bank contained 150 questions with valid answer indexes and explanations.
- Nine calculator result cases passed, including zero-rate mortgage and savings growth. Simulated rendering exercised both readiness forms, the end of the 90-day scoreboard, and Master Plan generation.
- Verified references to the existing RSM logo and 3-Day Introduction to Understanding Money stylesheet. Student scripts and the modified dashboard course script parsed. A browser layout pass and authenticated database, payment, and certificate checks remain open.

## Money Matters in Matrimony | Complete preview verification

Verified committed preview readback, 57 checkpoints and 314 unique questions with valid choices and explanations. Simulated every checkpoint with a failed attempt and a successful retake, including 49/50 denied on the final, persisted completion after reload and the initial activity guard. Checked generated inactive SQL seed structure and one-based answer conversion. Authenticated staging and browser layout remain unverified.

## Money Matters in Matrimony | Curriculum rebuild

Module 1 source verification found six expanded lessons and 18 aligned checks. The preview still contains 57 checkpoints and 314 graded questions. Curriculum quality review supersedes earlier numerical completion checks.

## Money Matters in Matrimony | Instruction and disclosure

Verified the combined author review contains 14 quiz forms and 66 questions. The committed preview retains eight opening readiness checks and 314 graded questions.

## Money Matters in Matrimony | Shared starting point and module outcomes

Verified the development bank begins with the guided partner assessment and embeds one practical outcome in the opening lesson of each of the eight modules, while retaining 57 sequenced checkpoints and 314 graded questions.

## Money Matters in Matrimony | Professional course benchmark

Checked Module 3’s six revised readings and verified that each retains its aligned case and three questions. Confirmed the preview retains 57 checkpoints and 314 graded questions. Verified the worked examples against the cited inputs.

## Money Matters in Matrimony | Full beginner-to-capstone review

Verified 57 checkpoints, 314 unique question prompts, and a worked example and practice exercise in each of the 48 lessons. Compiled the standalone review script and verified feedback is absent from initial quiz markup. Automated originality screening and live paid enrollment testing were not performed.

## Money Matters in Matrimony | Printable action roadmap

Simulated student dashboard checks verified module action plans unlock after each module final, the combined roadmap unlocks after all eight, and both print controls target the action plan. The server-backed certificate remains final-exam gated. Admin course order integration is on the development branch. Authenticated enrollment and live print checks remain pending.
