import type { RequestHandler } from 'express';
import { z } from 'zod';
import { TelemetryObserver } from './evaluate-handler/telemetry-observer';

const journeyEvent = z.strictObject({
    correlationId: z.uuidv4(),
    sequence: z.number().int().positive(),
    event: z.enum([
        'revealed', 'started', 'level_changed', 'story_changed', 'submitted',
        'paused', 'resumed', 'exited_unplayed', 'exited_before_submission', 'exited_after_submission'
    ])
});

export const journeyHandler: RequestHandler = (req, res) => {
    const input = journeyEvent.safeParse(req.body);
    if (!input.success) {
        res.status(422).end();
        return;
    }
    TelemetryObserver.recordJourneyEvent(res.locals.trace, input.data);
    res.status(204).end();
};
