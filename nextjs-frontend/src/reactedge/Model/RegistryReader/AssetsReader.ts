import { cache } from "react";
import path from "path";
import { readFile } from "fs/promises";
import { WidgetSsrArtifact } from "@/reactedge/types";

export class AssetsReader {
    constructor() { }

    getRegistry = cache(async () => {
        const registryPath = path.join(
            process.cwd(),
            "../reactedge/registry.json"
        );

        try {
            const contents = await readFile(registryPath, "utf8");
            return JSON.parse(contents);
        } catch (error) {
            console.error("Error reading registry", error);
            return {};
        }
    });

    getWidgetManifest = cache(async (widgetInstanceName: string) => {
        const contractPath = path.join(
            process.cwd(),
            `../reactedge/frenchtutor/manifests/${widgetInstanceName}.json`
        );

        try {
            const contents = await readFile(contractPath, "utf8");
            return JSON.parse(contents);
        } catch (error) {
            console.error("Error reading widget manifest", error);
            return {};
        }
    });

    getWidgetSSR = cache(async (
        widgetInstanceName: string,
        entityId?: string
    ): Promise<WidgetSsrArtifact | undefined> => {
        const outputFileName = this.getOutputFileName(entityId);

        const ssrPath = path.join(
            process.cwd(),
            "../reactedge/frenchtutor/ssr",
            widgetInstanceName,
            outputFileName
        );

        try {
            const content = await readFile(ssrPath, "utf8");

            return JSON.parse(content);
        } catch (error) {
            console.error("Error reading widget SSR", error);

            return undefined;
        }
    });

    private getOutputFileName(entityId?: string): string {
        if (!entityId || !this.isSafeFileIdentifier(entityId)) {
            return "output.json";
        }

        return `output-${entityId}.json`;
    }

    private isSafeFileIdentifier(entityId: string): boolean {
        return /^[a-zA-Z0-9_-]+$/.test(entityId);
    }

    async readFileWidgetSourceContent(
        widgetName: string,
        filename: string
    ): Promise<string> {
        const assetPath = path.join(
            process.cwd(),
            "../reactedge/release/source",
            widgetName,
            filename
        );

        try {
            return await readFile(assetPath, "utf8");
        } catch (error) {
            throw new Error(
                `ReactEdge asset '${filename}' for widget '${widgetName}' was not found at '${assetPath}'.`,
                { cause: error }
            );
        }
    }

    readPublishedAsset = (filename: string) => {
        return `/reactedge/${filename}`;
    }
}