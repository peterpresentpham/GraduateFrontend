import { useTranslation } from 'react-i18next';

/** Shown when a page crashes or its code cannot be downloaded. */
export function ErrorPage() {
  const { t } = useTranslation();
  return (
    <main role="alert" className="space-y-4 p-10 text-center">
      <p>{t('unexpectedError')}</p>
      <button type="button" className="btn btn-primary" onClick={() => window.location.reload()}>
        {t('retry')}
      </button>
    </main>
  );
}
