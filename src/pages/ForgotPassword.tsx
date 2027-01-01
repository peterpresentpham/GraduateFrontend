import { useMutation } from '@tanstack/react-query';
import { type FormEvent, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useNavigate } from 'react-router';
import { toast } from 'react-toastify';
import { api } from '../api/client';
import background from '../assets/bk_login.jpg';
import { Field, PasswordInput, TextInput, isStrongPassword } from '../components/Field';
import { Header } from '../components/Layout';
import { Page } from '../components/Page';

/** Ask for a code by email, check it, then choose a new password. */
export default function ForgotPassword() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [step, setStep] = useState<'username' | 'code' | 'password'>('username');
  const [username, setUsername] = useState('');
  const [code, setCode] = useState('');
  const [password, setPassword] = useState('');
  const [confirmation, setConfirmation] = useState('');

  const sendCode = useMutation({
    mutationFn: () => api.put('forget-password/send-code', { username }),
    onSuccess: () => setStep('code'),
  });
  const verifyCode = useMutation({
    mutationFn: () => api.put('forget-password/verify-code', { username, code }),
    onSuccess: () => setStep('password'),
  });
  const resetPassword = useMutation({
    mutationFn: () => api.put('forget-password/create', { username, code, newPassword: password }),
    onSuccess: () => {
      toast.success(t('success'));
      void navigate('/login');
    },
  });
  const current = { username: sendCode, code: verifyCode, password: resetPassword }[step];

  const isWeak = password !== '' && !isStrongPassword(password);
  const isMismatch = confirmation !== '' && confirmation !== password;
  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (step === 'password' && (!isStrongPassword(password) || password !== confirmation)) return;
    current.mutate();
  };

  return (
    <>
      <Header />
      <main
        className="flex min-h-[calc(100vh-7rem)] items-center justify-center bg-cover bg-center p-4"
        style={{ backgroundImage: `url(${background})` }}
      >
        <div className="w-full max-w-md rounded-lg bg-primary-50 p-8 shadow-xl">
          <Page title={t('givePassword')}>
            <form onSubmit={onSubmit} className="space-y-4">
              {step === 'username' && (
                <Field label={t('username')}>
                  <TextInput
                    required
                    autoComplete="username"
                    value={username}
                    onChange={(event) => setUsername(event.target.value)}
                  />
                </Field>
              )}
              {step === 'code' && (
                <>
                  <p>{t('checkMailForgetPassword')}</p>
                  <Field label={t('activeCode')}>
                    <TextInput
                      required
                      inputMode="numeric"
                      autoComplete="one-time-code"
                      pattern="\d{6}"
                      maxLength={6}
                      value={code}
                      onChange={(event) => setCode(event.target.value)}
                    />
                  </Field>
                  <button
                    type="button"
                    className="link"
                    disabled={sendCode.isPending}
                    onClick={() =>
                      sendCode.mutate(undefined, { onSuccess: () => toast.info(t('codeResent')) })
                    }
                  >
                    {t('resendActiveCode')}
                  </button>
                </>
              )}
              {step === 'password' && (
                <>
                  <Field label={t('newPassword')} error={isWeak && t('requirePatternPassword')}>
                    <PasswordInput
                      required
                      autoComplete="new-password"
                      value={password}
                      onChange={(event) => setPassword(event.target.value)}
                    />
                  </Field>
                  <Field
                    label={t('confirmPassword')}
                    error={isMismatch && t('requireConfirmPassword')}
                  >
                    <PasswordInput
                      required
                      autoComplete="new-password"
                      value={confirmation}
                      onChange={(event) => setConfirmation(event.target.value)}
                    />
                  </Field>
                </>
              )}
              {current.error && (
                <p role="alert" className="text-negative">
                  {current.error.message}
                </p>
              )}
              <button className="btn btn-primary w-full" disabled={current.isPending}>
                {t(current.isPending ? 'loading' : 'continue')}
              </button>
            </form>
            <Link to="/login" className="link block text-center">
              {t('login')}
            </Link>
          </Page>
        </div>
      </main>
    </>
  );
}
