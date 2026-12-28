import request from 'supertest';
import { describe, expect, it, vi } from 'vitest';
import { createApp } from '../src/app';
import type { AppEnv } from '../src/config/env';
import {
  buildContactEmail,
  escapeHtml,
  MailConfigurationError,
  MailDeliveryError,
  stripHeaderControlChars,
} from '../src/services/mail.service';

const baseEnv: AppEnv = {
  port: 5000,
  nodeEnv: 'test',
  frontendOrigins: ['https://priyaguru.dev', 'http://localhost:5173'],
  mailHost: 'smtp.example.com',
  mailPort: 587,
  mailSecure: false,
  mailUser: 'sender@example.com',
  mailPass: 'app-password',
  contactReceiver: 'priyaguru389@gmail.com',
  rateLimitWindowMs: 60_000,
  rateLimitMax: 3,
};

const validPayload = {
  name: 'Aarav Sharma',
  email: 'aarav@example.com',
  company: 'Acme Tech',
  subject: 'Software Engineer Opportunity',
  message: 'Hi Priya, we would love to discuss a full-stack role with you.',
};

describe('Backend health & CORS', () => {
  it('returns healthy status and mailConfigured flag without leaking credentials', async () => {
    const app = createApp({ env: baseEnv, sendContactEmail: vi.fn() });
    const res = await request(app).get('/api/health');

    expect(res.status).toBe(200);
    expect(res.body.status).toBe('ok');
    expect(typeof res.body.mailConfigured).toBe('boolean');
    expect(res.body.mailConfigured).toBe(true);
    expect(res.body).not.toHaveProperty('mailPass');
    expect(res.body).not.toHaveProperty('mailUser');
  });

  it('flags placeholder SMTP credentials as unconfigured', async () => {
    const app = createApp({
      env: { ...baseEnv, mailUser: 'your_email@gmail.com', mailPass: 'your_gmail_app_password' },
      sendContactEmail: vi.fn(),
    });
    const res = await request(app).get('/api/health');

    expect(res.status).toBe(200);
    expect(res.body.mailConfigured).toBe(false);
  });

  it('flags empty MAIL_PASS as unconfigured even when MAIL_USER is set', async () => {
    const app = createApp({
      env: { ...baseEnv, mailUser: 'priyaguru389@gmail.com', mailPass: '' },
      sendContactEmail: vi.fn(),
    });
    const res = await request(app).get('/api/health');

    expect(res.status).toBe(200);
    expect(res.body.mailConfigured).toBe(false);
  });

  it('allows configured CORS origin and blocks unknown origin', async () => {
    const app = createApp({ env: baseEnv, sendContactEmail: vi.fn() });

    const allowed = await request(app)
      .get('/api/health')
      .set('Origin', 'https://priyaguru.dev');
    expect(allowed.status).toBe(200);
    expect(allowed.headers['access-control-allow-origin']).toBe('https://priyaguru.dev');

    const blocked = await request(app)
      .get('/api/health')
      .set('Origin', 'https://evil.example.org');
    expect(blocked.status).toBe(403);
    expect(blocked.body.success).toBe(false);
  });

  it('returns 404 for unknown routes', async () => {
    const app = createApp({ env: baseEnv, sendContactEmail: vi.fn() });
    const res = await request(app).get('/api/nonexistent');
    expect(res.status).toBe(404);
    expect(res.body.success).toBe(false);
  });
});

