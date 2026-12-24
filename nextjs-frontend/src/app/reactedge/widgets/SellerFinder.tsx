"use client";

import { WidgetComponent as SellerFinderSSR } from "@reactedge/sellerfinder/ssr";
import { Widget } from "@reactedge/sellerfinder";
import contract from "../contracts/sellerfinder/default.json";
import { mapRuntime } from "../runtime";
import WidgetHost from "@/app/reactedge/WidgetHost";

export default function SellerFinder() {
  if (!mapRuntime) return <p role="status">The tutor directory is currently unavailable.</p>;

  return (
    <WidgetHost
      readySelector='.sellerSearchForm, [role="alert"], p[role="status"]'
      widget={Widget}
      options={{ contract, runtime: mapRuntime }}
    >
      <SellerFinderSSR contract={contract} />
      <noscript>Enable JavaScript to search for tutors.</noscript>
    </WidgetHost>
  );
}
