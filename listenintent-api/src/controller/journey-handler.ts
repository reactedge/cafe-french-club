import type {RequestHandler, Response} from 'express';
import {z} from 'zod';
import type {Operation} from '../observability/operation';

const journeyEvent = z.strictObject({
    correlationId: z.uuidv4(),
    sequence: z.number().int().positive(),
    event: z.enum([
        'revealed', 'started', 'level_changed', 'story_changed', 'submitted',
        'paused', 'resumed', 'exited_unplayed', 'exited_before_submission', 'exited_after_submission'
    ])
});

export function correlate(res: Response, id: string) {
    const request: Operation = res.locals.requestOperation;
    const route: Operation = res.locals.routeOperation;
    request.setAttribute('correlation.id', id);
    route.setAttribute('correlation.id', id);
}

export const journeyHandler: RequestHandler = (req, res) => {
    const input = journeyEvent.safeParse(req.body);
    if (!input.success) {
        res.status(422).end();
        return;
    }
    const {correlationId, sequence, event} = input.data;
    correlate(res, correlationId);
    const route: Operation = res.locals.routeOperation;
    route.setAttribute('journey.event', event);
    route.setAttribute('journey.sequence', sequence);
    res.status(204).end();
};