describe('POST /api/contact', () => {
  it('validates and dispatches a legitimate message', async () => {
    const sendMock = vi.fn().mockResolvedValue({ messageId: 'msg-12345' });
    const app = createApp({ env: baseEnv, sendContactEmail: sendMock });

    const res = await request(app)
      .post('/api/contact')
      .send(validPayload);

    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.referenceId).toBe('msg-12345');
    expect(sendMock).toHaveBeenCalledTimes(1);
    expect(sendMock).toHaveBeenCalledWith(expect.objectContaining({
      name: validPayload.name,
      email: validPayload.email,
      company: validPayload.company,
      subject: validPayload.subject,
    }));
  });

  it('accepts requests without optional company field', async () => {
    const sendMock = vi.fn().mockResolvedValue({ messageId: 'msg-no-company' });
    const app = createApp({ env: baseEnv, sendContactEmail: sendMock });

    const res = await request(app).post('/api/contact').send({
      name: 'Neha Verma',
      email: 'neha@example.com',
      subject: 'Collaboration',
      message: 'Would love to collaborate on a React and Node.js project.',
    });

    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(sendMock).toHaveBeenCalledTimes(1);
  });

  it('rejects missing/invalid fields with fieldErrors', async () => {
    const sendMock = vi.fn();
    const app = createApp({ env: baseEnv, sendContactEmail: sendMock });

    const res = await request(app).post('/api/contact').send({
      name: 'A',
      email: 'not-an-email',
      subject: 'Hi',
      message: 'Short',
    });

    expect(res.status).toBe(400);
    expect(res.body.success).toBe(false);
    expect(res.body.fieldErrors).toBeDefined();
    expect(res.body.fieldErrors.name).toBeDefined();
    expect(res.body.fieldErrors.email).toBeDefined();
    expect(res.body.fieldErrors.subject).toBeDefined();
    expect(res.body.fieldErrors.message).toBeDefined();
    expect(sendMock).not.toHaveBeenCalled();
  });

  it('rejects email header injection attempts (CRLF)', async () => {
    const sendMock = vi.fn();
    const app = createApp({ env: baseEnv, sendContactEmail: sendMock });

    const res = await request(app).post('/api/contact').send({
      ...validPayload,
      subject: 'Hello\r\nBcc: attacker@evil.com',
    });

    expect(res.status).toBe(400);
    expect(res.body.success).toBe(false);
    expect(sendMock).not.toHaveBeenCalled();
  });

  it('rejects honeypot spam submissions without sending email', async () => {
    const sendMock = vi.fn();
    const app = createApp({ env: baseEnv, sendContactEmail: sendMock });

    const res = await request(app).post('/api/contact').send({
      ...validPayload,
      website: 'https://spam.example.com',
    });

    expect(res.status).toBe(400);
    expect(res.body.success).toBe(false);
    expect(sendMock).not.toHaveBeenCalled();
  });

  it('returns 502 on SMTP delivery failure', async () => {
    const sendMock = vi.fn().mockRejectedValue(new MailDeliveryError());
    const app = createApp({ env: baseEnv, sendContactEmail: sendMock });

    const res = await request(app).post('/api/contact').send(validPayload);
    expect(res.status).toBe(502);
    expect(res.body.success).toBe(false);
    expect(res.body.error).toMatch(/unable to deliver/i);
  });

  it('returns 503 when SMTP is unconfigured', async () => {
    const sendMock = vi.fn().mockRejectedValue(new MailConfigurationError());
    const app = createApp({ env: baseEnv, sendContactEmail: sendMock });

    const res = await request(app).post('/api/contact').send(validPayload);
    expect(res.status).toBe(503);
    expect(res.body.success).toBe(false);
  });

  it('enforces rate limiting on POST /api/contact', async () => {
    const sendMock = vi.fn().mockResolvedValue({ messageId: 'msg-rl' });
    const app = createApp({ env: { ...baseEnv, rateLimitMax: 2 }, sendContactEmail: sendMock });

    const first = await request(app).post('/api/contact').send(validPayload);
    const second = await request(app).post('/api/contact').send(validPayload);
    const third = await request(app).post('/api/contact').send(validPayload);

    expect(first.status).toBe(200);
    expect(second.status).toBe(200);
    expect(third.status).toBe(429);
    expect(third.body.success).toBe(false);
    expect(sendMock).toHaveBeenCalledTimes(2);
  });
});

describe('Mail sanitization & HTML template', () => {
  it('escapes HTML tags and quotes to prevent XSS in email clients', () => {
    expect(escapeHtml('<script>alert("x")</script> & \'y\'')).toBe(
      '&lt;script&gt;alert(&quot;x&quot;)&lt;/script&gt; &amp; &#39;y&#39;',
    );
  });

  it('strips header control characters', () => {
    expect(stripHeaderControlChars('Hello\r\nWorld\0!')).toBe('Hello World !');
  });

  it('renders sanitized HTML and plain text email content', () => {
    const content = buildContactEmail(
      {
        name: 'Priya <Test>',
        email: 'test@example.com',
        company: 'Demo & Co',
        subject: 'Hello <b>World</b>',
        message: 'Line 1\n<img src=x onerror=alert(1)>',
        website: '',
      },
      new Date('2026-12-24T10:00:00.000Z'),
    );

    expect(content.html).toContain('Priya &lt;Test&gt;');
    expect(content.html).toContain('Demo &amp; Co');
    expect(content.html).not.toContain('<img src=x');
    expect(content.html).toContain('Line 1<br />&lt;img src=x onerror=alert(1)&gt;');
    expect(content.text).toContain('test@example.com');
  });
});
