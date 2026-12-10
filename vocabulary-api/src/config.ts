import dotenv from 'dotenv';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

dotenv.config({quiet: true});

const serviceDirectory = fileURLToPath(new URL('../', import.meta.url));
const vocabularyDirectory = path.resolve(serviceDirectory, 'cdn/vocabularytrainer');

export const config = {
    port: Number(process.env.PORT ?? '8000'),
    frontendUrl: process.env.FRONTEND_URL ??
        'http://localhost:5173,http://127.0.0.1:5173',
    vocabularyDirectory,
    multiLevelWordsFile: path.join(vocabularyDirectory, 'word.multi.json'),
    route: {servicePrefix: ''},
    observability: {
        otelHost: process.env.OTEL_HOST ?? 'http://localhost:4318',
        serviceName: process.env.OTEL_SERVICE_NAME ?? 'reactedge-vocabularytrainer',
    },
};
