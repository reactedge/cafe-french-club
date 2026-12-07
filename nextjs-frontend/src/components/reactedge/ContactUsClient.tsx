"use client";

import { useEffect, useRef } from "react";
import { Widget as ContactUsWidget } from "@reactedge/widget-contactus";
import { useWidgetManifest } from "@/reactedge/hooks/useWidgetManifest";
import { useReactEdgeRuntimeConfig } from "@/reactedge/hooks/useReactEdgeRuntimeConfig";
import { isWidgetMountDisabled } from "@/reactedge/isWidgetMountDisabled";

type Props = {
    widgetInstance: string;
    ssrHtml: string;
    bootstrap?: unknown;
};

export function ContactUsClient({
    widgetInstance,
    ssrHtml,
    bootstrap,
}: Props) {
    const widgetRef = useRef<HTMLDivElement>(null);
    const manifest = useWidgetManifest(widgetInstance);
    const { runtime: runtimeConfig } = useReactEdgeRuntimeConfig();

    const mounted = useRef(false);

    useEffect(() => {
        if (
            mounted.current || !widgetRef.current ||
            !manifest?.contract || isWidgetMountDisabled()
        ) {
            return;
        }

        mounted.current = true;
        ContactUsWidget({
            container: widgetRef.current,
            contract: manifest.contract,
            bootstrap,
            runtime: runtimeConfig,
            hydrate: true
        });
        // Current widget API has no update/unmount; mount once to avoid duplicate
        // hydrateRoot calls when identity changes on an already-mounted page.
    }, [manifest, bootstrap, runtimeConfig]);

    return (
        <>
            <div
                ref={widgetRef}
                dangerouslySetInnerHTML={{
                    __html: ssrHtml,
                }}
            />
            <div id="contactus-turnstile"></div>
        </>
    );
}
