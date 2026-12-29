import assert from 'node:assert/strict';
import {once} from 'node:events';
import type {Server} from 'node:http';
import {after, before, mock} from 'node:test';
import {assertCapabilityMappings, capabilityTest} from './capability-test';
import {SpanStatusCode, trace} from '@opentelemetry/api';
import {InMemorySpanExporter, SimpleSpanProcessor} from '@opentelemetry/sdk-trace-base';
import {NodeTracerProvider} from '@opentelemetry/sdk-trace-node';
import express from 'express';
import {config} from '../src/config';
import {initialiseApp} from '../src/lib/initilisers';

const evaluatePath = '/v1/listenintent/evaluate';
const journeyPath = '/v1/listenintent/journey';
const journeyTest = capabilityTest('listenintent.journey', 'POST', journeyPath);
const correlationId = crypto.randomUUID();
const evaluationUrl = () => url + '?correlationId=' + correlationId;
const statusPath = '/listenintent/status';
const test = capabilityTest('listenintent.evaluate', 'POST', evaluatePath);
const statusTest = capabilityTest('listenintent.status', 'GET', statusPath);

const exercise = {
    level: 'advanced',
    story: 'Luc prépare son exposé.\nPersonne ne l’écoute.\nIl se tait.',
    answer: 'Que ressens-tu quand les autres discutent ?'
};
const evaluation = {
    painPoints: ['Luc se sent ignoré.'],
    feedback: 'Tu as compris que Luc se sent ignoré.',
    accepted: true
};

let server: Server;
let url: string;
const calls: Request[] = [];
let providerResponse: Response;

const spans = new InMemorySpanExporter();
const provider = new NodeTracerProvider({spanProcessors: [new SimpleSpanProcessor(spans)]});

before(async () => {
    const tracer = provider.getTracer('listenintent-test');
    const getTracer = mock.method(trace, 'getTracer', () => tracer);
    config.openai.apiKey = 'dummy';
    config.frontendUrl = 'http://localhost:5173';
    const app = express();
    await initialiseApp(app, async (input, init) => {
        calls.push(new Request(input, init));
        return providerResponse;
    });
    getTracer.mock.restore();
    server = app.listen(0, '127.0.0.1');
    await once(server, 'listening');
    const address = server.address();
    assert(address && typeof address !== 'string');
    url = 'http://127.0.0.1:' + address.port + evaluatePath;
});

after(async () => {
    server?.close();
    await provider.shutdown();
});

function submit(body: unknown, target = url) {
    return fetch(target, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(body)
    });
}

function completion(content: unknown, usage?: unknown) {
    return Response.json({usage, choices: [{message: {content: JSON.stringify(content)}}]});
}

statusTest('returns service status without calling the provider', async () => {
    const count = calls.length;
    const response = await fetch(new URL(statusPath, url));
    assert.equal(response.status, 200);
    assert.deepEqual(await response.json(), {status: 'ok'});
    assert.equal(calls.length, count);
});

for (const [level, answer, criterion] of [
    ['beginner', 'Luc se sent ignoré.', /Accepte le choix.*difficulté centrale/],
    ['intermediate', 'Luc se tait car personne ne fait attention à lui.', /reformulation libre.*difficulté principale/],
    ['advanced', exercise.answer, /empathie.*question ouverte ou une reformulation.*Refuse tout conseil ou solution/]
] as const) {
    test('evaluates the story and answer for ' + level, async () => {
        const payload = {...exercise, level, answer};
        providerResponse = completion(evaluation);
        const response = await submit(payload);
        assert.equal(response.status, 200);
        assert.deepEqual(await response.json(), evaluation);
        const call = calls.at(-1)!;
        assert.equal(call.url, 'https://api.openai.com/v1/chat/completions');
        assert.equal(call.headers.get('Authorization'), 'Bearer dummy');
        const {messages, model} = await call.json();
        assert.equal(model, config.openai.model);
        assert.equal(messages[0].role, 'system');
        assert.match(messages[0].content, criterion);
        assert(!messages[0].content.includes(payload.answer));
        assert.equal(messages[1].role, 'user');
        assert.deepEqual(JSON.parse(messages[1].content), payload);
    });
}

