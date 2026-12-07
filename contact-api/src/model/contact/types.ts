export class ContactError extends Error {
    constructor(
        readonly status: number,
        readonly code: string,
        message: string,
        readonly details?: {retryAfter?: number; errors?: string[]},
    ) {
        super(message);
    }
}

export interface Enquiry {
    origin: string;
    category: string;
    name: string;
    email: string;
    message: string;
}

export interface ClientAddresses {
    rateLimitIp: string;
    turnstileIp?: string;
}

export type SendEnquiry = (enquiry: Enquiry) => Promise<void>;
export type VerifyTurnstile = (token: string | null, origin: string, ip?: string) => Promise<void>;
