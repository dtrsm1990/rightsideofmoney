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

## 2026-12-20 | Generated audit download routing

- Production metadata confirmed generated dashboard audits use the private manuscript bucket. Commit `4249ad6` routes those audit files to that bucket and retains the staging bucket for uploaded review documents. Dashboard script parsing and focused routing checks passed. Authenticated production browser acceptance remains pending.

## Money Matters in Matrimony | Production launch

Isolated synthetic SQL workflow verified $297 order, manual payment verification, cross-account denial, 57 checkpoints, 49/50 final rejection, certificate issuance, and revoked access denial. Production readback confirmed release 2 and offer enabled. No real payment, registration email, or client message was submitted during verification.

## 2026-12-22 | Manuscript alert deduplication

Production readback confirmed monitor v7 matches the deployed source. A read-only incident check found one stale processing run and five successful prior sends for its unchanged progress timestamp. No monitor invocation or test email was triggered. Delivery behavior on the next scheduled cycle remains unobserved.

## 2026-12-26 | Matrimony enrollment visibility

- Production had zero Matrimony checkout orders at inspection. Dashboard commit `3deacdc` displays the $297 course in the enrollment form and selects it for existing Matrimony checkout orders. Manual holiday purchase options and Bluevine verification remain unchanged. Inline script syntax and order-to-selector mapping checked. No purchase, payment or email submitted.

## 2026-12-30 | Book Review Services candidate

Staged browser scripts passed syntax checks. A synthetic UI harness verified the administrator payment reference and exact cents mapping, the authorization call before RPC, and that unconfigured public intake makes no service requests. The isolated Supabase project reported INACTIVE and rejected a read-only query. Schema execution, report runtime and authenticated end-to-end acceptance are unverified. No payment, email or client manuscript was used.

## 2026-12-30 | Book Reviews QA restoration and validation

Rendered and visually inspected a two-page synthetic report with ten grounded findings. Seven local negative cases rejected obsolete digest, invented excerpt, wrong locator, out-of-range score, invented promotional text, word-limit violation and a substituted manuscript. Disabled and empty-claim notifier tests made no provider calls. QA rollback tests checked missing source/report, cross-account visibility, wrong payment, unapproved delivery, exclusive claims and disabled notifications. Final QA readback confirmed zero orders, zero notices, all four switches off, and approval/delivery storage guards installed. This was not an authenticated HTTP storage round trip.

## 2026-12-30 | Book Reviews commercial deliverables QA

Local controlled-response checks processed 20,284 fiction, 21,393 memoir and 19,954 practical nonfiction words across 451 source locations each. Invented source quotations were rejected. Checked all six tier contracts, extracted PDF content and Letter geometry, and visually inspected both sample covers. Isolated QA SQL readback confirmed all four switches off. No live model, authenticated upload, delivery, publication or consent withdrawal was exercised.

## 2026-12-30 | Book Reviews commercial quality refinement

Visually inspected every page of the one-page editorial review and seven-page assessment. Checked 30 distinct excerpts against three source chapters, score arithmetic and the exact promotional excerpt. Controlled regression checks covered longer fiction, memoir and practical nonfiction, including invented, repeated and rejected-relevance evidence. Browser script syntax passed. QA readback confirmed the Elite trigger is installed and all four switches are off. No authenticated storage round trip or independent model run occurred.

## 2026-12-30 | Book Reviews final-corrections QA

Viewed the transparent logo against navy, white and dark backgrounds. Checked one editorial PDF and six assessment pages, logo alpha on each page and the exact excerpt in the matching text file. Reviewed the existing 19,954-word practical nonfiction fixture across 451 paragraphs and verified 360 numbered examples share one normalized text. Findings were editorially prepared for the specimen. QA SQL rollback verified partial totals are withheld and copy retrieval rejects stale versions and unrelated owners. QA switches remain off.

## 2026-12-30 | Book Reviews final technical acceptance

QA REST connectivity from this runner timed out; Database Management readback confirmed QA release controls ready and all four activation switches off. A rolled-back SQL test rejected commercial draft delivery and confirmed finalization is inaccessible to untrusted roles. Temporary local PDFs verified approved name and date in the editorial and confidential output. No actual browser session, manuscript upload, end-to-end delivery, or model run was performed.

## 2026-12-30 | Book Reviews native QA host assessment

Verified Mac hardware, available disk, and absence of Ollama in checked install locations. QA management readback confirmed five verified synthetic account candidates, release controls ready and four switches off. Native browser probe could not complete. No model throughput, native Terminal connectivity, authenticated QA or editorial acceptance result was established.

## 2026-12-31 | Book Reviews execution dependency follow-up

Read-only QA role mapping found two verified synthetic administrator candidates and three verified non-administrator candidates. This establishes an available role pool. Native network reachability, successful sign-in, model inference and Elite acceptance were not tested in this session.

## 2026-12-31 | Book Reviews managed execution assessment

