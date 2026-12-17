---
name: reactedge
description: Integrate or troubleshoot ReactEdge npm widgets in the Café French Club Next.js frontend. Use for widget mounting, contract selection, SSR previews, shadow roots and hydration checks.
---

# ReactEdge widgets

Work from `nextjs-frontend`. Inspect the installed package version, exports, styles and actual first render. Check the relevant wrapper in `src/components` and the JSON in `src/app/reactedge/frenchtutor/contracts`. Preserve exported URLs. Fix invalid links in the data source.

## Choose a rendering path

- If `WidgetComponent` renders the content and handles interaction, use it directly as in `common/Usp.tsx`.
- If it renders only the preview, use it as the child of `WidgetHost`, as in `common/MegaMenu.tsx`.
- If the package only exports `Widget`, or its React export drops required data, render a named SSR child from the same contract and bootstrap data. CategoryFAQ 0.0.3 drops questions in `WidgetComponent`. Its native disclosures work before JavaScript loads. ContactUs keeps preview fields disabled until the interactive form replaces them. Keep Turnstile's target outside the preview.
- The generated `frenchtutor/ssr/*/output.json` files are unused by these wrappers. Avoid injecting stored HTML. Keep missing package declarations in `src/app/reactedge/types` and import exported styles before site overrides in `src/app/layout.tsx`. Shadow widgets supply their own styles.

## Mount an imperative widget

In a client wrapper, pass the server preview as children to `@/app/reactedge/WidgetHost`. Pass a mount callback that calls the package's `Widget` with its container, contract and any required bootstrap or runtime integrations. Keep private credentials on the server.

The package creates its React root. The host manages the handoff. It mounts once per container, observes the container or its open shadow root, and replaces the preview once `readySelector` matches. Choose a stable rendered element that also appears when data is unavailable. Avoid matching a temporary spinner. When switching instances, key the host or its parent by the instance so the package gets a fresh container. If a package provides an unmount API, account for it during cleanup.

## Verify

Run `pnpm run build` with `SITE_URL` and the relevant public integrations configured, then `node --test test/widget-ssr.test.mjs`. Extend coverage when adding a widget. Check the generated HTML outside script payloads. In a browser, check the preview with JavaScript disabled and then verify the interactive state with JavaScript enabled. Check for duplicate content, hydration warnings and stuck previews. Use mocked requests for submissions unless a live send is explicitly authorized.
