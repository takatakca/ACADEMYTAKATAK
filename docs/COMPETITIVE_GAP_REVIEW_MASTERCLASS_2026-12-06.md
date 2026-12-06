# Competitive gap review — MasterClass Executive
Date: 2026-12-06
Project: TAKATAK Academy
Agent: Taktak

## Executive decision
Use **MasterClass Executive** as the single direct competitor for the Academy learning experience. This review is based only on its public program page and official Help Center. No paid account, private course, member-only video, private community, or proprietary lesson was accessed.

The target is feature-category parity with original TAKATAK curriculum and media, not copying. Do not copy MasterClass scripts, videos, graphics, UI, brand assets, instructor likenesses, or private content.

## Public competitor evidence (checked 2026-12-06)
Official public pages:
- Program details: https://www.masterclass.com/executive/program-details
- Getting started and feature guide: https://www.masterclass.com/help-center/executive/answers/getting-started-with-master-class-executive--id--3EgQWpDsQtihO05aeKqYhg
- What is MasterClass Executive: https://www.masterclass.com/help-center/executive/answers/what-is-master-class-executive--id--CnkitFmMSUOXT-gKD-emzA
- Feature differentiation: https://www.masterclass.com/help-center/executive/answers/who-its-for-and-what-makes-it-different--id--mFc2OddFSn-DHX7bpH9OGg

Publicly described features:
1. AI teacher that conducts a conversational lesson, answers follow-up questions, adapts to learner goals/role/industry and gives personalized feedback.
2. Subject-linked notes and saved AI responses, with a central Saves area.
3. Dictation / microphone input for learner prompts.
4. Learner-controlled cross-subject memory that can be reviewed, edited and deleted.
5. Hands-on AI Labs with project briefs, learner submissions, explicit scoring criteria and human review/feedback.
6. Portfolio artifacts that can be shared from the learner profile.
7. Cohort community, member profiles, peer discussion, office hours and private chat.
8. Expert-led virtual/in-person events, registration and recordings.
9. Structured completion: five subjects (including core subjects) plus five accepted AI Labs for the published completion certificate.

Public offer details shown on the program page at research time: Winter '27 cohort; applications due January 22, 2027; listed tuition $3,900 USD; stated time commitment about 10 hours/week and a 12-week self-paced structure. Details are subject to change and are not TAKATAK pricing recommendations.

## TAKATAK source comparison
Evidence source: current ACADEMYTAKATAK main code and docs as of 2026-12-06. “Source exists” means code in GitHub only; it does not mean deployed or operational.

| Capability | TAKATAK Academy source today | Gap / action |
|---|---|---|
| Course catalogue and paths | 29 paths, 145 starter lessons, 8 programs | Existing base; needs editorial depth and official-source refresh |
| V1 identity and server entitlements | Bridge/session and server-side lesson gates | Runtime SSO, production secrets and real tenant proof remain unverified |
| Exercises and learner work | Per-lesson PostgreSQL workbook | Keep; extend to structured projects and rubric-based submissions |
| Exams | Graded exams and separate private reviewed item-bank foundation | Real DB migrations and instructor entitlements remain unverified |
| Completion records | Revocable education awards | Not academic accreditation or a regulated licence |
| AI teacher | No production conversational tutor | Build a source-grounded, consent-based tutor with explicit cost and safety controls |
| Saved notes / saved tutor answers | Workbook text exists; no dedicated cross-subject Saves library verified | Add private searchable notes/bookmarks |
| Learner memory | No reviewable cross-subject learner memory verified | Add opt-in, editable, deletable preferences; never infer sensitive traits |
| Dictation | No integrated lesson microphone input verified | Add accessible speech-to-text with edit-before-send and text alternative |
| AI Labs and project feedback | Workbook exercises only; no full lab submission/review lifecycle verified | Add project briefs, rubric, evidence versions, human feedback and revisions |
| Portfolio | Student export and educational awards exist; no private shareable work-sample portfolio verified | Add learner-owned evidence portfolio with expiry/revocation controls |
| Cohorts, peer community and events | Campus and organization foundation; no live moderated community/event lifecycle verified | Add moderated cohorts, scheduling, office hours and recording access |
| Multimedia lessons | Original text lessons and course art; no production video/audio library verified | Original licensed media, captions, transcripts, FR-CA/EN |
| Checkout | Academy has no local Stripe; V1 is master billing authority | V1-only pricing, tax, refunds and entitlement lifecycle after owner approval |

## Highest-value original add-on selected
**TAKATAK Applied Learning Portfolio + AI Labs** is the first product gap to close after the live platform foundation.

Build it as a first-party Academy capability:
- A project brief attached to a course/lesson, with measurable deliverables and an explicit rubric.
- Private learner submission with version history and supporting evidence files/links.
- Instructor feedback, rubric scores, revision request and acceptance state, with a different reviewer for publication/acceptance where appropriate.
- Portfolio view grouped by course/program, with learner-controlled export and private-by-default visibility.
- Optional share links with expiry and immediate revocation; never expose student identity, workbook notes or organization records by default.
- FR-CA and EN labels and accessibility from the first release.
- No automated high-stakes grading; human decision remains authoritative.
- No AI provider required for the first usable version; tutor suggestions can be added later under consent, source citations, per-learner budgets and human review.

This extends existing workbook, exam, export and award foundations instead of introducing a duplicate identity or billing system. It is a documented product decision, **not yet implemented or live**.

## Second-wave improvements
1. Learner Notes & Saves: search, pin and export notes across courses, with a clear delete/export control.
2. Learner Memory: opt-in profile facts and preferences, user-visible/editable/deletable, scoped to the learner and excluded from public prompts by default.
3. Dictation: browser-supported speech input, transcript preview/edit, explicit microphone permission, and a complete keyboard/text alternative.
4. Cohorts & Events: membership-scoped community, moderation, host office hours, event registration and authorized recordings.
5. Tutor: only after real V1 identity, consent, approved curriculum retrieval, prompt-injection controls, usage caps, audit trail and a human escalation path.

## Release and governance
- TAKATAK-V1 remains the sole authority for identity, customer accounts, subscriptions, purchases, refunds and entitlements.
- Academy owns curriculum, learner progress, projects and private portfolio artifacts.
- No local Stripe, no duplicate CRM, no MongoDB.
- PostgreSQL only, on the dedicated private Academy database.
- No provider spend, media generation, public sharing, organization seats or paid access without the required owner approval.
- A feature is not “live” until the exact production SHA, deployment receipt, HTTPS route, /api/ready and real authorized learner flow are verified.

## Current project blockers carried forward
- No verified Coolify application/database UUID or deployment record for Academy.
- No confirmed Academy production domain or public /api/ready=200.
- No verified runtime TAKATAK-V1 launch/exchange or live entitlements.
- Migrations 001–007 require an approved backup and controlled application to the dedicated DB; 008 remains optional and requires separate organization approval.
- No owner-approved CAD price catalogue or live checkout.
- The current 29-course/145-lesson catalogue has not had a complete editorial and rights review.

Signed: — Taktak
