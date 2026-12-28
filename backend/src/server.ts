import { createApp } from './app';
import { isMailConfigured, loadEnv } from './config/env';

const env = loadEnv();
const app = createApp({ env });

const server = app.listen(env.port, () => {
  console.info(
    `[server] listening on port ${env.port} (env=${env.nodeEnv}, mailConfigured=${isMailConfigured(env)})`,
  );
});

const shutdown = (signal: string) => {
  console.info(`[server] received ${signal}, closing gracefully`);
  server.close(() => {
    process.exit(0);
  });
};

process.on('SIGTERM', () => shutdown('SIGTERM'));
process.on('SIGINT', () => shutdown('SIGINT'));
