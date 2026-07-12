const env = (import.meta as unknown as { env?: Record<string, string | undefined> }).env;
const configuredApiBase = env?.VITE_API_BASE_URL ?? process.env.VITE_API_BASE_URL;

export const apiBaseUrl = configuredApiBase?.replace(/\/$/, "") ?? "";

export type ContactPayload = {
  name: string;
  email: string;
  subject?: string;
  message: string;
  company?: string;
  source?: string;
};

export async function submitContactMessage(payload: ContactPayload) {
  const response = await fetch(`${apiBaseUrl}/api/contact`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  const body = (await response.json().catch(() => ({}))) as {
    error?: string;
    fields?: Record<string, string>;
  };

  if (!response.ok) {
    const fieldMessage = body.fields ? Object.values(body.fields)[0] : null;
    throw new Error(fieldMessage ?? body.error ?? "Could not send contact message");
  }

  return body;
}
