import express, {type Application} from 'express';
import access from '../access/index.js';
import {config} from '../config';
import {ContactHandler} from '../controller/contact-handler';
import {handleRequestError} from '../error-handler';
import {corsOptions} from '../lib/cors-setup';
import {createRouteOperationMiddleware} from '../observability/request-operation-middleware';

export const setupContactRoutes = (app: Application): void => {
    const router = express.Router();
    router.use(corsOptions());

    const handler = new ContactHandler();
    router.get('/status', createRouteOperationMiddleware('contact.status'), handler.status);
    router.post(
        '/send/message',
        createRouteOperationMiddleware('contact.send'),
        ...access,
        handler.send,
        handleRequestError,
    );

    app.use(config.route.contactPrefix, router);
};
