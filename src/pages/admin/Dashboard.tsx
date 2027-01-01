import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';
import { navigation } from '../../components/Layout';
import { Page } from '../../components/Page';

export default function Dashboard() {
  const { t } = useTranslation();
  return (
    <Page title={t('homepage')}>
      <ul className="grid grid-cols-2 gap-5 lg:grid-cols-4">
        {navigation.admin
          .filter(({ to }) => to !== '/admin/dashboard')
          .map(({ to, text, icon: Icon }) => (
            <li key={to}>
              <Link
                to={to}
                className="card flex h-full flex-col items-center gap-3 py-8 text-center font-semibold hover:bg-primary-200"
              >
                <span className="text-accent">
                  <Icon size={56} aria-hidden />
                </span>
                {t(text)}
              </Link>
            </li>
          ))}
      </ul>
    </Page>
  );
}
