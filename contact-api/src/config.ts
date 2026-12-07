import dotenv from 'dotenv';

dotenv.config({ quiet: true });

export function splitList(value: string): string[] {
    return value.split(',').map(item => item.trim()).filter(Boolean);
}

export type Config = {
    port: number;
    frontendUrl: string;
    route: {contactPrefix: string};
    allowedOrigins: string[];
    trustRelayIp: boolean;
    turnstile: {required: boolean; secret?: string};
    mail: {apiKey?: string; adminEmail: string; categoryRecipients: string};
    observability: {otelHost: string; serviceName: string};
};

export const config: Config = {
    port: Number(process.env.PORT ?? '8001'),
    frontendUrl: process.env.FRONTEND_URL ?? 'http://localhost:3000,http://127.0.0.1:3000',
    route: {contactPrefix: '/'},
    allowedOrigins: splitList(process.env.CONTACT_ALLOWED_ORIGINS ??
        'cafefrenchclub.co.uk'),
    trustRelayIp: process.env.CONTACT_TRUST_RELAY_IP === 'true',
    turnstile: {
        required: process.env.CONTACT_TURNSTILE_REQUIRED !== 'false',
        secret: process.env.CLOUDFLARE_TURNSTILE_SECRET,
    },
    mail: {
        apiKey: process.env.BREVO_API_KEY,
        adminEmail: process.env.ADMIN_EMAIL ?? '',
        categoryRecipients: process.env.CONTACT_CATEGORY_RECIPIENTS ?? '{}',
    },
    observability: {
        otelHost: process.env.OTEL_HOST ?? 'http://localhost:4318',
        serviceName: process.env.OTEL_SERVICE_NAME ?? 'reactedge-contact',
    },
};
