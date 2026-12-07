import type { Request, Response } from 'express';
import { isIP } from 'node:net';
import { config } from '../config';
import { createContactSubmission, type SubmitContact } from '../model/contact/contact-submission';
import type { Operation } from '../observability/operation';

const loopbackAddresses = new Set(['127.0.0.1', '::1', '::ffff:127.0.0.1']);

export class ContactHandler {
    constructor(private readonly submitContact: SubmitContact = createContactSubmission()) { }

    status = (_req: Request, res: Response): void => {
        const operation = res.locals.routeOperation as Operation;
        operation.succeed();
        res.json({ status: 'ok' });
    };

    send = async (req: Request, res: Response): Promise<void> => {
        const operation = res.locals.routeOperation as Operation;
        await this.submitContact(req.body, clientAddresses(req));
        operation.complete(200);
        res.json({ status: 'ok' });
    };
}

function clientAddresses(req: Request) {
    const peer = req.socket.remoteAddress;
    const isLoopback = peer !== undefined && loopbackAddresses.has(peer);
    const forwardedIp = req.get('X-Contact-Client-IP');
    if (config.trustRelayIp && isLoopback && forwardedIp && isIP(forwardedIp)) {
        return { rateLimitIp: forwardedIp, turnstileIp: forwardedIp };
    }
    return {
        rateLimitIp: peer ?? 'unknown',
        turnstileIp: isLoopback ? undefined : peer,
    };
}
