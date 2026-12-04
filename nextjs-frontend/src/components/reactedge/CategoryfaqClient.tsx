"use client";

import { useEffect, useRef } from "react";
import { Widget as CategoryfaqWidget } from "@reactedge/widget-categoryfaq";
import { useWidgetManifest } from "@/reactedge/hooks/useWidgetManifest";
import { useReactEdgeRuntimeConfig } from "@/reactedge/hooks/useReactEdgeRuntimeConfig";
import { isWidgetMountDisabled } from "@/reactedge/isWidgetMountDisabled";

type Props = {
    ssrHtml: string;
    bootstrap?: unknown;
};

export function CategoryfaqClient({
    ssrHtml,
    bootstrap,
}: Props) {
    const widgetRef = useRef<HTMLDivElement>(null);
    const manifest = useWidgetManifest("categoryfaq");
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
        CategoryfaqWidget({
            container: widgetRef.current,
            contract: manifest.contract,
            bootstrap,
            runtime: runtimeConfig,
            hydrate: true
        });
    }, [manifest, bootstrap, runtimeConfig]);

    return (
        <div
            ref={widgetRef}
            dangerouslySetInnerHTML={{
                __html: ssrHtml,
            }}
        />
    );
}