Read-only checks confirmed QA project healthy with all four switches off, private engine repository accessible, and no Actions run associated with the engine checkpoint. GitHub allowance and spend controls were not available through the connection. No inference or authenticated synthetic acceptance was run.

## 2026-12-31 | Book Reviews managed QA workflow staging

Workflow YAML and Bash syntax, minimum permissions, timeout, branch and spend guards, Python compilation and mocked preflight with mismatched identity denial passed. Account billing was unavailable. Auth, REST, Storage, inference benchmarks and Elite acceptance were not run remotely.

## 2026-12-31 | Book Reviews managed QA registration

GitHub readback confirmed active workflow registration and a one-file commit. Isolated Supabase management readback confirmed release controls ready and all four QA switches off. A mocked Command Center navigation test passed across Publishing, Course Enrollments, Book Reviews and back, with one shared admin initialization. No authenticated runner, model benchmark, Elite workflow or browser acceptance executed.

## 2027-01-01 | Book Reviews execution check

GitHub reported no workflow runs associated with either registered checkpoint. No authenticated acceptance, benchmark, or customer workflow evidence was added.

## 2027-01-01 | Book Reviews ephemeral hosted sessions

Passed workflow syntax and mocked fresh Auth issuance and role mismatch checks. Verified the published model manifest fingerprint and QA settings, with all switches off. GitHub browser dispatch access required authentication. No hosted model, Elite acceptance or authenticated navigation result.

## 2027-01-01 | Book Reviews hosted preflight results

Run 53256560689 started hosted compute but failed preflight. Diagnostic run 53256663765 received HTTP 403 on Auth Admin user lookup. After header compatibility was added, run 53256777087 rejected the configured credential at worker-key-configuration before an Auth request. No benchmark, model evaluation, or authenticated Elite acceptance ran.

## 2027-01-01 | Book Reviews hosted benchmark results

Run 53257687611 passed isolated fresh sessions for all roles, REST and private Storage. Run 53257733900 verified the pinned runtime/model but failed in the evaluator subprocess. Diagnostic run 53258259705 reverified preflight and the digest, timed out during model inference with the 170-second request cap, and successfully shut down the container. Neither run produced a genre or memory result. Elite was skipped.

## 2027-01-01 | Book Reviews measured evaluator diagnostics

Run 53259384006 loaded in 10.61 s and a warm small generation request timed out. Follow-up 53259992404 loaded in 16.64 s; tiny prompt 41 tokens in 7.03 s and 7 generated tokens in 1.51 s. Warm rubric prompt 850 tokens in 153.92 s with 8 generated tokens in 2.05 s. The 2,369-word representative batch (54 windows, 17,240 JSON bytes) timed out at 170.1 s. Early container peak 5,902 MiB. Three fixture source layouts require nine batches each. The scoped rubric source test passed for all three genres; no hosted full rerun.

## 2027-01-01 | Book Reviews GPU-independent acceptance and T4 proposal

Hosted run 53265281249 passed genuine isolated QA admin browser navigation and unauthorized admin, delivery and private PDF denials. An administrator request for a nonexistent order stopped with HTTP 500, leaving clean error handling open. Rolled-back SQL fixture verified owner-only exact approved PDF pair and copy metadata, with stale and unrelated access denied. No AI inference or actual PDF upload/download was performed.

## 2027-01-01 | Book Reviews controlled GPU authorization and missing-order fix

Isolated migration and rollback test confirmed PT404 with a generic response. Hosted run 53266572185 passed exact HTTP 404 with no order identifier or internal detail, unauthorized admin/delivery/private PDF denials, and authenticated three-portal navigation. Modal dashboard redirected to sign-in. No GPU resource, model run, editorial output, or Modal usage was created.

## 2027-01-01 | Book Reviews card-free GPU eligibility

Read-only documentation review found Modal Starter includes $30 monthly compute but GPU use requires a valid payment method and adding a card triggers a refundable $0.50 verification. The docs describe net and gross budget controls; exact minimum thresholds on a new Starter workspace were not verified. Lightning documents card-free signup credits and registry-image batch jobs. No account or compute was provisioned.

## 2027-01-01 | Lightning AI and Modal eligibility comparison

Read-only vendor documentation review. Lightning documents eligible promotional credits, T4 listings, private registry batch jobs, and shutdown when the command exits. The Free tier does not document a hard pilot budget and hosted capacity, image pin acceptance and 45-minute shutdown were not tested. Modal GPU requires a payment method. No pilot ran.

## 2027-01-02 | Modal Starter configuration handoff

Public Starter documentation confirms the advertised $30 monthly compute allocation, refundable $0.50 card verification and workspace budget plus net spend limit concepts. Starter environment budgets and Starter OIDC are unavailable per plan documentation. Browser redirected to Modal sign-in. No account billing settings, credentials or runtime controls were changed.

## 2027-01-02 | Modal one-shot pilot authorization

Modal dashboard redirected to sign-in. Account credit balance, actual verification transaction and enforceable limits remain unverified. No GPU, benchmark, synthetic output, or shutdown event occurred.