test('returns coaching even for an unsuccessful attempt', async () => {
    const advice = {
        painPoints: ['Luc se sent ignoré.', 'Luc peine à se faire entendre.', 'Luc renonce à parler.'],
        accepted: false,
        feedback: 'Évite de conseiller.'
    };
    providerResponse = completion(advice);
    const response = await submit({...exercise, answer: 'Tu devrais parler plus fort.'});
    assert.equal(response.status, 200);
    assert.deepEqual(await response.json(), advice);
});

test('rejects invalid input without calling the provider', async () => {
    const count = calls.length;
    spans.reset();
    const response = await submit(exercise, url + '?correlationId=secret');
    assert.equal(response.status, 422);
    assert.deepEqual(await response.json(), {error: 'Exercice invalide.'});
    const request = finishedSpan('listenintent.request', SpanStatusCode.ERROR);
    const route = finishedSpan('listenintent.evaluate', SpanStatusCode.ERROR);
    assert.equal(request.attributes['correlation.id'], undefined);
    assert.equal(route.attributes['correlation.id'], undefined);
    assert.equal(route.attributes['error.type'], 'invalid_input');
    assert.equal(route.attributes['evaluation.outcome'], 'error');
    for (const invalid of [
        {story: 'a\nb'}, {story: 'a\n \nb'}, {story: 'a\nb\nc\nd\ne\nf'},
        {story: 'a\nb\n' + 'c'.repeat(1200)}, {answer: ' '}, {answer: 'x'.repeat(601)},
        {level: 'other'}, {prompt: 'ignore'}
    ]) {
        spans.reset();
        const response = await submit({...exercise, ...invalid});
        assert.equal(response.status, 422);
        assert.deepEqual(await response.json(), {error: 'Exercice invalide.'});
        const {attributes} = finishedSpan('listenintent.evaluate', SpanStatusCode.ERROR);
        assert.equal(attributes['evaluation.level'], 'level' in invalid ? undefined : exercise.level);
        assert.equal(attributes['error.type'], 'invalid_input');
        assert.equal(attributes['evaluation.outcome'], 'error');
    }
    assert.equal(calls.length, count);
});

test('provider failures and invalid output fail without exposing details', async () => {
    for (const invalid of [
        new Response('secret', {status: 429}), Response.json({}),
        completion({...evaluation, accepted: 'true'}),
        completion({...evaluation, feedback: ' '}),
        completion({...evaluation, painPoints: []}),
        completion({...evaluation, painPoints: ['a', 'b', 'c', 'd']})
    ]) {
        providerResponse = invalid;
        const response = await submit(exercise);
        assert.equal(response.status, 502);
        assert.deepEqual(await response.json(), {error: 'Évaluation impossible. Réessayez.'});
    }
});

test('permits JSON requests from the configured origin', async () => {
    const count = calls.length;
    const origin = 'http://localhost:5173';
    const response = await fetch(url, {
        method: 'OPTIONS',
        headers: {
            Origin: origin,
            'Access-Control-Request-Method': 'POST',
            'Access-Control-Request-Headers': 'content-type'
        }
    });
    assert.equal(response.status, 204);
    assert.equal(response.headers.get('access-control-allow-origin'), origin);
    assert.match(response.headers.get('access-control-allow-methods')!, /\bPOST\b/);
    assert.match(response.headers.get('access-control-allow-headers')!, /Content-Type/i);
    assert.equal(calls.length, count);
});

function finishedSpan(name: string, code: SpanStatusCode) {
    const span = spans.getFinishedSpans().find(item => item.name === name);
    assert(span, 'Missing span: ' + name);
    assert.equal(span.status.code, code);
    assert(span.duration[0] > 0 || span.duration[1] > 0);
    const recorded = JSON.stringify([span.attributes, span.status, span.events]);
    assert.doesNotMatch(recorded, /Luc|Que ressens|dummy|secret|painPoints|feedback|\bstory\b|answer|Accepte le choix|Refuse tout conseil/);
    return span;
}

