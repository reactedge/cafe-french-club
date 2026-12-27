This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Contact form submissions

The Contact us and Teach with us widgets submit JSON directly from the browser to
`https://contact.reactedge.net/service/send/message`. Their contracts contain
the endpoint; no Next.js proxy is involved in new submissions.

Set `NEXT_PUBLIC_CLOUDFLARE_KEY` to the public site key before building. Keep
the matching Turnstile secret, Brevo API key, delivery addresses and template
configuration server-side in the [shared Contact API](https://github.com/reactedge/py-api-contact),
never in the frontend.

Before releasing the frontend:

- Configure a consumer for each hostname that serves the site
  (`cafefrenchclub.co.uk` and `www.cafefrenchclub.co.uk` if both serve pages).
  The corresponding origin must be the exact HTTPS URL.
- Allow the combined categories: `""`, `one-to-one`, `group`,
  `availability`, `general`, `tutor-online`, `tutor-in-person`,
  `tutor-both`, `tutor-unsure`. The widget allows an unselected reason.
- Preserve the existing Brevo sender, default recipient, category recipient
  overrides and template ID (the legacy implementation uses template 1).
- Verify CORS preflights for each served origin, then check both forms in a
  browser with an authorised test recipient. HTTP 200 confirms acceptance,
  not delivery to the mailbox.

For local development, mock submissions or temporarily use a local Contact API
endpoint in both contracts with a configured local consumer and test Turnstile
credentials. Do not send development test mail to production. Keep the shared
public endpoint in the committed contracts.

The legacy `/api/send/message` relay is temporarily retained for existing
clients and rollback. Its `CONTACT_MESSAGE_SERVICE_URL` and optional
`NEXT_PUBLIC_CONTACT_MESSAGE_ALLOWED_ORIGIN` settings should not be removed
until access logs and consumer configuration confirm there are no remaining
callers. The legacy API is no longer deployed by the frontend release; its
standalone workflow is retained for explicitly authorised maintenance. Do not
stop that service as part of this migration.

Run the dependency-free contract regression test from this directory:

```sh
node --test --test-name-pattern="both enquiry contracts" test/widget-ssr.test.mjs
```

After a production build, run the full SSR suite:

```sh
node --test test/widget-ssr.test.mjs
```

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
