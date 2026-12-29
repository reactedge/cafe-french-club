"use client";

import { useEffect, useImperativeHandle, useState, type Ref } from "react";
import { hasAnalyticsConsent } from "@/components/AnalyticsConsent";
import { Widget } from "@reactedge/listenintent";
import { WidgetComponent } from "@reactedge/listenintent/ssr";
import contract from "../contracts/listenintent/default.json";
import { widgetApiUrl } from "../runtime";
import WidgetHost from "../WidgetHost";

function mountListenIntent({ container }: { container: HTMLDivElement }) {
  const runtime = { integrations: { listenintentApi: { baseUrl: widgetApiUrl() } } };
  Widget({ container, contract, runtime, bootstrap: undefined });
}

export default function ListenIntent({ visible, exitRef }: { visible: boolean; exitRef: Ref<() => void> }) {
  const [host, setHost] = useState<HTMLDivElement | null>(null);

  // Exit is explicit even when the game is already paused behind the introduction.
  useImperativeHandle(exitRef, () => () => {
    if (hasAnalyticsConsent()) host?.dispatchEvent(new Event("game-exit"));
  }, [host]);

  // The widget binds visibility listeners when its exercise renders.
  useEffect(() => {
    if (!host || !visible || !hasAnalyticsConsent()) return;
    host.dispatchEvent(new Event("game-seen"));
    return () => {
      if (hasAnalyticsConsent()) host.dispatchEvent(new Event("game-hidden"));
    };
  }, [host, visible]);

  return (
    <WidgetHost widget={mountListenIntent} options={{}} readySelector=".exercise" onReady={setHost}>
      <WidgetComponent contract={contract} />
    </WidgetHost>
  );
}
