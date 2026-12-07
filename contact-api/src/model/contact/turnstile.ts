import {ContactError, type VerifyTurnstile} from './types';

const siteverifyUrl = 'https://challenges.cloudflare.com/turnstile/v0/siteverify';
const siteverifyErrors = new Set([
    'missing-input-secret', 'invalid-input-secret', 'missing-input-response',
    'invalid-input-response', 'bad-request', 'timeout-or-duplicate', 'internal-error',
]);
const transportErrorCodes = new Set([
    'EAI_AGAIN', 'ENOTFOUND', 'ECONNREFUSED', 'ECONNRESET', 'ETIMEDOUT', 'UND_ERR_CONNECT_TIMEOUT',
    'CERT_HAS_EXPIRED', 'DEPTH_ZERO_SELF_SIGNED_CERT', 'ERR_TLS_CERT_ALTNAME_INVALID',
    'SELF_SIGNED_CERT_IN_CHAIN', 'UNABLE_TO_GET_ISSUER_CERT_LOCALLY', 'UNABLE_TO_VERIFY_LEAF_SIGNATURE',
]);

export function createTurnstileVerifier(options: {
    required: boolean;
    secret?: string;
}, request: typeof fetch = fetch): VerifyTurnstile {
    if (!options.required) return async () => {};

    const secret = options.secret;
    if (!secret) throw new Error('CLOUDFLARE_TURNSTILE_SECRET is required when Turnstile is enabled.');

    return async (token, origin, ip) => {
        if (!token?.trim()) {
            throw new ContactError(400, 'missing-cloudflare-token', 'Missing Cloudflare token');
        }
        if (token.length > 2048) {
            throw new ContactError(400, 'invalid-cloudflare-token', 'Invalid Cloudflare token');
        }

        const body = new URLSearchParams({secret, response: token});
        if (ip) body.set('remoteip', ip);
        const result = await siteverify(request, body);
        if (!result.success) {
            throw new ContactError(403, 'cloudflare-rejected', 'Cloudflare rejected the submission',
                {errors: result.errors});
        }
        if (result.hostname?.toLowerCase() !== origin) {
            throw new ContactError(403, 'cloudflare-rejected', 'Cloudflare rejected the submission',
                {errors: ['hostname-mismatch']});
        }
    };
}

async function siteverify(request: typeof fetch, body: URLSearchParams) {
    const signal = AbortSignal.timeout(5_000);
    const response = await request(siteverifyUrl, {
        method: 'POST',
        body,
        redirect: 'error',
        signal,
    }).catch((error: unknown) => {
        if (signal.aborted) throw siteverifyUnavailable('siteverify-timeout');
        throw siteverifyUnavailable('siteverify-transport-error', ...knownTransportError(error));
    });

    if (!response.ok) {
        await response.body?.cancel().catch(() => {});
        throw siteverifyUnavailable(`siteverify-http-${response.status}`);
    }

    const result = await response.json().catch(() => {
        throw siteverifyUnavailable(signal.aborted ? 'siteverify-timeout' : 'siteverify-invalid-response');
    }) as {success?: unknown; hostname?: unknown; 'error-codes'?: unknown} | null;

    const errors = knownErrorCodes(result?.['error-codes']);
    if (errors.includes('internal-error')) throw siteverifyUnavailable('internal-error');
    if (typeof result?.success !== 'boolean') throw siteverifyUnavailable('siteverify-invalid-response');

    return {
        success: result.success,
        hostname: typeof result.hostname === 'string' ? result.hostname : undefined,
        errors,
    };
}

function siteverifyUnavailable(...errors: string[]): ContactError {
    return new ContactError(502, 'cloudflare-unreachable', 'Cloudflare verification unavailable', {errors});
}

function knownTransportError(error: unknown): string[] {
    const cause = error instanceof Error ? error.cause : undefined;
    if (!(cause instanceof Error) || !('code' in cause)) return [];

    const {code} = cause;
    return typeof code === 'string' && transportErrorCodes.has(code) ? [code] : [];
}

function knownErrorCodes(value: unknown): string[] {
    return Array.isArray(value)
        ? value.filter((code): code is string => typeof code === 'string' && siteverifyErrors.has(code))
        : [];
}
