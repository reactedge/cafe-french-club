"use client";

import WidgetHost from "@/app/reactedge/WidgetHost";
import { Widget, WidgetComponent, type MenuItem } from "@reactedge/megamenu";
import contract from "@/app/reactedge/frenchtutor/contracts/megamenu/default.json";
import items from "@/app/reactedge/frenchtutor/contracts/megamenu/data.json";

function prepareItem(item: MenuItem): MenuItem {
  // Two lesson links share an ID in the store export. Keep sibling keys unique.
  return {
    ...item,
    id: `${item.id}:${item.url}`,
    children: item.children.map(prepareItem),
  };
}

const bootstrap = items.map(prepareItem);

export default function MegaMenu() {
  return (
    <nav aria-label="Main navigation">
      <WidgetHost
        mount={(container) => Widget({ container, contract, bootstrap })}
        readySelector=".megamenu"
      >
        <WidgetComponent contract={contract} bootstrap={bootstrap} />
      </WidgetHost>
    </nav>
  );
}
