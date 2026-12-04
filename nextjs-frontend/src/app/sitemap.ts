import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/site-config";

export default function sitemap(): MetadataRoute.Sitemap {
    const baseUrl = getSiteUrl();

    return [
        { url: baseUrl },
        { url: `${baseUrl}/lessons` },
        { url: `${baseUrl}/culture` },
        { url: `${baseUrl}/contact` },
    ];
}