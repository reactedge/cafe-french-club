"use client";

import { Widget } from "@reactedge/listenintent";
import { WidgetComponent } from "@reactedge/listenintent/ssr";
import contract from "../contracts/listenintent/default.json";
import { widgetApiUrl } from "../runtime";
import WidgetHost from "../WidgetHost";

type Props = { correlationId?: string };

function mountListenIntent({ container, correlationId }: Props & { container: HTMLDivElement }) {
  const baseUrl = correlationId ? `${widgetApiUrl()}/journeys/${correlationId}` : widgetApiUrl();
  const runtime = { integrations: { listenintentApi: { baseUrl } } };
  Widget({ container, contract, runtime, bootstrap: undefined });
}

export default function ListenIntent({ correlationId }: Props) {
  return (
    <WidgetHost widget={mountListenIntent} options={{ correlationId }} readySelector=".exercise">
      <WidgetComponent contract={contract} />
    </WidgetHost>
  );
}
