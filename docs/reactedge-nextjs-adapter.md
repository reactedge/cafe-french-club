# ReactEdge in Café French Club

The site imports eight widgets directly from npm. Rebuild the frontend
after editing their JSON contracts under `nextjs-frontend/src/app/reactedge/contracts`.

- `@reactedge/categoryfaq` uses the questions in `categoryfaq/categories`.
  Pass them as `bootstrap` to both `WidgetComponent` and `Widget`.
- `@reactedge/contactus` reads `contactus/default.json` for the contact form and
  `contactus/becometutor.json` for tutor applications. Both submit directly to
  `https://contact.reactedge.net/service/send/message`.
- `@reactedge/listenintent` mounts on the first card reveal. The host supplies
  the evaluation and journey URLs in `listenintentApi` and sends
  `game-seen`, `game-hidden` and `game-exit` to the ready widget container with analytics consent. Back pauses the journey.
  Exit ends it before the card unmounts. Withdrawing consent reloads the page.
  The widget sends journey events and evaluation IDs through the Next.js proxy.
  The temporary archive in `nextjs-frontend/vendor` was built from
  [widget-listenintent 6982caf](https://github.com/reactedge/widget-listenintent/commit/6982caf2a10bfab8c749b981bf6ac9932d8a8437)
  with `npm run build:package` and `npm pack ./dist/npm`. Replace the file
  dependency and both lockfile entries when a registry release includes journey
  tracking. Verify with the [browser test](../listenintent-api/README.md#browser-verification).
- `@reactedge/megamenu` mounts the interactive menu with `Widget`. It reads
  settings from `megamenu/default.json` and links from `megamenu/data.json`.
- `@reactedge/puzzleoftheday` loads a French idiom for the visitor’s local date.
- `@reactedge/sellerfinder` reads map settings and translations from
  `sellerfinder/default.json`. Set `NEXT_PUBLIC_GOOGLE_API_KEY` and
  `NEXT_PUBLIC_SELLERFINDER_URL` before building. The widget requests the
  configured URL directly from the browser. Use a same-origin path or a
  public HTTPS endpoint that allows the site's origin through CORS.
  Rebuild after changing either value. Both values are public.
  For local development, set the URL to
  `http://127.0.0.1:8100/members?directory=tutors` and allow
  `http://localhost:3000` in the members API's CORS settings.
  The Members API must accept the directory ID and return a JSON array
  of published tutors. Return `[]` when no tutors are listed. Failed requests
  offer a retry. The site contains no fallback profiles.
- `@reactedge/vocabularytrainer` mounts in a shadow root with its own styles.
  The four instances below use JSON files in `vocabularytrainer`.
- USP uses the package's `WidgetComponent` for both rendering and interaction.
  Edit the slides and timing in `usp/default.json` and rebuild the frontend.

## Integration boundary

Pages import wrappers from `@/app/reactedge/widgets`. The wrappers select contracts
and previews. `runtime.ts` supplies public integrations and `styles.css` collects
widget styles. Use `?reactedge_mount=0` to inspect the previews of widgets
mounted by `WidgetHost`. USP remains a regular React component.

## Initial HTML

Each wrapper imports `WidgetComponent` directly from its package’s `/ssr` entry point.
The packages supply markup and TypeScript declarations. Wrappers select
contracts and pass site content such as the tutor list label, lesson links
and sample translations. The SellerFinder and VocabularyTrainer preview
files are registered as Tailwind sources in `src/app/globals.css`.
The wrappers handle client mounting.

The previews use the contracts directly. MegaMenu passes URLs through unchanged.
Use site-relative paths for internal links in the exported menu data.

`src/app/reactedge/WidgetHost.tsx` keeps the preview visible until the interactive package renders
its content. Contact fields stay disabled in the preview because sending
requires client-side verification. Maps and timed games also need JavaScript.

After a production build, run `node --test test/widget-ssr.test.mjs` from
`nextjs-frontend` to check the generated HTML for all eight widgets.

## Vocabulary trainer instances

| Page | Instance | Contract | Word source |
| --- | --- | --- | --- |
| Home | random (default) | random.json | Visitor selects a level |
| Lessons | beginner | beginner.json | v1 |
| Lessons | intermediate | intermediate.json | v3 |
| Lessons | advanced | advanced.json | v4 |

## Same-origin API requests

The puzzle and vocabulary widgets use these Next.js rewrites.

| Website path | Local service |
| --- | --- |
| `/api/puzzle` | `http://127.0.0.1:8101/puzzle` |
| `/api/word-route-per-level` | `http://127.0.0.1:8000/word-route-per-level` |
| `/api/word-route-multi-levels` | `http://127.0.0.1:8000/word-route-multi-levels` |

Queries pass through unchanged. These website paths are publicly accessible.
The services listen on loopback. No separate public API domains are required.
For local port conflicts, match the service’s `PORT` to `VOCABULARY_API_PORT` or
`PUZZLE_API_PORT` when starting or building Next.js. The release checks use the default ports.

Contact forms use `NEXT_PUBLIC_CLOUDFLARE_KEY` and the public shared HTTPS
Contact API, not these loopback rewrites. See the [frontend README](../nextjs-frontend/README.md#contact-form-submissions)
for the required consumer settings, delivery routing and legacy relay retirement checks.

## Run and verify locally

Start each API in its own terminal from the repository root.

```sh
cd vocabulary-api
npm ci
npm start
```

```sh
cd puzzleoftheday-api
npm ci
npm start
```

In another terminal, build and run the site.

```sh
cd nextjs-frontend
export SITE_URL=http://localhost:3000
pnpm install --frozen-lockfile
pnpm build
pnpm start
```

1. On `/`, choose a level and confirm `/api/word-route-multi-levels` returns 200.
2. On `/lessons`, check the three `/api/word-route-per-level` requests against the versions above.
3. In each trainer, reveal a translation and select “I knew it”. Check that the counter advances to card 2.
4. On `/`, check that `/api/puzzle?date=YYYY-MM-DD` loads and try an answer.
5. Check the browser console for hydration errors. Verify the menu, carousel,
   FAQ and both forms on `/contact` and `/teach-with-us` where applicable.
   Mock contact submissions locally; do not send test email without approval.

## Deployment

The frontend sync includes `src/app/reactedge/` with the Next.js source.
Next.js bundles imported JSON during the build. The files under this folder
do not define HTTP routes. No separate ReactEdge transfer is required.
