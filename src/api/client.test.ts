import { afterEach, describe, expect, it, vi } from 'vitest';
import '../i18n';
import { getSession, startSession } from '../lib/session';
import { api } from './client';

const respond = (status: number, body: unknown) => {
  const fetchMock = vi.fn<typeof fetch>(async () => Response.json(body, { status }));
  vi.stubGlobal('fetch', fetchMock);
  return fetchMock;
};
const logIn = () =>
  startSession({ token: 'abc', user: { username: 'a', role: ['user', 'admin'] } });

afterEach(() => vi.unstubAllGlobals());

describe('api', () => {
  it('sends the token and returns the data', async () => {
    logIn();
    const fetchMock = respond(200, { status: 'success', data: [1] });
    await expect(api.get('semester/all', { a: 'b c' })).resolves.toEqual([1]);
    const [url, options] = fetchMock.mock.calls[0]!;
    expect(url).toBe('http://localhost:8080/v1/semester/all?a=b+c');
    expect(options?.headers).toMatchObject({ Authorization: 'Bearer abc', Language: 'vi' });
  });

  it('throws the message of the server', async () => {
    respond(409, { status: 'failed', data: { message: 'Đã tồn tại' } });
    await expect(api.post('publication', {})).rejects.toThrow('Đã tồn tại');
  });

  it('ends the session when the server no longer accepts it', async () => {
    logIn();
    respond(401, { status: 'failed', data: { message: 'x' } });
    await expect(api.get('user/profile')).rejects.toThrow('x');
    expect(getSession()).toBeNull();
  });

  it('explains a connection problem and keeps the session', async () => {
    logIn();
    vi.stubGlobal('fetch', vi.fn<typeof fetch>().mockRejectedValue(new TypeError()));
    await expect(api.get('user/profile')).rejects.toThrow('Không kết nối được máy chủ');
    expect(getSession()).not.toBeNull();
  });
});

it('refuses accounts without a role this app knows', () => {
  expect(startSession({ token: 't', user: { username: 'a', role: ['user'] } })).toBe(false);
});
