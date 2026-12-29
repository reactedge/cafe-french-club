import {z} from 'zod';
import {correlate} from './journey-handler';
import type { RequestHandler } from 'express';
import { config } from '../config';
import { evaluate } from '../model/evaluate';
import { exerciseSchema } from '../model/exercise';
import type { OpenTelemetryObserver } from '../observability/activity';
import type { Operation } from '../observability/operation';

function recordFailure(route: Operation, category: 'invalid_input' | 'missing_key' | 'provider_error') {
    route.setAttribute('evaluation.outcome', 'error');
    route.setAttribute('error.type', category);
}

export function evaluateHandler(request = fetch): RequestHandler {
    return async (req, res) => {
        const route = res.locals.routeOperation as Operation;
        const id = z.uuidv4().optional().safeParse(req.query.correlationId);
        if (!id.success) {
            recordFailure(route, 'invalid_input');
            res.status(422).json({ error: 'Exercice invalide.' });
            return;
        }
        if (id.data) correlate(res, id.data);
        const level = exerciseSchema.shape.level.safeParse(req.body?.level);
        if (level.success) route.setAttribute('evaluation.level', level.data);
        const input = exerciseSchema.safeParse(req.body);
        if (!input.success) {
            recordFailure(route, 'invalid_input');
            res.status(422).json({ error: 'Exercice invalide.' });
            return;
        }
        if (!config.openai.apiKey) {
            recordFailure(route, 'missing_key');
            res.status(503).json({ error: 'Évaluation indisponible.' });
            return;
        }
        const telemetry = req.app.locals.telemetry as OpenTelemetryObserver;
        const provider = telemetry.startChildOperation(route, 'listenintent.provider', {
            'gen_ai.request.model': config.openai.model
        });
        if (id.data) provider.setAttribute('correlation.id', id.data);
        try {
            const result = await evaluate(input.data, request, provider);
            provider.succeed();
            route.setAttribute('evaluation.outcome', result.accepted ? 'accepted' : 'rejected');
            // Only a validated provider verdict can establish success for a journey.
            if (id.data && result.accepted) route.setAttribute('journey.event', 'completed');
            res.json(result);
        } catch {
            provider.fail(new Error('Evaluation unavailable'));
            recordFailure(route, 'provider_error');
            res.status(502).json({ error: 'Évaluation impossible. Réessayez.' });
        }
    };
}
