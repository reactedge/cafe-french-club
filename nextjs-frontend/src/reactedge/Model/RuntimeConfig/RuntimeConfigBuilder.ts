export interface ReactEdgeRuntimeConfig {
    readonly integrations: {
        readonly magentoGraphql: { readonly api: string };
        readonly vocabularytrainerApi: { readonly baseUrl: string };
        readonly cloudflare: { readonly siteKey: string };
    };
    readonly context: {
        readonly storeCode: string;
        readonly sku: string;
        readonly category: string;
    };
}

export interface CmsBlockRuntimeConfig {
    readonly integrations: {
        readonly cmsblockApi: { readonly api: string };
    };
    readonly context: {
        readonly storeCode: string;
        readonly sku: string;
        readonly category: string;
    };
}

export class RuntimeConfigBuilder {
    build(pathname: string): ReactEdgeRuntimeConfig {
        return {
            integrations: {
                magentoGraphql: {
                    api: String(process.env.NEXT_PUBLIC_MAGENTO_URL) + "/graphql"
                },
                vocabularytrainerApi: {
                    baseUrl: String(process.env.NEXT_PUBLIC_VOCABULARY_URL)
                },
                cloudflare: {
                    siteKey: String(process.env.NEXT_PUBLIC_CLOUDFLARE_KEY)
                },
            },
            context: {
                storeCode: "default",
                sku: "WJ12",
                category: "top-mens"
            }
        };
    }

    buildCmsBlock(pathname: string): CmsBlockRuntimeConfig {
        // The widget runs in the browser. Its API must therefore be the
        // browser-facing Next.js route; the route owns the private service URL.
        const origin = typeof window === "undefined"
            ? process.env.NEXT_PUBLIC_NODE_HOST || "http://127.0.0.1:3000"
            : window.location.origin;
        const api = new URL("/api", origin).toString().replace(/\/+$/, "");

        return {
            integrations: {
                cmsblockApi: { api }
            },
            context: {
                storeCode: "nextjs",
                sku: "WJ12",
                category: "top-mens"
            }
        };
    }
}
