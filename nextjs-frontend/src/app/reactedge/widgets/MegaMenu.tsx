"use client";

import WidgetHost from "@/app/reactedge/WidgetHost";
import { Widget, WidgetComponent } from "@reactedge/megamenu";
import contract from "@/app/reactedge/frenchtutor/contracts/megamenu/default.json";
import bootstrap from "@/app/reactedge/frenchtutor/contracts/megamenu/data.json";

export default function MegaMenu() {
  return (
    <nav aria-label="Main navigation">
      <WidgetHost
        widget={Widget}
        options={{ contract, bootstrap }}
        readySelector=".megamenu"
      >
        <WidgetComponent contract={contract} bootstrap={bootstrap} />
      </WidgetHost>
    </nav>
  );
}
