# Wellmade Studio

A small web studio site for website projects, repairs, and ongoing support. The
homepage and contact page are served by Next.js. The contact form sends project
and repair inquiries through the server-side `POST /api/contact` route.

## Local setup

Use Node.js 24.23.0 and pnpm 10.28.0. The Node version is recorded in
`.nvmrc` and the pnpm version in `package.json`. An existing version manager can
activate these versions for this checkout.

```sh
node --version
pnpm --version
pnpm install --frozen-lockfile
pnpm dev
```

Open http://localhost:3000. The homepage is in `src/app/page.tsx` and the
inquiry form is in `src/app/contact/page.tsx`. Use `/contact?intent=fix` for a
repair and `/contact?intent=project` for a project. The old `?type=fix` URL
remains usable.

## Validation

```sh
pnpm lint --max-warnings=0
pnpm exec next typegen
pnpm exec tsc --noEmit --incremental false
pnpm build
node scripts/check-contact.mjs
```

The contact check starts the production build and a stub email service on
loopback addresses with synthetic configuration. It verifies inquiry routing,
validation, provider success and failure, duplicate protection, and abuse
limits. It assigns temporary loopback ports and works with no local credentials.

For browser verification, run `pnpm start --hostname 127.0.0.1`, open the local
URL, and check both pages at 320, 390, 768, 820, 1024, and 1440 CSS pixels.
Check the skip link, focus indicators, link destinations, form intent, and
reduced-motion settings. A local server with empty email configuration displays
an unavailable message on a valid submission.

See [operations](docs/operations.md) for email configuration, release checks,
and unresolved business decisions.
