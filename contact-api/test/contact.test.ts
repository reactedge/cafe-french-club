import assert from 'node:assert/strict';
import test from 'node:test';
import {createContactSubmission} from '../src/model/contact/contact-submission';
import {ContactRateLimiter} from '../src/model/contact/rate-limit';
import {createTurnstileVerifier} from '../src/model/contact/turnstile';
import type {Enquiry} from '../src/model/contact/types';

const origin = 'cafefrenchclub.co.uk';
const ip = '192.0.2.10';
const addresses = {rateLimitIp: ip, turnstileIp: ip};
const payload = {
    origin,
    category: 'availability',
    fields: {name: '<b>Jane</b>', email: 'jane@example.com', message: 'Hello<script>ignore</script>\r\n<b>there</b>'},
    turnstileToken: 'widget-token',
};

test('cleans the enquiry and verifies Turnstile before sending email', async () => {
    const events: string[] = [];
    const sent: Enquiry[] = [];
    const submit = createContactSubmission([origin], async (token, hostname, visitorIp) => {
        assert.deepEqual([token, hostname, visitorIp], ['widget-token', origin, ip]);
        events.push('verify');
    }, async enquiry => {
        events.push('mail');
        sent.push(enquiry);
    });
    await submit(payload, addresses);

    assert.deepEqual(events, ['verify', 'mail']);
    assert.deepEqual(sent, [{
        origin,
        category: 'availability',
        name: 'Jane',
        email: 'jane@example.com',
        message: 'Hello\nthere',
    }]);
});

test('rejects disallowed origins, invalid fields and categories before external calls', async () => {
    const submit = createContactSubmission([origin], async () => assert.fail('Unexpected verification'),
        async () => assert.fail('Unexpected email'));
    await assert.rejects(submit({...payload, origin: 'other.example.com'}, addresses),
        {status: 403, code: 'forbidden-origin'});
    await assert.rejects(submit({...payload, category: 'unknown'}, addresses),
        {status: 400, code: 'invalid-category'});
    await assert.rejects(submit({...payload, fields: {...payload.fields, name: '<b></b>'}}, addresses),
        {status: 400, code: 'missing-fields'});
    await assert.rejects(submit({...payload, fields: {...payload.fields, email: 'jane@example.com\r\nBcc: fake@example.com'}}, addresses),
        {status: 400, code: 'invalid-email'});
    await assert.rejects(submit({...payload, fields: {...payload.fields, message: 'é'.repeat(1001)}}, addresses),
        {status: 400, code: 'message-too-long'});
    await assert.rejects(submit({...payload, fields: {...payload.fields, another: 42}}, addresses),
        {status: 400, code: 'invalid-payload'});
});

test('accepts an empty category and a message at the byte limit', async () => {
    const message = 'é'.repeat(1000);
    const sent: Enquiry[] = [];
    const submit = createContactSubmission([origin], createTurnstileVerifier({required: false}),
        async enquiry => { sent.push(enquiry); });
    await submit({...payload, category: '', turnstileToken: null, fields: {...payload.fields, message}}, addresses);
    assert.equal(sent[0].message, message);
    assert.equal(sent[0].category, '');
});

test('allows 20 submissions per IP and origin per 10-minute window', () => {
    let now = 0;
    const limiter = new ContactRateLimiter(() => now);
    for (let index = 0; index < 20; index++) limiter.consume(ip, origin);
    assert.throws(() => limiter.consume(ip, origin), {status: 429, details: {retryAfter: 600}});
    limiter.consume('192.0.2.11', origin);
    limiter.consume(ip, 'www.cafefrenchclub.co.uk');
    now = 599_999;
    assert.throws(() => limiter.consume(ip, origin), {status: 429, details: {retryAfter: 1}});
    now = 600_000;
    limiter.consume(ip, origin);
});

test('requires a token regardless of legacy client flags and checks the verified hostname', async () => {
    let attempts = 0;
    const verify = createTurnstileVerifier({required: true, secret: 'test-secret'}, async (url, options) => {
        attempts++;
        assert.equal(url, 'https://challenges.cloudflare.com/turnstile/v0/siteverify');
        assert.equal(options?.method, 'POST');
        assert.deepEqual(Object.fromEntries(options?.body as URLSearchParams), {
            secret: 'test-secret', response: 'widget-token', remoteip: ip,
        });
        return Response.json({success: true, hostname: origin});
    });
    let messages = 0;
    const submit = createContactSubmission([origin, 'other.example.com'], verify, async () => { messages++; });
    await assert.rejects(submit({...payload, turnstileToken: null, cloudflareEnabled: false}, addresses),
        {status: 400, code: 'missing-cloudflare-token'});
    assert.equal(attempts, 0);
    await assert.rejects(submit({...payload, origin: 'other.example.com'}, addresses),
        {status: 403, code: 'cloudflare-rejected', details: {errors: ['hostname-mismatch']}});
    await submit(payload, addresses);
    assert.equal(messages, 1);
});

test('distinguishes a rejected challenge from a verification outage', async () => {
    const rejected = createTurnstileVerifier({required: true, secret: 'test-secret'}, async () =>
        Response.json({success: false, 'error-codes': ['timeout-or-duplicate', 'unexpected-details']}));
    await assert.rejects(rejected('widget-token', origin),
        {status: 403, code: 'cloudflare-rejected', details: {errors: ['timeout-or-duplicate']}});
    const unavailable = createTurnstileVerifier({required: true, secret: 'test-secret'}, async () => {
        const cause = Object.assign(new Error('DNS lookup failed'), {code: 'ENOTFOUND'});
        throw new TypeError('Network unavailable', {cause});
    });
    await assert.rejects(unavailable('widget-token', origin), {
        status: 502, code: 'cloudflare-unreachable',
        details: {errors: ['siteverify-transport-error', 'ENOTFOUND']},
    });
});

test('distinguishes Siteverify HTTP errors, malformed replies, and internal failures', async () => {
    const cases = [
        [new Response(null, {status: 503}), 'siteverify-http-503'],
        [new Response('<html>Unexpected page</html>'), 'siteverify-invalid-response'],
        [Response.json({}), 'siteverify-invalid-response'],
        [Response.json({success: false, 'error-codes': ['internal-error']}), 'internal-error'],
    ] as const;
    for (const [response, error] of cases) {
        const verify = createTurnstileVerifier({required: true, secret: 'test-secret'}, async () => response);
        await assert.rejects(verify('widget-token', origin),
            {status: 502, code: 'cloudflare-unreachable', details: {errors: [error]}});
    }
});
