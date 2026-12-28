import cors from 'cors';
import express, { type Express } from 'express';
import helmet from 'helmet';
import { type AppEnv, isMailConfigured, loadEnv } from './config/env';
import { errorHandler, notFoundHandler } from './middleware/errorHandler';
import { createContactRouter } from './routes/contact.routes';
import { type ContactEmailSender, createContactEmailSender } from './services/mail.service';

export interface CreateAppOptions {
  env?: AppEnv;
  sendContactEmail?: ContactEmailSender;
}

export function createApp(options: CreateAppOptions = {}): Express {
  const env = options.env ?? loadEnv();
  const sendContactEmail = options.sendContactEmail ?? createContactEmailSender(env);
  const app = express();

  app.set('trust proxy', 1);
  app.disable('x-powered-by');

  app.use(helmet());
  app.use(
    cors({
      origin(origin, callback) {
        if (!origin) {
          callback(null, true);
          return;
        }
        const normalized = origin.replace(/\/$/, '');
        if (env.frontendOrigins.includes(normalized)) {
          callback(null, true);
          return;
        }
        callback(new Error('CORS_NOT_ALLOWED'));
      },
      methods: ['GET', 'POST', 'OPTIONS'],
      allowedHeaders: ['Content-Type'],
      maxAge: 86400,
    }),
  );

  app.use(express.json({ limit: '16kb' }));
  app.use(express.urlencoded({ extended: false, limit: '16kb' }));

  app.get('/api/health', (_req, res) => {
    res.status(200).json({
      status: 'ok',
      service: 'priya-guru-portfolio-api',
      mailConfigured: isMailConfigured(env),
      timestamp: new Date().toISOString(),
    });
  });

  app.use('/api', createContactRouter(env, sendContactEmail));

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}
