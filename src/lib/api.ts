export class ApiClientError extends Error {
  constructor(message: string, public status: number, public code?: string) { super(message); }
}

const apiBase = import.meta.env.VITE_API_URL ?? '';

export async function apiRequest<T>(path: string, options: RequestInit = {}): Promise<T> {
  const response = await fetch(`${apiBase}${path}`, {
    ...options,
    credentials: 'include',
    headers: { ...(options.body ? { 'Content-Type': 'application/json' } : {}), ...options.headers },
  });
  if (response.status === 204) return undefined as T;
  const payload = await response.json().catch(() => ({}));
  if (!response.ok) throw new ApiClientError(payload.message || 'The request could not be completed.', response.status, payload.errorCode);
  return payload as T;
}

export type SessionUser = { id: string; name: string; email: string };
export type ServerKey = { id: string; name: string; prefix: string; mode: 'Sandbox' | 'Live'; scopes: string[]; active: boolean; created: string; lastUsed: string | null };
export type RequestHistoryItem = { id: string; type: string; key: string; mode: 'Sandbox' | 'Live'; result: string; statusCode: number; duration: string; time: string };
export type UsageResponse = { summary: { total: number; successes: number; failures: number; avgLatency: number }; history: RequestHistoryItem[] };

export const scopeNames: Record<string, string> = {
  'raw-nin': 'NIN', sharecode: 'Share code', 'phone-verification': 'Phone', 'demography-search': 'Demography',
};
export const scopeIds: Record<string, string> = Object.fromEntries(Object.entries(scopeNames).map(([id, label]) => [label, id]));
