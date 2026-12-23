# Puzzle of the Day API

Run `npm ci` and `npm start` in this directory. The API listens on
`http://127.0.0.1:8101` by default. The website forwards `/api/puzzle` to this
service through Next.js. The widget uses the website’s own `/api` base URL.

`GET /status` returns `{"status":"ok"}`. The widget supplies the visitor's
local calendar date to `GET /puzzle?date=YYYY-MM-DD`. For example,
`GET /puzzle?date=2026-12-23` returns

```json
{
  "lines": ["Coûter les yeux", "de la tête"],
  "choices": {
    "A": "To look expensive",
    "B": "To be a bargain",
    "C": "To cost a fortune"
  },
  "correct": "C",
  "feedback": "Bravo! “Coûter les yeux de la tête” means “to cost a fortune”."
}
```

Missing, repeated or invalid dates return HTTP 400 with
`{"error":{"code":"invalid_date"}}`. The fourteen idioms in
`src/model/puzzle.ts` repeat every fourteen days. Answer positions rotate each day.
The widget checks the chosen letter against `correct` and shows the supplied
feedback when the answer matches.

Set `PORT` to change the local port. `FRONTEND_URL` accepts a comma-separated
list of allowed browser origins and defaults to `http://localhost:5173`.
The two routes share a per-IP limit of 100 requests per minute in each process.
Configure OpenTelemetry using `OTEL_HOST` and `OTEL_SERVICE_NAME` as shown
in `.env.sample`.

Run `npm run typecheck` and `npm test` to verify the service.