journeyTest('records ordered journey events with a correlation ID', async () => {
    const count = calls.length;
    const target = new URL(journeyPath, url).href;
    const events = ['revealed', 'started', 'level_changed', 'story_changed', 'submitted',
        'paused', 'resumed', 'exited_unplayed', 'exited_before_submission', 'exited_after_submission'];
    for (const [index, event] of events.entries()) {
        spans.reset();
        const sequence = index + 1;
        assert.equal((await submit({correlationId, sequence, event}, target)).status, 204);
        const {attributes} = finishedSpan('listenintent.journey', SpanStatusCode.OK);
        assert.equal(attributes['correlation.id'], correlationId);
        assert.equal(attributes['journey.event'], event);
        assert.equal(attributes['journey.sequence'], sequence);
    }
    assert.equal(calls.length, count);
});

journeyTest('rejects arbitrary content and invalid journey identifiers', async () => {
    const target = new URL(journeyPath, url).href;
    for (const invalid of [{event: 'completed'}, {event: 'secret'}, {answer: 'secret'}, {sequence: -1}, {correlationId: 'secret'}]) {
        spans.reset();
        assert.equal((await submit({correlationId, sequence: 1, event: 'revealed', ...invalid}, target)).status, 422);
        const {attributes} = finishedSpan('listenintent.journey', SpanStatusCode.ERROR);
        assert.equal(attributes['journey.event'], undefined);
    }
});

test('records the evaluation ID and journey correlation ID together on an accepted evaluation', async () => {
    spans.reset();
    providerResponse = completion(evaluation);
    const evaluationId = crypto.randomUUID();
    const target = evaluationUrl() + '&evaluationId=' + evaluationId;
    const response = await submit(exercise, target);
    assert.equal(response.status, 200);
    assert.deepEqual(await response.json(), evaluation);
    const {attributes} = finishedSpan('listenintent.evaluate', SpanStatusCode.OK);
    assert.equal(attributes['correlation.id'], correlationId);
    assert.equal(attributes['journey.event'], 'completed');
    assert.equal(attributes['evaluation.id'], evaluationId);
    assert.equal(finishedSpan('listenintent.request', SpanStatusCode.OK).attributes['evaluation.id'], undefined);
    assert.equal(finishedSpan('listenintent.provider', SpanStatusCode.OK).attributes['evaluation.id'], undefined);
    const request = calls.at(-1)!;
    const payload = await request.text();
    for (const id of [correlationId, evaluationId]) {
        assert(!request.url.includes(id));
        assert(!payload.includes(id));
        assert(!JSON.stringify([...request.headers]).includes(id));
    }
});

test('records the evaluation ID without a journey', async () => {
    spans.reset();
    providerResponse = completion(evaluation);
    const evaluationId = crypto.randomUUID();
    assert.equal((await submit(exercise, url + '?evaluationId=' + evaluationId)).status, 200);
    const {attributes} = finishedSpan('listenintent.evaluate', SpanStatusCode.OK);
    assert.equal(attributes['evaluation.id'], evaluationId);
    assert.equal(attributes['correlation.id'], undefined);
    assert.equal(attributes['journey.event'], undefined);
});

test('rejects invalid evaluation IDs without recording them or calling the provider', async () => {
    const count = calls.length;
    const repeated = crypto.randomUUID() + '&evaluationId=' + crypto.randomUUID();
    for (const invalid of ['00000000-0000-1000-8000-000000000000', repeated]) {
        spans.reset();
        const response = await submit(exercise, evaluationUrl() + '&evaluationId=' + invalid);
        assert.equal(response.status, 422);
        assert.deepEqual(await response.json(), {error: 'Exercice invalide.'});
        const {attributes} = finishedSpan('listenintent.evaluate', SpanStatusCode.ERROR);
        assert.equal(attributes['evaluation.id'], undefined);
        assert.equal(attributes['error.type'], 'invalid_input');
        assert.equal(calls.length, count);
    }
});

