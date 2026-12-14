import { createServer } from 'node:http';
import express from 'express';
import { config } from './config';
import { createLogger } from './logger';
import { healthRouter } from './routes/health';

const log = createLogger('server');
const app = express();
app.disable('x-powered-by');
app.use(healthRouter);

const server = createServer(app);
server.on('error', (error) => {
  log.error('HTTP server failed', { error });
  process.exitCode = 1;
});

server.listen(config.port, () => {
  log.info('HTTP server started', { port: config.port });
});
