import { useTranslation } from 'react-i18next';

export function Loading() {
  const { t } = useTranslation();
  return <output className="block p-10 text-center">{t('loading')}…</output>;
}
