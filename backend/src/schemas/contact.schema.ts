import { z } from 'zod';

const HEADER_CONTROL_CHARS = /[\r\n\0]/;

const safeSingleLine = (label: string, min: number, max: number) =>
  z
    .string({ error: `${label} is required.` })
    .trim()
    .min(min, `${label} must be at least ${min} characters.`)
    .max(max, `${label} must be at most ${max} characters.`)
    .refine((val) => !HEADER_CONTROL_CHARS.test(val), {
      message: `${label} contains invalid characters.`,
    });

export const contactSchema = z.object({
  name: safeSingleLine('Name', 2, 100),
  email: z
    .string({ error: 'Email is required.' })
    .trim()
    .max(254, 'Email must be at most 254 characters.')
    .refine((val) => !HEADER_CONTROL_CHARS.test(val), {
      message: 'Email contains invalid characters.',
    })
    .pipe(z.email({ error: 'Please provide a valid email address.' })),
  company: z
    .string()
    .trim()
    .max(120, 'Company must be at most 120 characters.')
    .refine((val) => !HEADER_CONTROL_CHARS.test(val), {
      message: 'Company contains invalid characters.',
    })
    .optional()
    .or(z.literal('')),
  subject: safeSingleLine('Subject', 3, 150),
  message: z
    .string({ error: 'Message is required.' })
    .trim()
    .min(10, 'Message must be at least 10 characters.')
    .max(5000, 'Message must be at most 5000 characters.'),
  // Anti-spam honeypot (must stay empty for legitimate visitors)
  website: z.string().max(200).optional().or(z.literal('')),
});

export type ContactPayload = z.infer<typeof contactSchema>;
