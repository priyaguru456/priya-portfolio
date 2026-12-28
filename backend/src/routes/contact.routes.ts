import { Router } from 'express';
import type { AppEnv } from '../config/env';
import { createContactController } from '../controllers/contact.controller';
import { createContactRateLimiter } from '../middleware/rateLimit';
import type { ContactEmailSender } from '../services/mail.service';

export function createContactRouter(env: AppEnv, sendContactEmail: ContactEmailSender): Router {
  const router = Router();
  const contactRateLimiter = createContactRateLimiter(env);
  const handleContact = createContactController(sendContactEmail);

  router.post('/contact', contactRateLimiter, handleContact);

  return router;
}
