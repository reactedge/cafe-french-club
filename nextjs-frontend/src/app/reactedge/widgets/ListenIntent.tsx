"use client";

import { Widget } from "@reactedge/listenintent";
import { WidgetComponent } from "@reactedge/listenintent/ssr";
import contract from "../contracts/listenintent/default.json";
import { widgetApiUrl } from "../runtime";
import WidgetHost from "../WidgetHost";

function mountListenIntent({ container }: { container: HTMLDivElement }) {
  const runtime = { integrations: { listenintentApi: { baseUrl: widgetApiUrl() } } };
  Widget({ container, contract, runtime, bootstrap: undefined });
}

export default function ListenIntent() {
  return (
    <WidgetHost widget={mountListenIntent} options={{}} readySelector=".exercise">
      <WidgetComponent contract={contract} />
    </WidgetHost>
  );
}
