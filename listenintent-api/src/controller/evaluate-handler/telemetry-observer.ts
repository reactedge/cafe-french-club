import { z } from 'zod';
import { config } from '../../config';
import { evaluate } from '../../model/evaluate';
import { exerciseSchema, type Exercise, type Evaluation } from '../../model/exercise';
import type { RouteTrace } from '../../observability/request-operation-middleware';

const evaluationIdentifiers = z.object({
    correlationId: z.uuidv4().optional(),
    evaluationId: z.uuidv4().optional()
});
const levelOnly = z.object({ level: exerciseSchema.shape.level });
type Failure = 'invalid_input' | 'missing_key' | 'provider_error';

export class TelemetryObserver {
    private correlationId?: string;

    constructor(private readonly trace: RouteTrace) { }

    private correlate(id: string) {
        this.correlationId = id;
        this.trace.request.setAttribute('correlation.id', id);
        this.trace.route.setAttribute('correlation.id', id);
    }

    static recordJourneyEvent(trace: RouteTrace, input: { correlationId: string; event: string; sequence: number }) {
        const journey = new TelemetryObserver(trace);
        journey.correlate(input.correlationId);
        trace.route.setAttribute('journey.event', input.event);
        trace.route.setAttribute('journey.sequence', input.sequence);
    }

    forEvaluation(query: unknown, body: unknown): Exercise | null {
        const ids = evaluationIdentifiers.safeParse(query);
        if (!ids.success) return this.failure('invalid_input');
        const { correlationId, evaluationId } = ids.data;
        if (correlationId) this.correlate(correlationId);
        if (evaluationId) this.trace.route.setAttribute('evaluation.id', evaluationId);
        return this.forLevelControl(body);
    }

    private forLevelControl(body: unknown): Exercise | null {
        const input = exerciseSchema.safeParse(body);
        // Preserve a valid level even when the story or answer fails validation.
        const level = input.success ? input.data.level : levelOnly.safeParse(body).data?.level;
        if (level) this.trace.route.setAttribute('evaluation.level', level);
        return input.data ?? this.failure('invalid_input');
    }

    forSetupControl(): boolean {
        if (config.openai.apiKey) return true;
        this.failure('missing_key');
        return false;
    }

    async run(input: Exercise, request: typeof fetch): Promise<Evaluation | null> {
        const { telemetry, route } = this.trace;
        const provider = telemetry.startChildOperation(route, 'listenintent.provider', {
            'gen_ai.request.model': config.openai.model
        });
        if (this.correlationId) provider.setAttribute('correlation.id', this.correlationId);
        try {
            const result = await evaluate(input, request, provider);
            provider.succeed();
            route.setAttribute('evaluation.outcome', result.accepted ? 'accepted' : 'rejected');
            if (this.correlationId && result.accepted) route.setAttribute('journey.event', 'completed');
            return result;
        } catch {
            provider.fail(new Error('Evaluation unavailable'));
            return this.failure('provider_error');
        }
    }

    private failure(status: Failure): null {
        this.trace.route.setAttribute('evaluation.outcome', 'error');
        this.trace.route.setAttribute('error.type', status);
        return null;
    }
}
