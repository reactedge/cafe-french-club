"use client";

import { SellerFinderSSR } from "../ssr";
import { Widget } from "@reactedge/sellerfinder";
import contract from "@/app/reactedge/frenchtutor/contracts/sellerfinder/default.json";
import { mapRuntime } from "../runtime";
import WidgetHost from "@/app/reactedge/WidgetHost";

export default function SellerFinder() {
  const preview = <SellerFinderSSR label="French tutors" data={contract.data} />;
  if (!mapRuntime) return preview;

  return (
    <WidgetHost
      readySelector=".sellerSearchForm"
      widget={Widget}
      options={{ contract, runtime: mapRuntime }}
    >
      {preview}
    </WidgetHost>
  );
}
