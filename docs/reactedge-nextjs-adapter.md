# ReactEdge in Café French Club

The site uses `@reactedge/nextjs-adapter@0.6.0` for the menu, USP carousel,
FAQ, tutor finder and VocabularyTrainer. This version already exports
`Vocabularytrainer` and resolves the four instances below.

The two enquiry forms import `@reactedge/contactus@0.3.7` directly through
`src/components/ContactUs.tsx`. The contact page uses `contactus/default.json`
and tutor applications use `contactus/becometutor.json` under
`reactedge/frenchtutor/contracts/`. Both post to `/api/send/message`.

## Review the migration

Start with `nextjs-frontend/next.config.ts` and `src/app/layout.tsx` inside
the frontend. The config sets the default store before importing the loader
generator. Turbopack uses the generated aliases to load each widget on demand.
The layout provides browser integrations through `ReactEdgeProvider`.

Pages import components from the adapter. The existing manifest, SSR and
stylesheet routes use its server readers. This replaces the local widget
dependencies, client wrappers, hooks and resource readers.

| Page | Instance | Manifest | Word source |
| --- | --- | --- | --- |
| Home | random (default) | vocabularytrainer | Visitor selects a level |
| Lessons | beginner | vocabularybeginnertrainer | v1 |
| Lessons | intermediate | vocabularyintermediatetrainer | v3 |
| Lessons | advanced | vocabularyadvancedtrainer | v4 |

All four manifests select the same `vocabularytrainer` bundle. The provider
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

## Refresh a release

The deployment workflow reads `reactedge/frenchtutor/manifests` and syncs
each instance's SSR output plus the corresponding release and store files.
It checks for `release/source/<widget>/index.js` before transfer. Keep the
store registry, manifests, release modules and public CSS in sync. Rebuild
after adding a widget so the generated `.reactedge/loaders.js` includes it.

The browser IIFE alone cannot supply the adapter's named `Widget` export.
Generate the ES module from the matching widget revision with its
`vite.npm.config.ts`. For USP and VocabularyTrainer, copy the resulting
`index.js` directly. For megamenu and categoryfaq, save it as
`widget.js` and preserve the small `index.js` wrapper. These widgets render
different markup for their static preview and initial interactive view.
The wrappers pass `hydrate: false` so React replaces the preview on mount.
Revisit this workaround when those render paths match.
