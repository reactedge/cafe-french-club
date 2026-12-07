import {ContactError} from './types';

const limit = 20;
const windowMs = 600_000;

export class ContactRateLimiter {
    private readonly buckets = new Map<string, {count: number; expires: number}>();
    private pruneAt = 0;

    constructor(private readonly now: () => number = Date.now) {}

    consume(ip: string, origin: string): void {
        const now = this.now();
        if (now >= this.pruneAt) {
            for (const [key, bucket] of this.buckets) {
                if (bucket.expires <= now) this.buckets.delete(key);
            }
            this.pruneAt = now + windowMs;
        }

        const key = `${ip}|${origin}`;
        const bucket = this.buckets.get(key);
        if (!bucket || bucket.expires <= now) {
            this.buckets.set(key, {count: 1, expires: now + windowMs});
            return;
        }
        if (bucket.count >= limit) {
            throw new ContactError(429, 'rate-limit-exceeded', 'Too many requests',
                {retryAfter: Math.ceil((bucket.expires - now) / 1000)});
        }
        bucket.count++;
    }
}
