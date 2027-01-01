import { useMutation } from '@tanstack/react-query';
import { type FormEvent, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, Navigate, useLocation } from 'react-router';
import { api } from '../api/client';
import type { LoginResult } from '../api/types';
import background from '../assets/bk_login.jpg';
import { Field, PasswordInput, TextInput } from '../components/Field';
import { MicrosoftSvg } from '../components/Illustrations';
import { Header } from '../components/Layout';
import { Page } from '../components/Page';
import { isMicrosoftEnabled } from '../config';
import { homeOf, startSession, useSession } from '../lib/session';

export function Login() {
  const { t } = useTranslation();
  const session = useSession();
  const location = useLocation();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const login = useMutation({
    mutationFn: async (method: 'password' | 'microsoft') => {
      let result: LoginResult;
      if (method === 'microsoft') {
        const { getMicrosoftToken } = await import('../lib/microsoft');
        const idToken = await getMicrosoftToken();
        if (!idToken) return;
        result = await api.post<LoginResult>('microsoft-login', { idToken });
      } else {
        result = await api.post<LoginResult>('login', { username, password });
      }
      if (!startSession(result)) throw new Error(t('unsupportedRole'));
    },
  });

  if (session) {
    // Back to the page that asked for a login, unless it belongs to another role.
    const from = (location.state as { from?: string } | null)?.from;
    return (
      <Navigate to={from?.startsWith(`/${session.role}/`) ? from : homeOf(session.role)} replace />
    );
  }

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    login.mutate('password');
  };

  return (
    <>
      <Header />
      <main
        className="flex min-h-[calc(100vh-7rem)] items-center justify-center bg-cover bg-center p-4"
        style={{ backgroundImage: `url(${background})` }}
      >
        <div className="w-full max-w-md rounded-lg bg-primary-50 p-8 shadow-xl">
          <Page title={t('login')}>
            <form onSubmit={onSubmit} className="space-y-4">
              <Field label={t('usernameOrEmail')}>
                <TextInput
                  required
                  autoComplete="username"
                  value={username}
                  onChange={(event) => setUsername(event.target.value)}
                />
              </Field>
              <Field label={t('password')}>
                <PasswordInput
                  required
                  autoComplete="current-password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                />
              </Field>
              {login.error && (
                <p role="alert" className="text-negative">
                  {login.error.message}
                </p>
              )}
              <button className="btn btn-primary w-full" disabled={login.isPending}>
                {t(login.isPending ? 'loading' : 'login')}
              </button>
            </form>
            {isMicrosoftEnabled && (
              <button
                type="button"
                className="btn btn-secondary w-full"
                disabled={login.isPending}
                onClick={() => login.mutate('microsoft')}
              >
                <MicrosoftSvg size="20" /> {t('loginMicrosoft')}
              </button>
            )}
            <Link to="/forget-password" className="link block text-center">
              {t('forgotPassword')}
            </Link>
          </Page>
        </div>
      </main>
    </>
  );
}
