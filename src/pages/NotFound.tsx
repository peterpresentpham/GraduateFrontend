import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';
import { Page } from '../components/Page';

export function NotFound() {
  const { t } = useTranslation();
  return (
    <main className="p-10 text-center">
      <Page title={t('pageNotFound')}>
        <Link to="/" className="link">
          {t('homepage')}
        </Link>
      </Page>
    </main>
  );
}
