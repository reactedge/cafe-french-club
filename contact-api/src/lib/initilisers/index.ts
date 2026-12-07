import type {Application} from 'express';
import routes from '../../routes/index.js';
import {setupTelemetry} from '../../observability/tracing';
import {createRequestOperationMiddleware} from '../../observability/request-operation-middleware';

export const initialiseApp = (app: Application): void => {
    setupTelemetry(app);
    app.use(createRequestOperationMiddleware('contact.request'));
    routes(app);
};
