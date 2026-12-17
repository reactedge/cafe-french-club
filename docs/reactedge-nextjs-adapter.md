# ReactEdge in Café French Club

The site imports six widgets directly from npm. Rebuild the frontend
after editing their JSON contracts under `nextjs-frontend/src/app/reactedge/frenchtutor/contracts`.

- `@reactedge/categoryfaq` uses the questions in `categoryfaq/categories`.
  Pass them as `bootstrap` to `Widget`. Version 0.0.3 drops them in `WidgetComponent`.
- `@reactedge/contactus` reads `contactus/default.json` for the contact form and
  `contactus/becometutor.json` for tutor applications. Both use `/api/send/message`.
- `@reactedge/megamenu` mounts the interactive menu with `Widget`. It reads
  settings from `megamenu/default.json` and links from `megamenu/data.json`.
- `@reactedge/sellerfinder` uses `sellerfinder/default.json` for the map and
  the built-in tutor list. Set `NEXT_PUBLIC_GOOGLE_API_KEY` before building.
- `@reactedge/vocabularytrainer` mounts in a shadow root with its own styles.
  The four instances below use JSON files in `vocabularytrainer`.
- The header imports `WidgetComponent` directly from `@reactedge/usp` in
`nextjs-frontend/src/app/reactedge/widgets/Usp.tsx`. The layout imports the
package stylesheet before the site overrides. Edit the slides and timing in
`nextjs-frontend/src/app/reactedge/frenchtutor/contracts/usp/default.json` and rebuild the frontend.

## Integration boundary

Pages import wrappers from `@/app/reactedge/widgets`. The wrappers select contracts
and previews. `runtime.ts` supplies public integrations and `styles.css` collects
widget styles. Use `?reactedge_mount=0` to inspect the previews of widgets
mounted by `WidgetHost`. USP remains a regular React component.

A future shared adapter could own mounting, readiness, runtime injection and
preview selection. Each widget package is the best place for its markup and
CSS namespace because both change with the release. The site should keep
control of content, instance selection and public configuration.

## Initial HTML

USP renders directly with its React component. MegaMenu uses its package
preview. The site renders FAQ disclosures, contact fields, the tutor list and
vocabulary previews from the contracts. Each lesson also has a sample
translation in `VocabularyTrainer.tsx` that works without JavaScript.

The previews use the contracts directly. The generated JSON files under
`frenchtutor/ssr/` are unused. MegaMenu passes URLs through unchanged.
Use site-relative paths for internal links in the exported menu data.

`src/app/reactedge/WidgetHost.tsx` keeps the preview visible until the interactive package renders
its content. Contact fields stay disabled in the preview because sending
requires client-side verification. Maps and timed games also need JavaScript.

After a production build, run `node --test test/widget-ssr.test.mjs` from
`nextjs-frontend` to check the generated HTML for all six widgets.

## Vocabulary trainer instances

| Page | Instance | Contract | Word source |
| --- | --- | --- | --- |
| Home | random (default) | random.json | Visitor selects a level |
| Lessons | beginner | beginner.json | v1 |
| Lessons | intermediate | intermediate.json | v3 |
| Lessons | advanced | advanced.json | v4 |

The trainer component
reads `NEXT_PUBLIC_VOCABULARY_URL` at build time. Use an address the visitor's
browser can reach and allow the site origin in the vocabulary API's
`FRONTEND_URL`. Contact forms use `NEXT_PUBLIC_CLOUDFLARE_KEY`.

## Run and verify locally

From the repository root, start the vocabulary service in one terminal.

```sh
cd vocabulary-api
npm ci
FRONTEND_URL=http://localhost:3000 npm start
```

In another terminal, build and run the site.

```sh
cd nextjs-frontend
export SITE_URL=http://localhost:3000
export NEXT_PUBLIC_VOCABULARY_URL=http://localhost:8000
pnpm install --frozen-lockfile
pnpm build
pnpm start
```

1. On `/`, choose a level and confirm `/word-route-multi-levels` returns 200.
2. On `/lessons`, check the three `/word-route-per-level` requests against the versions above.
3. In each trainer, reveal a translation and select “I knew it”. Check that the counter advances to card 2.
4. Check the browser console for hydration errors. Verify the menu, carousel,
   FAQ and both forms on `/contact` and `/teach-with-us` where applicable.

## Deployment

The frontend sync includes `src/app/reactedge/` with the Next.js source.
Next.js bundles imported JSON during the build. The files under this folder
do not define HTTP routes. No separate ReactEdge transfer is required.
