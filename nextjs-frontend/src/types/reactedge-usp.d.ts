declare module "@reactedge/usp" {
    import type { ComponentType } from "react";

    export const WidgetComponent: ComponentType<{
        contract: {
            data: { slides: { text: string }[] };
            settings: { timer: number; theme: string };
        };
    }>;
}
