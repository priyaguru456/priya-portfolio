import { rateLimit } from 'express-rate-limit';
import type { AppEnv } from '../config/env';

export function createContactRateLimiter(env: AppEnv) {
  return rateLimit({
    windowMs: env.rateLimitWindowMs,
    limit: env.rateLimitMax,
    standardHeaders: 'draft-8',
    legacyHeaders: false,
    message: {
      success: false,
      error: 'Too many messages sent from this IP. Please wait a few minutes or reach out via email, phone, or WhatsApp.',
    },
  });
}
