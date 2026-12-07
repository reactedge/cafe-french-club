import type {ErrorRequestHandler} from 'express';
import {ContactError} from './model/contact/types';
import type {Operation} from './observability/operation';

const requestErrors: Readonly<Record<number, string | undefined>> = {
    400: 'Invalid payload',
    413: 'Payload too large',
    415: 'Unsupported request encoding',
};

export const handleRequestError: ErrorRequestHandler = (error: unknown, _req, res, next) => {
    if (res.headersSent) return next(error);

    const operation = res.locals.routeOperation as Operation;
    if (error instanceof ContactError) {
        operation.setAttribute('contact.error.code', error.code);
        operation.complete(error.status);
        const {retryAfter, errors} = error.details ?? {};
        if (retryAfter !== undefined) res.set('Retry-After', String(retryAfter));
        res.status(error.status).json({error: error.message, reason: error.code, errors});
        return;
    }

    const status = requestErrorStatus(error);
    operation.complete(status);
    res.status(status).json({error: requestErrors[status] ?? 'Unable to process request'});
};

function requestErrorStatus(error: unknown): number {
    if (typeof error !== 'object' || error === null || !('status' in error)) return 500;
    const {status} = error;
    return typeof status === 'number' && requestErrors[status] ? status : 500;
}
