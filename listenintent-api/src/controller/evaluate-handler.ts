import type { RequestHandler } from 'express';
import { TelemetryObserver } from './evaluate-handler/telemetry-observer';

export function evaluateHandler(request = fetch): RequestHandler {
    return async (req, res) => {
        const evaluation = new TelemetryObserver(res.locals.trace);
        const input = evaluation.forEvaluation(req.query.correlationId, req.body);
        if (!input) {
            res.status(422).json({ error: 'Exercice invalide.' });
            return;
        }

        if (!evaluation.forSetupControl()) {
            res.status(503).json({ error: 'Évaluation indisponible.' });
            return;
        }

        const result = await evaluation.run(input, request);
        if (!result) {
            res.status(502).json({ error: 'Évaluation impossible. Réessayez.' });
            return;
        }

        res.json(result);
    };
}
