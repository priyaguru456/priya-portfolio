import type { RequestHandler } from 'express';
import { contactSchema } from '../schemas/contact.schema';
import type { ContactEmailSender } from '../services/mail.service';

export function createContactController(sendContactEmail: ContactEmailSender): RequestHandler {
  return async (req, res, next) => {
    try {
      const parsed = contactSchema.parse(req.body ?? {});

      if (parsed.website && parsed.website.trim().length > 0) {
        res.status(400).json({
          success: false,
          error: 'Unable to process this submission.',
        });
        return;
      }

      const result = await sendContactEmail(parsed);
      console.info('[contact] email dispatched');

      res.status(200).json({
        success: true,
        message: 'Thank you! Your message has been sent directly to Priya Guru.',
        referenceId: result.messageId,
      });
    } catch (error) {
      next(error);
    }
  };
}
