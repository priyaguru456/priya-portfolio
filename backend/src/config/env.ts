import dotenv from 'dotenv';

dotenv.config();

export interface AppEnv {
  port: number;
  nodeEnv: string;
  frontendOrigins: string[];
  mailHost: string;
  mailPort: number;
  mailSecure: boolean;
  mailUser: string;
  mailPass: string;
  contactReceiver: string;
  rateLimitWindowMs: number;
  rateLimitMax: number;
}

function parseOrigins(raw: string | undefined, nodeEnv: string): string[] {
  const configured = (raw ?? '')
    .split(',')
    .map((origin) => origin.trim().replace(/\/$/, ''))
    .filter(Boolean);

  if (nodeEnv !== 'production') {
    const devOrigins = ['http://localhost:5173', 'http://127.0.0.1:5173', 'http://localhost:4173'];
    return Array.from(new Set([...configured, ...devOrigins]));
  }

  return Array.from(new Set(configured));
}

export function loadEnv(): AppEnv {
  const nodeEnv = process.env.NODE_ENV ?? 'development';
  const mailPort = Number(process.env.MAIL_PORT ?? '587');
  const rateLimitWindowMs = Number(process.env.CONTACT_RATE_LIMIT_WINDOW_MS ?? String(15 * 60 * 1000));
  const rateLimitMax = Number(process.env.CONTACT_RATE_LIMIT_MAX ?? '5');

  return {
    port: Number(process.env.PORT ?? '5000'),
    nodeEnv,
    frontendOrigins: parseOrigins(process.env.FRONTEND_URL, nodeEnv),
    mailHost: (process.env.MAIL_HOST ?? '').trim(),
    mailPort: Number.isFinite(mailPort) && mailPort > 0 ? mailPort : 587,
    mailSecure: mailPort === 465,
    mailUser: (process.env.MAIL_USER ?? '').trim(),
    // Strip spaces in case a 16-character Gmail App Password is pasted in 4x4 grouped form
    mailPass: (process.env.MAIL_PASS ?? '').replace(/\s+/g, ''),
    contactReceiver: (process.env.CONTACT_RECEIVER ?? 'priyaguru389@gmail.com').trim(),
    rateLimitWindowMs: Number.isFinite(rateLimitWindowMs) && rateLimitWindowMs > 0 ? rateLimitWindowMs : 900000,
    rateLimitMax: Number.isFinite(rateLimitMax) && rateLimitMax > 0 ? rateLimitMax : 5,
  };
}

const PLACEHOLDER_PATTERN = /(your_email|your_gmail_app_password|your_app_password|placeholder|changeme)/i;

export function isMailConfigured(env: AppEnv): boolean {
  if (!env.mailHost || !env.mailUser || !env.mailPass || !env.contactReceiver) {
    return false;
  }
  if (PLACEHOLDER_PATTERN.test(env.mailUser) || PLACEHOLDER_PATTERN.test(env.mailPass)) {
    return false;
  }
  return true;
}