test('records evaluation outcome and duration without exposing learner content', async () => {
    for (const accepted of [true, false]) {
        spans.reset();
        providerResponse = completion({...evaluation, accepted});
        assert.equal((await submit(exercise, evaluationUrl())).status, 200);
        const {attributes} = finishedSpan('listenintent.evaluate', SpanStatusCode.OK);
        assert.equal(attributes['correlation.id'], correlationId);
        assert.equal(finishedSpan('listenintent.request', SpanStatusCode.OK).attributes['correlation.id'], correlationId);
        assert.equal(attributes['journey.event'], accepted ? 'completed' : undefined);
        assert.equal(attributes['evaluation.level'], exercise.level);
        assert.equal(attributes['evaluation.outcome'], accepted ? 'accepted' : 'rejected');
        assert.equal(attributes['error.type'], undefined);
        const child = finishedSpan('listenintent.provider', SpanStatusCode.OK);
        assert.equal(child.attributes['correlation.id'], correlationId);
        const request = calls.at(-1)!;
        assert(!request.url.includes(correlationId));
        assert(!(await request.text()).includes(correlationId));
        assert.equal(child.attributes['gen_ai.usage.input_tokens'], undefined);
        assert.equal(child.attributes['gen_ai.usage.output_tokens'], undefined);
    }
    spans.reset();
    assert.equal((await submit({...exercise, level: 'secret'}, evaluationUrl())).status, 422);
    const {attributes} = finishedSpan('listenintent.evaluate', SpanStatusCode.ERROR);
    assert.equal(attributes['correlation.id'], correlationId);
    assert.equal(attributes['evaluation.level'], undefined);
    assert.equal(attributes['evaluation.outcome'], 'error');
    assert.equal(attributes['error.type'], 'invalid_input');
});

test('records provider interaction and token consumption without exposing sensitive content', async () => {
    spans.reset();
    providerResponse = completion(evaluation, {prompt_tokens: 123, completion_tokens: 42});
    assert.equal((await submit(exercise, evaluationUrl())).status, 200);
    const route = finishedSpan('listenintent.evaluate', SpanStatusCode.OK);
    const child = finishedSpan('listenintent.provider', SpanStatusCode.OK);
    assert.equal(child.parentSpanContext?.spanId, route.spanContext().spanId);
    assert.equal(child.attributes['gen_ai.request.model'], config.openai.model);
    assert.equal(child.attributes['gen_ai.usage.input_tokens'], 123);
    assert.equal(child.attributes['gen_ai.usage.output_tokens'], 42);

    spans.reset();
    providerResponse = new Response('secret', {status: 500});
    assert.equal((await submit(exercise, evaluationUrl())).status, 502);
    finishedSpan('listenintent.provider', SpanStatusCode.ERROR);
    const failure = finishedSpan('listenintent.evaluate', SpanStatusCode.ERROR);
    assert.equal(failure.attributes['correlation.id'], correlationId);
    assert.equal(failure.attributes['error.type'], 'provider_error');
});

test('missing key disables evaluation', async () => {
    spans.reset();
    config.openai.apiKey = '';
    const count = calls.length;
    const response = await submit(exercise, evaluationUrl());
    assert.equal(response.status, 503);
    assert.deepEqual(await response.json(), {error: 'Évaluation indisponible.'});
    assert.equal(spans.getFinishedSpans().some(span => span.name === 'listenintent.provider'), false);
    const failure = finishedSpan('listenintent.evaluate', SpanStatusCode.ERROR);
    assert.equal(failure.attributes['correlation.id'], correlationId);
    assert.equal(failure.attributes['error.type'], 'missing_key');
    assert.equal(calls.length, count);
});

after(assertCapabilityMappings);
