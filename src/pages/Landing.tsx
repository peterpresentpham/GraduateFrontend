import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';
import { LandingIllustration } from '../components/LandingIllustration';
import { Footer, Header } from '../components/Layout';
import { APP_NAME } from '../config';
import { homeOf, useSession } from '../lib/session';

export default function Landing() {
  const { t } = useTranslation();
  const session = useSession();
  return (
    <>
      <title>{APP_NAME}</title>
      <Header />
      <main className="mx-auto grid max-w-6xl items-center gap-10 p-8 py-14 lg:grid-cols-2">
        <div className="space-y-6">
          <h1 className="text-3xl leading-snug font-bold">{t('appDescription')}</h1>
          <Link
            to={session ? homeOf(session.role) : '/login'}
            className="btn border-red-700 bg-red-700 px-8 text-lg text-white hover:bg-red-800"
          >
            {t(session ? 'continue' : 'login')}
          </Link>
        </div>
        <div aria-hidden>
          <LandingIllustration />
        </div>
      </main>
      <Footer />
    </>
  );
}
