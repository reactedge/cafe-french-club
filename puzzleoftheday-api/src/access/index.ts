import type {Application} from 'express';
import {rateLimit} from 'express-rate-limit';
import {corsOptions} from '../lib/cors-setup';

export default function access(app: Application) {
    // Requests arrive through the local Next.js proxy. Count clients separately.
    app.set('trust proxy', 'loopback');
    app.use(corsOptions());
    app.use(rateLimit({limit: 100, windowMs: 60_000}));
}
