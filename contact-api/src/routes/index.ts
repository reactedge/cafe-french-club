import type {Application} from 'express';
import {setupContactRoutes} from './contactRouter';

export default (app: Application): void => {
    setupContactRoutes(app);
};
