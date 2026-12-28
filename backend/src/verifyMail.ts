import { isMailConfigured, loadEnv } from './config/env';
import { createContactEmailSender, createMailTransporter } from './services/mail.service';

async function main() {
  const env = loadEnv();

  if (!isMailConfigured(env)) {
    console.error(
      [
        '[verify-mail] SMTP is not fully configured yet in backend/.env.',
        `  MAIL_HOST        = ${env.mailHost || '(missing)'}`,
        `  MAIL_PORT        = ${env.mailPort}`,
        `  MAIL_USER        = ${env.mailUser ? 'SET' : '(missing)'}`,
        `  MAIL_PASS        = ${env.mailPass ? 'SET (placeholder?)' : '(missing)'}`,
        `  CONTACT_RECEIVER = ${env.contactReceiver || '(missing)'}`,
        '',
        'Next step:',
        '1. Go to https://myaccount.google.com/apppasswords (enable 2-Step Verification if prompted).',
        '2. Create an App Password named "Portfolio Contact".',
        '3. Paste the 16-character password into MAIL_PASS in backend/.env (spaces are OK).',
        '4. Re-run: npm run verify-mail',
      ].join('\n'),
    );
    process.exit(1);
  }

  console.info('[verify-mail] Verifying SMTP connection...');
  const transporter = createMailTransporter(env);
  await transporter.verify();
  console.info('[verify-mail] SMTP authentication succeeded.');

  const sendTest = process.argv.includes('--send');
  if (!sendTest) {
    console.info('[verify-mail] Run `npm run verify-mail -- --send` to deliver a test email.');
    return;
  }

  console.info(`[verify-mail] Sending test email to ${env.contactReceiver}...`);
  const sendContactEmail = createContactEmailSender(env);
  const result = await sendContactEmail({
    name: 'Portfolio Verification',
    email: env.contactReceiver,
    company: 'Local Setup Test',
    subject: 'Portfolio Email Delivery Check',
    message:
      'Success! Your portfolio contact form backend is properly connected to Gmail SMTP and delivering directly to your inbox with no database storage.',
    website: '',
  });
  console.info(`[verify-mail] Test email sent successfully (messageId=${result.messageId}).`);
}

main().catch((error: unknown) => {
  const code =
    typeof error === 'object' && error !== null && 'code' in error
      ? String((error as { code?: unknown }).code)
      : 'UNKNOWN';
  const message = error instanceof Error ? error.message : 'Unexpected error';
  console.error(`[verify-mail] Failed (${code}): ${message}`);
  process.exit(1);
});
