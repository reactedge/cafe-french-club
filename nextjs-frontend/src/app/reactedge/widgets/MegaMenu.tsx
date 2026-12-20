"use client";

import { WidgetComponent as MegaMenuSSR } from "@reactedge/megamenu/ssr";
import WidgetHost from "@/app/reactedge/WidgetHost";
import { Widget } from "@reactedge/megamenu";
import contract from "../contracts/megamenu/default.json";
import bootstrap from "../contracts/megamenu/data.json";

export default function MegaMenu() {
  return (
    <nav aria-label="Main navigation">
      <WidgetHost
        widget={Widget}
        options={{ contract, bootstrap }}
        readySelector=".megamenu"
      >
        <MegaMenuSSR contract={contract} bootstrap={bootstrap} />
      </WidgetHost>
    </nav>
  );
}
