import type { ErrorRequestHandler, RequestHandler } from 'express';
import { ZodError } from 'zod';
import { MailConfigurationError, MailDeliveryError } from '../services/mail.service';

export const notFoundHandler: RequestHandler = (_req, res) => {
  res.status(404).json({
    success: false,
    error: 'Route not found.',
  });
};

export const errorHandler: ErrorRequestHandler = (err, _req, res, _next) => {
  if (err instanceof ZodError) {
    res.status(400).json({
      success: false,
      error: 'Please review the highlighted fields and try again.',
      fieldErrors: err.issues.reduce<Record<string, string>>((acc, issue) => {
        const key = String(issue.path[0] ?? 'form');
        if (!acc[key]) {
          acc[key] = issue.message;
        }
        return acc;
      }, {}),
    });
    return;
  }

  if (err instanceof SyntaxError && 'status' in err && (err as { status?: number }).status === 400) {
    res.status(400).json({
      success: false,
      error: 'Invalid JSON payload.',
    });
    return;
  }

  if (typeof err === 'object' && err !== null && 'type' in err && (err as { type?: string }).type === 'entity.too.large') {
    res.status(413).json({
      success: false,
      error: 'Request payload is too large.',
    });
    return;
  }

  if (err instanceof MailConfigurationError || err instanceof MailDeliveryError) {
    res.status(err.statusCode).json({
      success: false,
      error: err.message,
    });
    return;
  }

  if (err instanceof Error && err.message === 'CORS_NOT_ALLOWED') {
    res.status(403).json({
      success: false,
      error: 'Origin is not permitted by CORS policy.',
    });
    return;
  }

  console.error('[server] unexpected error');
  res.status(500).json({
    success: false,
    error: 'An unexpected server error occurred. Please try again later.',
  });
};
