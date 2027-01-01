import { useMutation, useQuery } from '@tanstack/react-query';
import { type ChangeEvent, type FormEvent, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { toast } from 'react-toastify';
import { api } from '../api/client';
import { queries, queryClient } from '../api/queries';
import type { User } from '../api/types';
import { Avatar } from '../components/Avatar';
import { Field, PasswordInput, TextInput, isStrongPassword } from '../components/Field';
import { DarkDimmedTheme, DarkTheme, LightTheme } from '../components/Illustrations';
import { Page, Section } from '../components/Page';
import { Loaded } from '../components/Status';
import { isUploadEnabled } from '../config';
import { languages } from '../i18n';
import { renewToken } from '../lib/session';
import { type Theme, themes, useTheme } from '../lib/theme';

const MAX_PICTURE_BYTES = 500 * 1024;
const THEME_PREVIEWS = { light: LightTheme, dark: DarkTheme, amoled: DarkDimmedTheme };

function AccountForm({ user }: { user: User }) {
  const { t } = useTranslation();
  const [username, setUsername] = useState(user.username);

  const save = useMutation({
    mutationFn: (changes: { username?: string; avatar_url?: string }) => api.put('user', changes),
    onSuccess: async () => {
      await queryClient.invalidateQueries(queries.profile());
      toast.success(t('success'));
    },
    onError: (error) => toast.error(error.message),
  });
  const upload = useMutation({
    mutationFn: async (file: File) => (await import('../lib/upload')).uploadPicture(file),
    onSuccess: (avatar_url) => save.mutate({ avatar_url }),
    onError: () => toast.error(t('fail')),
  });

  const onPicture = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    if (!file.type.startsWith('image/')) toast.error(t('notFilePhoto'));
    else if (file.size > MAX_PICTURE_BYTES) toast.error(t('overSizeFilePhoto'));
    else upload.mutate(file);
  };

  return (
    <form
      className="flex flex-wrap items-center gap-8"
      onSubmit={(event: FormEvent) => {
        event.preventDefault();
        save.mutate({ username });
      }}
    >
      <div className="space-y-2 text-center">
        <Avatar url={user.avatar_url} name={user.name} className="size-28 rounded-full text-3xl" />
        {isUploadEnabled && (
          <label className="link cursor-pointer">
            {t(upload.isPending ? 'uploading' : 'changePicture')}
            <input type="file" accept="image/*" className="sr-only" onChange={onPicture} />
          </label>
        )}
      </div>
      <div className="w-full max-w-sm space-y-4">
        <Field label={t('username')}>
          <TextInput
            required
            pattern="[\p{L}\p{N}_.\-]{3,50}"
            title={t('usernameRule')}
            value={username}
            onChange={(event) => setUsername(event.target.value)}
          />
        </Field>
        <button className="btn btn-primary" disabled={save.isPending || username === user.username}>
          {t('save')}
        </button>
      </div>
    </form>
  );
}

function PasswordForm() {
  const { t } = useTranslation();
  const [isOpen, setOpen] = useState(false);
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmation, setConfirmation] = useState('');

  const close = () => {
    setOpen(false);
    setOldPassword('');
    setNewPassword('');
    setConfirmation('');
  };
  const change = useMutation({
    mutationFn: () => api.put<{ token: string }>('change-password', { oldPassword, newPassword }),
    onSuccess: ({ token }) => {
      // Every earlier session has just ended, this one included.
      renewToken(token);
      toast.success(t('success'));
      close();
    },
    onError: (error) => toast.error(error.message),
  });

  if (!isOpen) {
    return (
      <button type="button" className="btn btn-secondary" onClick={() => setOpen(true)}>
        {t('changePassword')}
      </button>
    );
  }
  const isWeak = newPassword !== '' && !isStrongPassword(newPassword);
  const isMismatch = confirmation !== '' && confirmation !== newPassword;
  return (
    <form
      className="max-w-sm space-y-4"
      onSubmit={(event) => {
        event.preventDefault();
        if (isStrongPassword(newPassword) && newPassword === confirmation) change.mutate();
      }}
    >
      <Field label={t('currentPassword')}>
        <PasswordInput
          required
          autoComplete="current-password"
          value={oldPassword}
          onChange={(event) => setOldPassword(event.target.value)}
        />
      </Field>
      <Field label={t('newPassword')} error={isWeak && t('requirePatternPassword')}>
        <PasswordInput
          required
          autoComplete="new-password"
          value={newPassword}
          onChange={(event) => setNewPassword(event.target.value)}
        />
      </Field>
      <Field label={t('confirmPassword')} error={isMismatch && t('requireConfirmPassword')}>
        <PasswordInput
          required
          autoComplete="new-password"
          value={confirmation}
          onChange={(event) => setConfirmation(event.target.value)}
        />
      </Field>
      <div className="flex gap-2">
        <button className="btn btn-primary" disabled={change.isPending}>
          {t('changePassword')}
        </button>
        <button type="button" className="btn btn-secondary" onClick={close}>
          {t('cancel')}
        </button>
      </div>
    </form>
  );
}

function ThemePicker() {
  const { t } = useTranslation();
  const [theme, setTheme] = useTheme();
  const names: Record<Theme, string> = {
    light: t('lightTheme'),
    dark: t('darkTheme'),
    amoled: t('amoledTheme'),
  };
  return (
    <div className="flex flex-wrap gap-4">
      {themes.map((item) => {
        const Preview = THEME_PREVIEWS[item];
        return (
          <button
            key={item}
            type="button"
            aria-pressed={theme === item}
            onClick={() => setTheme(item)}
            className={`overflow-hidden rounded-md border-2 ${theme === item ? 'border-accent' : 'border-primary-300'}`}
          >
            <Preview />
            <span className="block border-t border-primary-300 p-2">{names[item]}</span>
          </button>
        );
      })}
    </div>
  );
}

export default function Setting() {
  const { t, i18n } = useTranslation();
  const profile = useQuery(queries.profile());
  return (
    <Page title={t('setting')}>
      <Section title={t('account')}>
        <Loaded query={profile}>{(user) => <AccountForm key={user.username} user={user} />}</Loaded>
      </Section>
      <Section title={t('secure')}>
        <PasswordForm />
      </Section>
      <Section title={t('language')}>
        <select
          className="field max-w-sm"
          aria-label={t('language')}
          value={i18n.language}
          onChange={(event) => void i18n.changeLanguage(event.target.value)}
        >
          {languages.map(({ code, name }) => (
            <option key={code} value={code}>
              {name}
            </option>
          ))}
        </select>
      </Section>
      <Section title={t('theme')}>
        <ThemePicker />
      </Section>
    </Page>
  );
}
