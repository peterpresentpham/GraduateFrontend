import { type ComponentType, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  MdAnalytics,
  MdArticle,
  MdDashboard,
  MdGroups,
  MdHome,
  MdLogout,
  MdMenu,
  MdMenuBook,
  MdNotifications,
  MdSchool,
  MdSettings,
} from 'react-icons/md';
import { Link, NavLink, Navigate, Outlet, useLocation } from 'react-router';
import { queryClient } from '../api/queries';
import type { Role } from '../api/types';
import footerImage from '../assets/footer.png';
import headerImage from '../assets/header_background.png';
import logo from '../assets/logo.png';
import { endSession, homeOf, useSession } from '../lib/session';

interface NavItem {
  to: string;
  text: string;
  icon: ComponentType<{ size?: number; 'aria-hidden'?: boolean }>;
}

export const navigation: Record<Role, NavItem[]> = {
  student: [
    { to: '/student/home', text: 'homepage', icon: MdHome },
    { to: '/student/courses', text: 'courses', icon: MdMenuBook },
    { to: '/student/setting', text: 'setting', icon: MdSettings },
  ],
  teacher: [
    { to: '/teacher/home', text: 'homepage', icon: MdHome },
    { to: '/teacher/publication', text: 'publication', icon: MdArticle },
    { to: '/teacher/courses', text: 'courses', icon: MdMenuBook },
    { to: '/teacher/evaluate', text: 'evaluate', icon: MdAnalytics },
    { to: '/teacher/announcements', text: 'announcements', icon: MdNotifications },
    { to: '/teacher/setting', text: 'setting', icon: MdSettings },
  ],
  admin: [
    { to: '/admin/dashboard', text: 'homepage', icon: MdDashboard },
    { to: '/admin/teacher/evaluate', text: 'evaluateTeachers', icon: MdAnalytics },
    { to: '/admin/teacher/list', text: 'teacherInfo', icon: MdSchool },
    { to: '/admin/teacher/publication-list', text: 'publicationList', icon: MdArticle },
    { to: '/admin/student/list', text: 'aboutStudent', icon: MdGroups },
    { to: '/admin/courses', text: 'courses', icon: MdMenuBook },
    { to: '/admin/announcements', text: 'announcements', icon: MdNotifications },
    { to: '/admin/setting', text: 'setting', icon: MdSettings },
  ],
};

export const logOut = () => {
  endSession();
  // The next person on this computer must not see cached data.
  queryClient.clear();
};

export const Header = () => (
  <header
    className="flex h-24 items-center bg-cover px-6 sm:h-28 lg:px-24"
    style={{ backgroundImage: `url(${headerImage})` }}
  >
    <Link to="/">
      <img src={logo} alt="Đại học Bách khoa Hà Nội" width={477} height={80} />
    </Link>
  </header>
);

export function Footer() {
  const { t } = useTranslation();
  return (
    <footer
      className="h-44 bg-[#aa261b] bg-center bg-no-repeat pt-4 text-center text-sm text-white"
      style={{ backgroundImage: `url(${footerImage})` }}
    >
      <p className="font-bold">{t('HanoiUniversityScience')}</p>
      <p>{t('universityAddress')}</p>
    </footer>
  );
}

/** The frame around the pages of one role. Anyone else is sent to where they belong. */
export function RoleLayout({ allow }: { allow: Role }) {
  const { t } = useTranslation();
  const session = useSession();
  const location = useLocation();
  const [isMenuOpen, setMenuOpen] = useState(false);

  if (!session) return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  if (session.role !== allow) return <Navigate to={homeOf(session.role)} replace />;

  const itemClass = 'flex w-full items-center gap-3 rounded-lg px-3 py-2.5 font-semibold';
  return (
    <>
      <Header />
      <div className="min-h-screen lg:grid lg:grid-cols-[15rem_minmax(0,1fr)]">
        <nav aria-label={t('menu')} className="bg-primary-100 p-3">
          <button
            type="button"
            className={`${itemClass} lg:hidden`}
            aria-expanded={isMenuOpen}
            onClick={() => setMenuOpen(!isMenuOpen)}
          >
            <MdMenu size={24} aria-hidden /> {t('menu')}
          </button>
          <ul className={`space-y-1 lg:block ${isMenuOpen ? '' : 'hidden'}`}>
            {navigation[allow].map(({ to, text, icon: Icon }) => (
              <li key={to}>
                <NavLink
                  to={to}
                  onClick={() => setMenuOpen(false)}
                  className={({ isActive }) =>
                    `${itemClass} ${isActive ? 'bg-red-700 text-white' : 'hover:bg-primary-200'}`
                  }
                >
                  <Icon size={22} aria-hidden /> {t(text)}
                </NavLink>
              </li>
            ))}
            <li>
              <button
                type="button"
                onClick={logOut}
                className={`${itemClass} hover:bg-primary-200`}
              >
                <MdLogout size={22} aria-hidden /> {t('logout')}
              </button>
            </li>
          </ul>
        </nav>
        <main className="min-w-0 p-5">
          <Outlet />
        </main>
      </div>
      <Footer />
    </>
  );
}
