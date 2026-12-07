# Wellmade Studio operations

## Approved operating decisions

Wellmade Studio is founder-operated and serves individuals and small businesses
by remote and on-site appointment. Santa Cruz County is the primary market, with
on-site work subject to scheduling and travel arrangements and remote services
available beyond the county. The founder has approved the service categories,
introductory pricing, and service boundaries for initial market testing.
[Business specification](business.md)

Provide a written scope and quote before work begins. Obtain customer
authorization before modifying a device or website. Protect customer
credentials and personal information. Quote travel, hardware, subscriptions,
and third-party costs separately. Use manual invoicing and payment. Prioritize
referrals and organic outreach, and expand as customer demand is demonstrated.

## Open founder decisions and operating blockers

| Area | Decision or confirmation needed |
| --- | --- |
| Detailed package scope | Define inclusions, exclusions, deliverables, and applicable rates for each package, including when service and visit rates overlap. Select the initial repair to promote using the approved pricing. |
| Travel and service radius | Define travel charges, the on-site radius within the county, and how travel and scheduling will be agreed. |
| Business registration and insurance | Confirm the applicable registration steps and the insurance coverage to obtain before taking on work that requires it. |
| Licensing requirements | Verify any licensing or related requirements before offering regulated physical installations. Electrical wiring and alarm installation remain outside current commitments. |
| Customer privacy and retention | Approve the intake privacy notice, who can access inquiry and customer information, how credentials are handled, and retention and deletion practices. |
| Domain and hosting | Confirm the canonical domain, registrar and DNS ownership, hosting account, and supported server runtime. |
| Monitored email | Confirm the verified sending domain and address, monitored recipient inbox, inbox owner, and fallback contact method. |
| Response commitments | Approve response hours, expected turnaround, and the handling of after-hours inquiries. Review the existing site's four-hour quote promise before public intake. |
| Invoicing and payment | Choose the provider or method, confirm who prepares and sends invoices, and agree payment terms and receipt recording. The workflow is manual. |
| Production deployment and validation | Confirm who can authorize and perform deployment and rollback. Approve the validation plan and controlled delivery check before public intake. |

## Email and inquiry handling

The current application reads the following environment variables.
`.env.example` lists them with blank values. Set values in local or host secret
configuration once the email setup is approved.

| Variable | Purpose |
| --- | --- |
| `RESEND_API_KEY` | Server-side Resend sending credential |
| `CONTACT_FROM_EMAIL` | Sending address on the approved, verified Resend domain |
| `CONTACT_EMAIL` | Monitored inbox for project and repair inquiries |

Use the loopback stub in the README for development. Before opening public
intake, authorize a controlled test of delivery and reply handling and publish
the approved privacy notice.

The route enforces a streamed 48 KiB body limit, checks browser origin when
present, and uses a honeypot. It allows 20 delivery attempts per minute per
running process. This cap resets on restart and applies independently to each
instance. Review host-level limits and monitoring before going live. Retries
of the same draft and content reuse a Resend idempotency key. Resend documents a
24-hour deduplication window. [Resend idempotency documentation](https://resend.com/docs/dashboard/emails/idempotency-keys)

## Host and release readiness

The public contact form needs a server runtime and HTTPS. If there is a reverse
proxy, verify that Next.js receives the public Host header and scheme for
same-origin submissions. When a release is authorized, run the README checks
from a clean checkout, review applicable framework advisories, and confirm
production metadata, indexing, and preview visibility for the approved domain.
Record the deployed commit and the host's tested procedure for restoring the
prior good deployment.

## First paid repair

Scope a repair using the approved quick-fix starting price and confirm the
specific quote and turnaround before work begins. Dry-run the path from
inquiry to written scope and quote, invoice, payment instructions, and receipt
recording. Review homepage copy, layout, and service presentation with the
architect and founder during WP03. The preserved hero and header revisions
remain available for that review.
