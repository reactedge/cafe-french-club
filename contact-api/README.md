# Contact API

An Express and TypeScript service for the site's Contact us and Teach with us
forms. It can run alongside the Vocabulary API and binds to `127.0.0.1:8001` by
default. The Next.js relay uses `CONTACT_MESSAGE_SERVICE_URL=http://127.0.0.1:8001/send/message`.
The service follows the Cache Warmer Express structure. The router owns CORS,
the access middleware parses JSON submissions, and the controller calls the
contact model to validate and submit enquiries. [Cache Warmer template](https://github.com/reactedge/operational-intelligence/tree/main/cache-warmer)

## Run

```bash
cp .env.sample .env
npm ci
npm start
```

Set the values in `.env` before starting. The service needs Node.js 22 or later.

| Setting | Purpose |
| --- | --- |
| `PORT` | Loopback HTTP port, default `8001` |
| `FRONTEND_URL` | Comma-separated browser origins for CORS, including scheme and any port |
| `CONTACT_ALLOWED_ORIGINS` | Comma-separated widget hostnames, default `cafefrenchclub.co.uk` |
| `CLOUDFLARE_TURNSTILE_SECRET` | Turnstile secret for the widget site key |
| `CONTACT_TURNSTILE_REQUIRED` | Verification defaults to enabled. Set to `false` only for trusted local testing |
| `CONTACT_TRUST_RELAY_IP` | Enable the visitor IP from a trusted local Next.js relay |
| `BREVO_API_KEY` | Server-side API key for Brevo transactional email |
| `ADMIN_EMAIL` | Default recipient email address |
| `CONTACT_CATEGORY_RECIPIENTS` | Optional JSON map from category to recipient, such as `{"tutor-online":"tutors@example.com"}` |
| `OTEL_HOST`, `OTEL_SERVICE_NAME` | OpenTelemetry collector URL and service name |

For local forms, add the development hostname to `CONTACT_ALLOWED_ORIGINS`.
For a relay behind a trusted ingress, set the Next.js
`CONTACT_MESSAGE_CLIENT_IP_HEADER` to a header the ingress overwrites with one
visitor IP, and set `CONTACT_TRUST_RELAY_IP=true` in Express. Keep the Express
listener private. The service reads the relay IP header only on loopback
connections. When no visitor IP is forwarded, requests share the relay's
quota. Rate limits are kept in memory per process and reset on restart.

## API

| Method | Path | Result |
| --- | --- | --- |
| GET | `/status` | Returns `{"status":"ok"}` |
| POST | `/send/message` | Accepts the widget's JSON and returns `{"status":"ok"}` once Brevo accepts the email |

The POST expects `fields` with string values, a string `category`, a string
`origin` hostname, and `turnstileToken` as a string or `null`. The service
requires `name`, `email`, and `message`, strips markup from the name and
message, and applies the WordPress 2,000-byte limit to the cleaned message.
The category can be empty or one of the values used by the two site widgets.

The server checks the hostname against the allowlist and checks that Turnstile
verified the same hostname. It allows 20 requests per IP and hostname per
10-minute window. The service uses Brevo transactional template `1` and passes
`name`, `email`, `message`, `category`, and `origin` as template parameters.
Configure the sender and email content in Brevo. API acceptance can precede
final mailbox delivery. [Brevo transactional email API](https://developers.brevo.com/reference/send-transac-email)

### Test Turnstile from a local widget

For a widget served from `http://localhost:5173`, set its `data.endpoint` to
`http://127.0.0.1:8001/send/message`. Add `http://localhost:5173` to
`FRONTEND_URL` and `localhost` to `CONTACT_ALLOWED_ORIGINS`.

Use a Cloudflare development widget that authorises `localhost`. Configure
the browser with that widget's site key and the API with its matching
`CLOUDFLARE_TURNSTILE_SECRET`. Leave `CONTACT_TURNSTILE_REQUIRED=true`,
restart the API after changing the settings, and submit a fresh token with
`"origin": "localhost"`. Cloudflare's dummy keys report `example.com` on
successful verification, so use the real development widget to test the
API's hostname check. [Cloudflare testing docs](https://developers.cloudflare.com/turnstile/troubleshooting/testing/)

Check the POST response in the browser's Network tab. A `403` with
`reason: "cloudflare-rejected"` includes an `errors` array.

| Error code | What to check |
| --- | --- |
| `hostname-mismatch` | The hostname verified by Cloudflare must match the JSON `origin`. |
| `invalid-input-secret` | Check the development widget's secret in the API environment. |
| `invalid-input-response` | Check that the site key and secret belong to the same widget, then solve a fresh challenge. |
| `timeout-or-duplicate` | Reset the widget and submit a fresh token. |

A `502` with `reason: "cloudflare-unreachable"` also includes an `errors` array.
`siteverify-timeout` means the five-second deadline expired.
`siteverify-transport-error` means Node could not complete the request and may
include a DNS or TLS error code. `siteverify-http-<status>` gives the upstream
HTTP status, `siteverify-invalid-response` means the reply could not be parsed
as a Siteverify result, and `internal-error` comes from Cloudflare.

### Try it with curl

For these examples, add `localhost` to `CONTACT_ALLOWED_ORIGINS` and set
`BREVO_API_KEY` and `ADMIN_EMAIL` in `.env`. The JSON `origin` and its allowlist
use hostnames without a scheme or port. For a browser on port 5173, add
`http://localhost:5173` to `FRONTEND_URL` for CORS. Run
`CONTACT_TURNSTILE_REQUIRED=false npm start` for this local test so the requests
can use a null token.

This request sends a test email through Brevo and returns HTTP 200 with
`{"status":"ok"}` when Brevo accepts it.

```bash
curl --silent --show-error --include \
  --header 'Content-Type: application/json' \
  --data '{
    "fields": {
      "name": "Jane Smith",
      "email": "jane@example.com",
      "message": "This is a test enquiry."
    },
    "category": "availability",
    "turnstileToken": null,
    "origin": "localhost"
  }' \
  http://127.0.0.1:8001/send/message
```

This request leaves the message blank. It returns HTTP 400 with
`{"error":"Missing fields","reason":"missing-fields"}`.

```bash
curl --silent --show-error --include \
  --header 'Content-Type: application/json' \
  --data '{
    "fields": {
      "name": "Jane Smith",
      "email": "jane@example.com",
      "message": ""
    },
    "category": "availability",
    "turnstileToken": null,
    "origin": "localhost"
  }' \
  http://127.0.0.1:8001/send/message
```

Run `npm run typecheck` and `npm test` to verify the service.
