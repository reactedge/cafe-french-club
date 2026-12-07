import assert from 'node:assert/strict';
import test from 'node:test';
import {createEnquirySender} from '../src/model/contact/mail';

const options = {
    apiKey: 'test-key',
    adminEmail: 'admin@example.com',
    categoryRecipients: '{}',
};
const enquiry = {
    name: 'Jane',
    email: 'jane@example.com',
    message: 'Are evening lessons available?',
    category: 'availability',
    origin: 'cafefrenchclub.co.uk',
};

test('sends the PHP template payload to Brevo over HTTPS', async () => {
    let requests = 0;
    const send = createEnquirySender(options, async (url, init) => {
        requests++;
        assert.equal(url, 'https://api.brevo.com/v3/smtp/email');
        assert.equal(init?.method, 'POST');
        assert.equal(init.redirect, 'error');
        assert.ok(init.signal instanceof AbortSignal);
        const headers = new Headers(init.headers);
        assert.equal(headers.get('api-key'), 'test-key');
        assert.equal(headers.get('Content-Type'), 'application/json');
        assert.deepEqual(JSON.parse(String(init.body)), {
            templateId: 1,
            to: [{email: 'admin@example.com'}],
            params: enquiry,
        });
        return Response.json({messageId: 'test-message-id'}, {status: 201});
    });

    await send(enquiry);
    assert.equal(requests, 1);
});

test('preserves category-specific recipients when configured', async () => {
    let recipient;
    const send = createEnquirySender({
        ...options,
        categoryRecipients: '{"availability":"lessons@example.com"}',
    }, async (_url, init) => {
        recipient = JSON.parse(String(init?.body)).to;
        return Response.json({messageId: 'test-message-id'}, {status: 201});
    });

    await send(enquiry);
    assert.deepEqual(recipient, [{email: 'lessons@example.com'}]);
});

test('maps provider rejection and transport failure to the same contact error', async () => {
    const sendRejected = createEnquirySender(options, async () =>
        Response.json({message: 'Private error details'}, {status: 401}));
    const sendUnavailable = createEnquirySender(options, async () => {
        throw new TypeError('Unable to connect');
    });
    const expected = {status: 500, code: 'send-failed', message: 'Send failed'};

    await assert.rejects(sendRejected(enquiry), expected);
    await assert.rejects(sendUnavailable(enquiry), expected);
});
