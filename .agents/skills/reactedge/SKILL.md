---
name: reactedge
description: Integrate, migrate or debug ReactEdge npm widgets in the Café French Club Next.js app. Use for Next.js adapter responsibilities, widget contracts, SSR, client mounting, runtime settings and shared styles.
---

# ReactEdge widget integration

Work from `nextjs-frontend`. Keep integration code under `src/app/reactedge/`. Pages and site components import wrappers from `@/app/reactedge/widgets` and supply site choices such as a level, variant or FAQ entity. Leave contract parsing and widget behaviour to the installed package.

## Map the previous Next.js adapter to the app

Inspect the installed version, exports, required integrations and actual initial render before choosing the integration. For a migration, compare with the original adapter version. This site used `@reactedge/nextjs-adapter@0.6.0`. Use the following equivalents for the features the site consumes.

| Adapter responsibility | Current implementation under src/app/reactedge |
| --- | --- |
| Registry, generated loaders and manifest lookup | Import the npm module in its wrapper. Select contracts explicitly from `frenchtutor/contracts` by a typed variant or level. Pass exported data unchanged. Fix bad URLs and duplicate IDs at the source. |
| Entity-specific bootstrap and server resource resolution | Select data in the server wrapper where possible. `widgets/CategoryFaq.tsx` sends only one page's questions to the client. Pass the same data to preview and widget. |
| SSR HTML and hydration | Expose views through `ssr/index.ts`. Put custom JSX in `ssr/<WidgetName>SSR.tsx` and pass typed data from the wrapper. Re-export existing package views when available. The old `frenchtutor/ssr` output files and adapter API routes are unused. Avoid raw HTML injection. |
| Provider and getRuntime | Define public integration settings in `runtime.ts` with static Next.js environment references. Pass only the integrations required by the widget. Keep credentials and proxy logic on the server. |
| Package styles and shadow CSS | Import package CSS before overrides in `styles.css`, loaded once by the layout. SellerFinder and VocabularyTrainer install their own shadow styles. |
| WidgetClient, instance keys and mount switch | Use `WidgetHost.tsx` for packages with imperative mounts. Key the host or parent when a variant changes. Use `?reactedge_mount=0` to inspect previews without these mounts. |
| Widget-specific DOM targets | Keep the Turnstile container outside the replaceable ContactUs preview. Preserve form verification and the existing submission endpoint. |

## Choose the rendering path

- When `WidgetComponent` renders and handles interaction, use it as the shared view as in `widgets/Usp.tsx`. React manages hydration. The imperative mount switch does not affect this path.
- When the export only renders a preview, place it inside `WidgetHost` as in `widgets/MegaMenu.tsx`.
- When the package only exports `Widget`, or its React export ignores bootstrap, provide a named SSR child. CategoryFAQ 0.0.3 needs native disclosures. ContactUs needs disabled preview fields. Preserve a usable fallback for missing Maps or vocabulary configuration.

Pass `widget={Widget}`, typed `options` containing the contract and applicable bootstrap and runtime, and a `readySelector` to the host. The host supplies the container, mounts once, and watches the container or its open shadow root. Choose a stable first element present even when data is unavailable. The package creates its own React root. A preview with different markup must be replaced, not hydrated as that root. If a package gains an unmount API, account for it during cleanup.

Keep package-specific namespaces, selectors and missing declarations in the integration directory. Declare only the consumed API under `types/`. Prefer a shared package export when one becomes available. Check for an existing shared implementation before adding another observer, runtime provider, stylesheet loader or mount helper.

## Verify

Run `pnpm run build` with `SITE_URL` and the relevant public settings, then `node --test test/widget-ssr.test.mjs`. Check the HTML outside script payloads. Test normal interaction, JavaScript disabled and the preview switch. Check for duplicate content, hydration warnings and stuck previews. Mock submissions unless a live send is explicitly authorized.
