import { categories, isEmail } from './payload';
import { ContactError, type SendEnquiry } from './types';

const brevoEndpoint = 'https://api.brevo.com/v3/smtp/email';

interface MailOptions {
    apiKey?: string;
    adminEmail: string;
    categoryRecipients: string;
}

export function createEnquirySender(options: MailOptions, request: typeof fetch = fetch): SendEnquiry {
    const apiKey = options.apiKey?.trim();
    if (!apiKey) throw new Error('Set BREVO_API_KEY.');
    if (!isEmail(options.adminEmail)) {
        throw new Error('Set ADMIN_EMAIL to an email address.');
    }

    const recipients = readCategoryRecipients(options.categoryRecipients);
    return async ({ origin, category, name, email, message }) => {
        const response = await request(brevoEndpoint, {
            method: 'POST',
            headers: {
                Accept: 'application/json',
                'Content-Type': 'application/json',
                'api-key': apiKey,
            },
            body: JSON.stringify({
                templateId: 1,
                to: [{ email: recipients.get(category) ?? options.adminEmail }],
                params: { name, email, message, category, origin },
            }),
            redirect: 'error',
            signal: AbortSignal.timeout(10_000),
        }).catch(() => null);

        await response?.body?.cancel().catch(() => { });
        if (!response?.ok) {
            throw new ContactError(500, 'send-failed', 'Send failed');
        }
    };
}

function readCategoryRecipients(value: string): Map<string, string> {
    try {
        const recipients: unknown = JSON.parse(value);
        if (!recipients || typeof recipients !== 'object' || Array.isArray(recipients)) {
            throw new Error();
        }
        const result = new Map<string, string>();
        for (const [category, email] of Object.entries(recipients)) {
            if (!categories.has(category) || typeof email !== 'string' || !isEmail(email)) {
                throw new Error();
            }
            result.set(category, email);
        }
        return result;
    } catch {
        throw new Error('CONTACT_CATEGORY_RECIPIENTS must map known categories to email addresses.');
    }
}
