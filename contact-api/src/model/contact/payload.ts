import {Parser} from 'htmlparser2';
import {ContactError, type Enquiry} from './types';

export const categories = new Set([
    '', 'one-to-one', 'group', 'availability', 'general',
    'tutor-online', 'tutor-in-person', 'tutor-both', 'tutor-unsure',
]);

function isRecord(value: unknown): value is Record<string, unknown> {
    return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isFieldMap(value: unknown): value is Record<string, string | undefined> {
    return isRecord(value) && Object.values(value).every(field => typeof field === 'string');
}

export function readPayload(body: unknown) {
    if (!isRecord(body)) {
        throw new ContactError(400, 'invalid-payload', 'Invalid payload');
    }
    const {origin, category, fields, turnstileToken} = body;
    if (
        typeof origin !== 'string' ||
        typeof category !== 'string' ||
        !isFieldMap(fields) ||
        (turnstileToken !== null && typeof turnstileToken !== 'string')
    ) {
        throw new ContactError(400, 'invalid-payload', 'Invalid payload');
    }
    return {origin: origin.trim().toLowerCase(), category: category.trim(), fields, turnstileToken};
}

export function readEnquiry(payload: ReturnType<typeof readPayload>): Enquiry {
    const {category, origin, fields} = payload;
    if (!categories.has(category)) {
        throw new ContactError(400, 'invalid-category', 'Invalid category');
    }

    const name = stripMarkup(fields.name ?? '').replace(/\p{Cc}+/gu, ' ').trim();
    const email = fields.email?.trim();
    const message = cleanMessage(fields.message);
    if (!name || !email || !message) {
        throw new ContactError(400, 'missing-fields', 'Missing fields');
    }
    if (!isEmail(email)) {
        throw new ContactError(400, 'invalid-email', 'Invalid email address');
    }
    if (Buffer.byteLength(message, 'utf8') > 2000) {
        throw new ContactError(400, 'message-too-long', 'Message too long');
    }
    return {origin, category, name, email, message};
}

function cleanMessage(value = ''): string {
    return stripMarkup(value)
        .replace(/\r\n?/g, '\n')
        .replace(/\p{Cc}/gu, character => character === '\n' || character === '\t' ? character : '')
        .trim();
}

export function isEmail(email: string): boolean {
    const [local, domain, extra] = email.split('@');
    const domainLabel = /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i;
    return email.length <= 254 && extra === undefined && Boolean(
        local && local.length <= 64 &&
        local.split('.').every(part => /^[a-z0-9!#$%&'*+/=?^`{|}~_-]+$/i.test(part)) &&
        domain?.includes('.') && domain.split('.').every(label => domainLabel.test(label)),
    );
}

function stripMarkup(text: string): string {
    let result = '';
    let hidden = false;
    new Parser({
        onopentag(name) {
            if (name === 'script' || name === 'style') hidden = true;
        },
        onclosetag(name) {
            if (name === 'script' || name === 'style') hidden = false;
        },
        ontext(value) {
            if (!hidden) result += value;
        },
    }, {decodeEntities: false}).end(text);
    return result;
}
