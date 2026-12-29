import type {Application} from 'express';
import {rateLimit} from 'express-rate-limit';
import {corsOptions} from '../lib/cors-setup';
import {setupJsonBodyParse} from './jsonParser';

export default function access(app: Application) {
    app.use(corsOptions());
    // Journey events must never consume the evaluation quota.
    const journeys = rateLimit({limit: 300, windowMs: 60_000});
    const evaluations = rateLimit({limit: 30, windowMs: 60_000});
    app.use((req, res, next) => {
        const limit = req.path === '/v1/listenintent/journey' ? journeys : evaluations;
        return limit(req, res, next);
    });
    setupJsonBodyParse(app);
}
