"use client";

import WidgetHost from "./WidgetHost";
import { Widget, WidgetComponent, type MenuItem } from "@reactedge/megamenu";
import contract from "../../../../reactedge/frenchtutor/contracts/megamenu/default.json";
import items from "../../../../reactedge/frenchtutor/contracts/megamenu/data.json";

function prepareItem(item: MenuItem): MenuItem {
  // The store export contains local URLs and reuses an ID for two lesson links.
  const url = item.url.replace(/^http:\/\/localhost:3000\//, "/");
  return {
    ...item,
    id: `${item.id}:${url}`,
    url,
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
