import nodemailer, { type Transporter } from 'nodemailer';
import { isMailConfigured, type AppEnv } from '../config/env';
import type { ContactPayload } from '../schemas/contact.schema';

export class MailConfigurationError extends Error {
  public readonly statusCode = 503;

  constructor(message = 'Email service is not configured on the server.') {
    super(message);
    this.name = 'MailConfigurationError';
  }
}

export class MailDeliveryError extends Error {
  public readonly statusCode = 502;

  constructor(message = 'Unable to deliver your message right now. Please try again later.') {
    super(message);
    this.name = 'MailDeliveryError';
  }
}

export function stripHeaderControlChars(value: string): string {
  return value.replace(/[\r\n\0]+/g, ' ').trim();
}

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export interface EmailContent {
  subject: string;
  text: string;
  html: string;
}

export function buildContactEmail(payload: ContactPayload, submittedAt: Date): EmailContent {
  const safeName = stripHeaderControlChars(payload.name);
  const safeEmail = stripHeaderControlChars(payload.email);
  const safeCompany = payload.company ? stripHeaderControlChars(payload.company) : '';
  const safeSubject = stripHeaderControlChars(payload.subject);
  const formattedTime = new Intl.DateTimeFormat('en-IN', {
    dateStyle: 'full',
    timeStyle: 'long',
    timeZone: 'Asia/Kolkata',
  }).format(submittedAt);

  const htmlName = escapeHtml(safeName);
  const htmlEmail = escapeHtml(safeEmail);
  const htmlCompany = safeCompany ? escapeHtml(safeCompany) : 'Not provided';
  const htmlSubject = escapeHtml(safeSubject);
  const htmlMessage = escapeHtml(payload.message).replace(/\r?\n/g, '<br />');
  const htmlTime = escapeHtml(formattedTime);

  const mailSubject = `[Portfolio Contact] ${safeSubject} — ${safeName}`;

  const text = [
    'New portfolio contact submission',
    '--------------------------------',
    `Name: ${safeName}`,
    `Email: ${safeEmail}`,
    `Company: ${safeCompany || 'Not provided'}`,
    `Subject: ${safeSubject}`,
    `Submitted At: ${formattedTime}`,
    '',
    'Message:',
    payload.message,
  ].join('\n');

  const html = `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${htmlSubject}</title>
  </head>
  <body style="margin:0;padding:0;background-color:#0b0b0f;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#f3f4f6;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#0b0b0f;padding:32px 16px;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;background-color:#12121a;border:1px solid #27273a;border-radius:16px;overflow:hidden;">
            <tr>
              <td style="padding:28px 32px;background:linear-gradient(135deg,#1f1733 0%,#12121a 100%);border-bottom:1px solid #27273a;">
                <p style="margin:0 0 8px 0;font-size:11px;letter-spacing:0.18em;text-transform:uppercase;color:#a78bfa;font-weight:600;">
                  Portfolio Inquiry
                </p>
                <h1 style="margin:0;font-size:22px;line-height:1.3;color:#ffffff;font-weight:600;">
                  ${htmlSubject}
                </h1>
              </td>
            </tr>
            <tr>
              <td style="padding:28px 32px;">
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="margin-bottom:24px;">
                  <tr>
                    <td style="padding:8px 0;width:120px;font-size:13px;color:#9ca3af;vertical-align:top;">Sender</td>
                    <td style="padding:8px 0;font-size:14px;color:#f9fafb;font-weight:500;">${htmlName}</td>
                  </tr>
                  <tr>
                    <td style="padding:8px 0;width:120px;font-size:13px;color:#9ca3af;vertical-align:top;">Reply-To</td>
                    <td style="padding:8px 0;font-size:14px;color:#c4b5fd;">
                      <a href="mailto:${htmlEmail}" style="color:#c4b5fd;text-decoration:none;">${htmlEmail}</a>
                    </td>
                  </tr>
                  <tr>
                    <td style="padding:8px 0;width:120px;font-size:13px;color:#9ca3af;vertical-align:top;">Company</td>
                    <td style="padding:8px 0;font-size:14px;color:#e5e7eb;">${htmlCompany}</td>
                  </tr>
                  <tr>
                    <td style="padding:8px 0;width:120px;font-size:13px;color:#9ca3af;vertical-align:top;">Submitted</td>
                    <td style="padding:8px 0;font-size:13px;color:#d1d5db;">${htmlTime}</td>
                  </tr>
                </table>

                <div style="padding:20px;background-color:#0d0d14;border:1px solid #262638;border-radius:12px;">
                  <p style="margin:0 0 10px 0;font-size:11px;letter-spacing:0.14em;text-transform:uppercase;color:#9ca3af;font-weight:600;">
                    Message
                  </p>
                  <p style="margin:0;font-size:15px;line-height:1.7;color:#f3f4f6;">
                    ${htmlMessage}
                  </p>
                </div>
              </td>
            </tr>
            <tr>
              <td style="padding:18px 32px;background-color:#0f0f17;border-top:1px solid #222233;font-size:12px;color:#9ca3af;">
                Sent directly via Priya Guru&rsquo;s portfolio contact form. No message data was stored in a database.
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;

  return { subject: mailSubject, text, html };
}

export type ContactEmailSender = (payload: ContactPayload) => Promise<{ messageId: string }>;

export function createMailTransporter(env: AppEnv): Transporter {
  return nodemailer.createTransport({
    host: env.mailHost,
    port: env.mailPort,
    secure: env.mailSecure,
    auth: {
      user: env.mailUser,
      pass: env.mailPass,
    },
    connectionTimeout: 10000,
    greetingTimeout: 10000,
    socketTimeout: 15000,
  });
}

export function createContactEmailSender(env: AppEnv): ContactEmailSender {
  let transporter: Transporter | null = null;

  return async (payload: ContactPayload) => {
    if (!isMailConfigured(env)) {
      throw new MailConfigurationError();
    }

    if (!transporter) {
      transporter = createMailTransporter(env);
    }

    const emailContent = buildContactEmail(payload, new Date());
    const safeReplyTo = stripHeaderControlChars(payload.email);

    try {
      const info = await transporter.sendMail({
        from: `"Priya Guru Portfolio" <${stripHeaderControlChars(env.mailUser)}>`,
        to: stripHeaderControlChars(env.contactReceiver),
        replyTo: safeReplyTo,
        subject: emailContent.subject,
        text: emailContent.text,
        html: emailContent.html,
      });

      if (!info.messageId) {
        throw new MailDeliveryError();
      }

      return { messageId: info.messageId };
    } catch (error) {
      if (error instanceof MailConfigurationError || error instanceof MailDeliveryError) {
        throw error;
      }

      const code = typeof error === 'object' && error !== null && 'code' in error ? String((error as { code?: unknown }).code) : 'SMTP_ERROR';
      console.error(`[mail] delivery failed (${code})`);
      throw new MailDeliveryError();
    }
  };
}
