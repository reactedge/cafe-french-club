"use client";

import { RuntimeConfigBuilder } from "@/reactedge/Model/RuntimeConfig/RuntimeConfigBuilder";
import { usePathname } from "next/navigation";

/**
 * Supplies an up-to-date, presentation-only identity snapshot to identity-aware
 * widgets. Do not use this data to authorise API requests.
 *
 * identityReady remains false until the initial session lookup completes.
 */
export function useReactEdgeRuntimeConfig() {
    const pathname = usePathname();
    const runtime = new RuntimeConfigBuilder().build(pathname);

    return { runtime };
}
