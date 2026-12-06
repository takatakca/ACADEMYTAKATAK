# TAKATAK Academy — social and platform operations curriculum
Date: 2026-12-06
Status: curriculum specification only; not a claim that provider connections or TAKATAK-V1 modules are live.
Source note: Google Drive / Academy / “TAKATAK Académie — Metricool Parity & Connection Completion Plan — 2026-11-10” (updated 2026-12-05).
Cross-project reference: takatakca/takatak-v1 issue #281 (read-only reference; closed “not planned” 2026-11-29). Academy work must not modify takatak-v1.

## Purpose
Teach TAKATAK clients and staff to use social publishing, connected accounts, ads, local listings, reviews and analytics responsibly. The course must distinguish code support, configured connection, provider authorization, actual data sync and confirmed publishing receipts. Never teach that a provider is connected merely because its name appears in a registry.

## Existing Academy paths to reuse
- Social media: provider accounts, publishing and approvals.
- Ads Manager: campaign structure, budgets and performance.
- Local SEO: Google Business Profile, local citations and listings.
- Reputation & Reviews: review monitoring and responsible replies.
- Business Analytics / Report Builder: metrics and reporting.
- AI Studio / Automation: original content workflows and controlled automation.
Reuse existing slugs and lesson links; do not create duplicate course tracks until the current catalogue is reviewed.

## Curriculum map
1. Getting started and workspace boundaries
   - TAKATAK-V1 master account, active client/brand/workspace, user roles and least privilege.
   - Difference between an available connector, an authorized OAuth account and a working data sync.
2. Connect and maintain providers
   - Facebook, Instagram, Threads, YouTube, Google Business Profile, TikTok, Pinterest, X, Bluesky, Twitch, Web/Blog and Looker Studio where currently supported.
   - LinkedIn is explicitly not implemented/connectable in the cited source note; never present it as available.
   - OAuth scopes, exact redirect URIs, token refresh, app review, revocation, provider quotas and troubleshooting.
3. Content planning and approvals
   - Per-platform format limits, media rights, drafts, queues, calendar, bulk scheduling, recurring posts, publishing receipts and safe retries.
   - A scheduled task is not proof of publication; teach receipt-based verification.
4. Paid campaigns and cost controls
   - Meta / Google / TikTok Ads account access and read-only analytics.
   - Budget ceilings, explicit campaign-write approval, account selection, attribution limitations, cost alerts and idempotency.
   - TAKATAK ADS is a distinct internal ad-network foundation; do not call it a completed advertising product or imply CPM/CPL billing is live.
5. Local listings and reviews
   - GBP ownership and location selection, NAP consistency, opening hours, photos, posts and review policy.
   - QMAPS is the intended local data source; identify demo/mock fallback and do not teach demo data as real.
   - Teach that Places/GBP APIs have permission and quota boundaries; do not imply all reviews can be fetched through a public API.
6. Analytics and reporting
   - Provider-sourced data vs imported/manual evidence; date ranges, freshness, metric definitions and attribution.
   - Cross-brand reports only for authorized workspaces; PDF/PPT and Looker Studio exports only when the corresponding capability is actually enabled.
7. Engagement and moderation
   - Shared inbox, saved replies, comment moderation and comment-to-DM workflows only where provider permissions and source implementation exist.
   - Consent, privacy, retention, escalation and no automated sensitive replies without approval.
8. Subscriptions, access and support
   - V1 entitlements, approved plan/brand access, free-bypass vs paid account, cancellation/refund behavior.
   - No Academy-local billing; never infer a purchase from a UI state.
9. Troubleshooting and operator guide
   - Provider status matrix: implemented, configured, authorized, connected, data fresh, publish/update confirmed, tenant-isolated.
   - Sanitized logs, failure classification, safe retry/idempotency and escalation.
10. API and change log
   - Official API documentation, supported scopes, versions, rate limits, data fields, deprecation dates and course review date.

## Lesson quality standard
Every lesson must contain:
- A specific learning outcome and prerequisite.
- Current official provider source links and a source-review date.
- A guided walkthrough using fictional or redacted examples, never customer secrets.
- A practical task and observable completion criteria.
- Provider limitations and what the UI does not prove.
- FR-CA and EN copy; captions/transcripts for future media.
- Independent editorial review before publication.

## Evidence and release status from the latest Drive note
The note reports provider registry entries as source/connectable for Facebook, Instagram, Threads, YouTube, GBP, TikTok, Pinterest, X, Bluesky, Twitch, Web/Blog, Meta Ads, Google Ads and Looker Studio. LinkedIn is disabled. It also reports:
- Social price catalogue CAD amounts are placeholders; no live checkout proof.
- TAKATAK ADS remains a foundation/pilot; CPM/CPL billing unfinished.
- Local Listings has mock fallback; production data is not confirmed.
- QMAPS source-of-truth relationship exists, but admin linking UI and review reply-back API were still listed as outstanding.
- Facebook sync/worker/cron, TikTok review, YouTube verification, Twitch redirect, ads permissions and GBP locations were listed for live verification.
- The note states that the V1 production deployment still lacked verified exact-SHA and readiness proof at its December 5 update.
These are V1 cross-project status notes, not Academy runtime evidence. Re-check the owning repository and production receipts before changing a lesson to “available”.

## Non-negotiable boundaries
- This curriculum does not authorize changes to takatak-v1.
- V1 owns identity, permissions, subscriptions, billing, refunds and entitlements.
- No provider token, OAuth secret, customer identifier or private business record may enter lesson text, GitHub or Drive.
- No campaign creation, spend, external post, review reply or customer-facing message without the relevant owner approval.
- Do not promise platform-wide Metricool parity from a provider registry or code-only capability.

Signed: — Taktak
