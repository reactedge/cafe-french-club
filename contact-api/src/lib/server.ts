import express from 'express';
import { once } from 'node:events';
import type { Server } from 'node:http';
import { config } from '../config';
import { initialiseApp } from './initilisers';
import type { OpenTelemetryObserver } from '../observability/activity';

export const startServer = async (): Promise<void> => {
    const app = express();
    const port = config.port;

    initialiseApp(app);
    const telemetry = app.locals.telemetry as OpenTelemetryObserver;
    const attributes = { 'server.port': port };
    const server = app.listen(port, '127.0.0.1');
    try {
        await once(server, 'listening');
    } catch (error) {
        telemetry.startOperation('contact.server.failed', attributes).fail(error);
        throw error;
    }
    telemetry.logObservation('contact.server.started', attributes);
    registerShutdown(server, telemetry);
};

function registerShutdown(server: Server, telemetry: OpenTelemetryObserver): void {
    const shutdown = () => {
        server.close(error => {
            if (error) {
                process.exitCode = 1;
                return;
            }
            telemetry.logObservation('contact.server.stopped');
        });
    };
    process.once('SIGINT', shutdown);
    process.once('SIGTERM', shutdown);
}
