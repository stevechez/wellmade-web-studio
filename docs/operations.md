# Wellmade Studio operations

## Email and inquiry handling

Copy the variable names from `.env.example` into local or host secret
configuration when there is an approved email setup.

| Variable | Purpose |
| --- | --- |
| `RESEND_API_KEY` | Server-side Resend sending credential |
| `CONTACT_FROM_EMAIL` | Sending address on the approved, verified Resend domain |
| `CONTACT_EMAIL` | Inbox monitored for project and repair inquiries |

Use the loopback stub in the README for development. Before accepting public
inquiries, confirm the sender and the inbox owner, and authorize a controlled
test of delivery and reply handling. Confirm the reply cadence, fallback contact
method, and retention practice. Publish the approved privacy notice before
opening public intake.

The route enforces a streamed 48 KiB body limit, checks browser origin when
present, and uses a honeypot. It allows 20 delivery attempts per minute per
running process. This cap resets on restart and applies independently to each
instance. Review host-level limits and monitoring before going live. Retries
of the same draft and content reuse a Resend idempotency key. Resend documents a
24-hour deduplication window. [Resend idempotency documentation](https://resend.com/docs/dashboard/emails/idempotency-keys)

## Host and release readiness

Confirm the intended hosting account, runtime, domain and DNS owner, and
deployment owner. The contact route needs a server runtime and HTTPS for the
public form. If there is a reverse proxy, verify that Next.js receives the public Host header and scheme for same-origin
form submissions. Run the README checks from a clean
checkout and review applicable framework advisories. Record the deployed commit
and the host's tested procedure for restoring the prior good deployment.
Confirm production metadata, indexing, and preview visibility once the
canonical domain is approved.

## First paid repair

The founder still needs to approve the repair offer, price, scope, response
promise, and turnaround. Confirm the quote and invoice owners, payment method
and due date, and how receipt is recorded. Dry-run the existing path from
inquiry through a written scope and quote, invoice, payment instructions, and
receipt. The broader saved hero and header revisions are pending commercial
review.
