import { isIP } from "node:net";
import { NextResponse } from "next/server";

function corsHeaders(request: Request) {
    const headers = new Headers({ Vary: "Origin" });
    const origin = request.headers.get("Origin");

    if (origin && origin === process.env.NEXT_PUBLIC_CONTACT_MESSAGE_ALLOWED_ORIGIN) {
        headers.set("Access-Control-Allow-Origin", origin);
        headers.set("Access-Control-Allow-Methods", "POST, OPTIONS");
        headers.set("Access-Control-Allow-Headers", "Content-Type");
    }

    return headers;
}

function isRecord(value: unknown): value is Record<string, unknown> {
    return typeof value === "object" && value !== null && !Array.isArray(value);
}

function cleanText(value: string, multiline = false) {
    return value
        .replace(/\r\n?/g, "\n")
        .replace(/\p{Cc}/gu, (character) => {
            return multiline && (character === "\n" || character === "\t")
                ? character
                : "";
        })
        .trim();
}

function cleanPayload(body: unknown) {
    if (!isRecord(body)) return null;

    const { fields, category, turnstileToken, origin } = body;
    if (
        !isRecord(fields) ||
        typeof category !== "string" ||
        (typeof turnstileToken !== "string" && turnstileToken !== null) ||
        typeof origin !== "string"
    ) {
        return null;
    }

    const cleanFields: [string, string][] = [];
    for (const [name, value] of Object.entries(fields)) {
        if (typeof value !== "string") return null;
        if (name === "__proto__" || name === "constructor" || name === "prototype") {
            continue;
        }

        cleanFields.push([name, cleanText(value, true)]);
    }

    return {
        fields: Object.fromEntries(cleanFields),
        category: cleanText(category),
        turnstileToken,
        origin: cleanText(origin),
    };
}

export function OPTIONS(request: Request) {
    const headers = corsHeaders(request);
    headers.set("Allow", "POST, OPTIONS");
    return new Response(null, { status: 204, headers });
}

export async function POST(request: Request) {
    const headers = corsHeaders(request);

    const contentType = request.headers.get("Content-Type")?.split(";")[0].trim().toLowerCase();
    if (contentType !== "application/json") {
        return Response.json({ error: "Expected application/json." }, { status: 415, headers });
    }

    const body: unknown = await request.json().catch(() => null);
    const payload = cleanPayload(body);
    if (!payload) {
        return Response.json({ error: "Invalid message payload." }, { status: 400, headers });
    }

    const endpoint = process.env.CONTACT_MESSAGE_SERVICE_URL;
    if (!endpoint) {
        return Response.json({ error: "Message service unavailable." }, { status: 503, headers });
    }

    const upstreamHeaders = new Headers({ "Content-Type": "application/json" });
    const visitorIpHeader = process.env.CONTACT_MESSAGE_CLIENT_IP_HEADER;
    const visitorIp = visitorIpHeader ? request.headers.get(visitorIpHeader) : null;
    if (visitorIp && isIP(visitorIp)) {
        upstreamHeaders.set("X-Contact-Client-IP", visitorIp);
    }

    try {
        const response = await fetch(endpoint, {
            method: "POST",
            headers: upstreamHeaders,
            body: JSON.stringify(payload),
            redirect: "error",
            signal: AbortSignal.timeout(25_000),
        });
        await response.body?.cancel();

        if (response.ok) {
            return new Response(null, { status: 204, headers });
        }

        if (response.status >= 400 && response.status < 500) {
            const retryAfter = response.headers.get("Retry-After");
            if (response.status === 429 && retryAfter && /^\d+$/.test(retryAfter)) {
                headers.set("Retry-After", retryAfter);
            }
            return Response.json({ error: "Message rejected." }, { status: response.status, headers });
        }
    } catch {
        return Response.json({ error: "Message service unavailable." }, { status: 502, headers });
    }

    return Response.json({ error: "Message service unavailable." }, { status: 502, headers });
}
