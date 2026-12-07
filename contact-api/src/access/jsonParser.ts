import express, {type RequestHandler} from 'express';
import type {Operation} from '../observability/operation';

export const requireJson: RequestHandler = (req, res, next) => {
    res.set('Cache-Control', 'no-store');
    if (req.is('application/json') === false) {
        const operation = res.locals.routeOperation as Operation;
        operation.complete(415);
        res.status(415).json({error: 'Expected application/json'});
        return;
    }
    next();
};

export const parseJson = express.json({limit: '32kb', inflate: false});
