import { API_URL } from '../config';
import i18n from '../i18n';
import { endSession, getSession } from '../lib/session';

export class ApiError extends Error {
  constructor(
    message: string,
    readonly status: number
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

interface Envelope<T> {
  status: 'success' | 'failed';
  data: T;
}

type Params = Record<string, string>;

async function request<T>(method: string, path: string, body?: unknown, params?: Params) {
  const session = getSession();
  const headers: Record<string, string> = { Language: i18n.language };
  if (session) headers.Authorization = `Bearer ${session.token}`;
  if (body !== undefined) headers['Content-Type'] = 'application/json';
  const query = params ? `?${new URLSearchParams(params)}` : '';

  let response: Response;
  try {
    response = await fetch(`${API_URL}/${path}${query}`, {
      method,
      headers,
      body: body === undefined ? undefined : JSON.stringify(body),
    });
  } catch {
    throw new ApiError(i18n.t('networkError'), 0);
  }

  const envelope = (await response.json().catch(() => null)) as Envelope<T> | null;
  if (response.ok && envelope?.status === 'success') return envelope.data;

  // The session is gone: dropping it sends the user to the login page.
  if (response.status === 401 && session && getSession()?.token === session.token) endSession();
  const message = (envelope as Envelope<{ message?: string }> | null)?.data?.message;
  throw new ApiError(message ?? i18n.t('fail'), response.status);
}

export const api = {
  get: <T>(path: string, params?: Params) => request<T>('GET', path, undefined, params),
  post: <T>(path: string, body: unknown, params?: Params) => request<T>('POST', path, body, params),
  put: <T>(path: string, body: unknown = {}, params?: Params) =>
    request<T>('PUT', path, body, params),
  delete: <T>(path: string) => request<T>('DELETE', path),
};
