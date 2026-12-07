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

The Contact us and Teach with us widgets submit JSON to `POST /api/send/message`.
Set `CONTACT_MESSAGE_SERVICE_URL` in the Next.js server environment to the full
URL of the service that accepts submissions. For the local [Contact API](../contact-api/README.md),
use `http://127.0.0.1:8001/send/message`. The route checks the JSON shape,
normalises the form text and forwards `fields`, `category`, `turnstileToken`
and `origin`. The receiving service validates the form and Turnstile token,
treats `origin` as client input, and sends the email. A successful upstream
response returns HTTP 204 to the widget.

For a widget hosted on a different origin, set its `data.endpoint` to the
absolute Next.js endpoint URL and set `CONTACT_MESSAGE_ALLOWED_ORIGIN` in
Next.js to the exact page origin, such as `https://www.example.com`. This
enables the JSON POST and its OPTIONS preflight for that origin.

To rate-limit each visitor behind the relay, set `CONTACT_MESSAGE_CLIENT_IP_HEADER`
to the single-IP header overwritten by your trusted ingress, and enable
`CONTACT_TRUST_RELAY_IP` in the local Contact API. Keep the Express service
private when trusting this header. Without this configuration, requests from
the relay share its IP-based quota.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
