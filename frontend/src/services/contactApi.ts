export interface ContactRequest {
  name: string;
  email: string;
  company?: string;
  subject: string;
  message: string;
  website?: string;
}

export interface ContactApiResponse {
  success: boolean;
  message?: string;
  error?: string;
  referenceId?: string;
  fieldErrors?: Record<string, string>;
}

const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL as string | undefined)?.replace(/\/$/, '') || 'http://localhost:5000/api';

export async function submitContactForm(
  payload: ContactRequest,
  signal?: AbortSignal,
): Promise<ContactApiResponse> {
  const response = await fetch(`${API_BASE_URL}/contact`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
    signal,
  });

  let data: ContactApiResponse | null;
  try {
    data = (await response.json()) as ContactApiResponse;
  } catch {
    data = null;
  }

  if (!response.ok || !data?.success) {
    return {
      success: false,
      error:
        data?.error ||
        (response.status === 429
          ? 'Too many requests. Please wait a moment before sending another message.'
          : 'Unable to send your message right now. Please try emailing, calling, or messaging on WhatsApp directly.'),
      fieldErrors: data?.fieldErrors,
    };
  }

  return data;
}
