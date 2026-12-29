# Listen Intent API

The Express service adapted from [reactedge/api-listenintent](https://github.com/reactedge/api-listenintent/tree/86d2c0cacb35f4149a51a58374eb577d31dadc07) sends the French story and learner response to OpenAI Chat
Completions together. It asks for the main difficulties in the story, a verdict
based on the selected level and short feedback in French. Avoid entering
personal information. Model feedback may vary.

## Run locally

From `listenintent-api` with Node.js 22, run `npm ci` and
`cp -n .env.sample .env`. Set `OPENAI_API_KEY` in the server's `.env` and
run `npm start`. Keep this secret out of the browser and the widget contract.
`OPENAI_MODEL` defaults to `gpt-4o-mini` and must support JSON mode.

The server listens on 127.0.0.1 with `PORT` defaulting to 8035. The frontend
forwards evaluation requests to this service. If you change the port,
set `LISTENINTENT_API_PORT` to match before starting or building Next.js.
For direct cross-origin clients, set `FRONTEND_URL` to a comma-separated
list of allowed browser origins. It defaults to `http://localhost:3000`.

## Deployment

Set `OPENAI_API_KEY` in `/var/www/french-tutor/listenintent-api/.env` on the
deployment server before publishing. The release workflow preserves this file,
starts or restarts the service with PM2 and checks its status without calling
OpenAI. The service limits journey events to 300 per minute and other requests to 30 per minute per connecting IP.
Proxied users share the loopback limit. Configure spending limits and access
controls at the public gateway before enabling paid feedback.

## Endpoints

`GET /listenintent/status` returns `{"status":"ok"}` when the service is running.
It does not call OpenAI.

`POST /v1/listenintent/evaluate` expects JSON like the following.

```json
{
  "level": "advanced",
  "story": "Luc prépare son exposé.\nPersonne ne l’écoute.\nIl se tait.",
  "answer": "Que ressens-tu quand les autres discutent ?"
}
```

Use `beginner` for the text of the chosen difficulty, `intermediate` for a free
description or `advanced` for an exploratory response without advice. A story
must have 3–5 nonempty lines and at most 1200 characters. Answers are limited
to 600 characters. A successful response includes `painPoints` (1–3 French
strings), `feedback` (French text) and `accepted` (boolean). Invalid fields return
422, a missing API key returns 503 and provider or output errors return 502.
The provider request times out after 20 seconds.

Run `npm test` for HTTP tests with a mocked provider and `npm run typecheck`
for strict TypeScript checks. The tests verify that [capability.json](capability.json)
maps each documented behavior to its tests and covers every registered API test.

## Observing evaluations

Set `OTEL_HOST` to the collector base URL (default `http://localhost:4318`).
The service exports traces to `/v1/traces`. Filter by `OTEL_SERVICE_NAME`
(default `reactedge-listenintent`) to find these spans.

- `listenintent.evaluate` records the valid level, duration and outcome
  (`accepted`, `rejected` or `error`). On errors, `error.type` identifies
  `invalid_input`, `missing_key` or `provider_error`.
- `listenintent.provider` is a child span for each provider call. It records
  the model, duration, status and input and output token counts when available.

These spans omit stories, answers, prompts, provider responses and credentials.

## Learning journeys

With analytics consent, the first `game-seen` starts a journey. The widget
keeps one journey ID in memory and sends it as `correlationId` on journey
events and evaluations. Back pauses the journey and Resume continues it.
Explicit Exit ends it. The next Play or a page reload starts a fresh journey.
Without consent, omit journey events and `correlationId` from evaluations.

### Measuring engagement

Count distinct `correlation.id` values for each `journey.event` below. Use
`revealed` as the denominator for engagement rates. Follow the same IDs across
the reporting window so that retries and subsequent stories count only once.

| Question | Event | Span |
| --- | --- | --- |
| How many journeys began? | `revealed` | `listenintent.journey` |
| How many reached a first interaction? | `started` | `listenintent.journey` |
| How many reached submission? | `submitted` | `listenintent.journey` |
| Which journeys had at least one accepted answer? | `completed` | `listenintent.evaluate` |
| Which journeys explicitly ended without playing? | `exited_unplayed` | `listenintent.journey` |
| Which ended after interaction but before submission? | `exited_before_submission` | `listenintent.journey` |
| Which ended after a submission? | `exited_after_submission` | `listenintent.journey` |

A learner can have multiple journeys. Success is a milestone. The API marks
each accepted evaluation with the ID supplied by the client.
A subsequent rejection or error does not undo an earlier success. Filter
`evaluation.outcome` to distinguish rejected answers from service failures.

A missing exit event does not establish abandonment. Sort milestones by
`journey.sequence` to see level and story changes, pauses and submissions in order.

`POST /v1/listenintent/journey` accepts only a UUIDv4 `correlationId`, a positive
integer `sequence` and an allowed `event` name. It returns 204 or 422. Events
are best effort and do not determine the evaluation result.

`POST /v1/listenintent/evaluate` accepts two optional UUIDv4 query parameters.
Use `correlationId` to find the journey through `correlation.id`. Generate a
fresh `evaluationId` for each submission and reuse it for retries. The API
records it as `evaluation.id` on `listenintent.evaluate` even when there is
no journey. Within a journey, count distinct `evaluation.id` values to
distinguish new submissions from retries.

Malformed or repeated identifiers return HTTP 422 before evaluation. Keep
both IDs out of the exercise body. The API sends neither ID to the provider.

### Browser verification

In `nextjs-frontend`, run `pnpm exec playwright install chromium`, then
`LISTENINTENT_API_PORT=18035 pnpm build` and
`pnpm start -H 127.0.0.1 -p 13035`. In a second terminal in that directory,
run `node --test e2e/listenintent.browser.mjs`. The test serves mock responses
on port 18035 and exercises the real widget through the production proxy.
