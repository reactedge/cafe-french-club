import cors from 'cors';
import {config, splitList} from '../config';

export function corsOptions() {
    return cors({
        origin: splitList(config.frontendUrl),
        methods: 'GET,HEAD,POST,OPTIONS',
        allowedHeaders: ['Content-Type'],
    });
}
