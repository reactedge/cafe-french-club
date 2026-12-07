import { config } from '../../config';
import { createEnquirySender } from './mail';
import { readEnquiry, readPayload } from './payload';
import { ContactRateLimiter } from './rate-limit';
import { createTurnstileVerifier } from './turnstile';
import { ContactError, type ClientAddresses } from './types';

export type SubmitContact = ReturnType<typeof createContactSubmission>;

export function createContactSubmission(
    allowedOrigins = config.allowedOrigins,
    verifyTurnstile = createTurnstileVerifier(config.turnstile),
    sendEnquiry = createEnquirySender(config.mail),
) {
    const hostnames = new Set(allowedOrigins.map(origin => origin.toLowerCase()));
    const rateLimiter = new ContactRateLimiter();

    return async (body: unknown, addresses: ClientAddresses): Promise<void> => {
        const payload = readPayload(body);
        if (!hostnames.has(payload.origin)) {
            throw new ContactError(403, 'forbidden-origin', 'Forbidden');
        }

        rateLimiter.consume(addresses.rateLimitIp, payload.origin);
        const enquiry = readEnquiry(payload);
        await verifyTurnstile(payload.turnstileToken, enquiry.origin, addresses.turnstileIp);
        await sendEnquiry(enquiry);
    };
}
