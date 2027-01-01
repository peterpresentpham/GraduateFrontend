import type { ComponentType } from 'react';
import type { RouteObject } from 'react-router';
import { RoleLayout } from './components/Layout';
import { ErrorPage } from './pages/ErrorPage';
import { Loading } from './pages/Loading';
import { Login } from './pages/Login';
import { NotFound } from './pages/NotFound';

/** Each page is downloaded when it is first opened. */
const page = (load: () => Promise<{ default: ComponentType }>) => async () => ({
  Component: (await load()).default,
});
const announcements = page(() => import('./pages/Announcements'));
const setting = page(() => import('./pages/Setting'));

export const routes: RouteObject[] = [
  {
    errorElement: <ErrorPage />,
    hydrateFallbackElement: <Loading />,
    children: [
      { path: '/', lazy: page(() => import('./pages/Landing')) },
      { path: '/login', element: <Login /> },
      { path: '/forget-password', lazy: page(() => import('./pages/ForgotPassword')) },
      {
        path: '/student',
        element: <RoleLayout allow="student" />,
        children: [
          { path: 'home', lazy: page(() => import('./pages/student/Home')) },
          { path: 'courses', lazy: page(() => import('./pages/student/Courses')) },
          { path: 'setting', lazy: setting },
        ],
      },
      {
        path: '/teacher',
        element: <RoleLayout allow="teacher" />,
        children: [
          { path: 'home', lazy: page(() => import('./pages/teacher/Home')) },
          { path: 'publication', lazy: page(() => import('./pages/teacher/Publications')) },
          { path: 'courses', lazy: page(() => import('./pages/teacher/Courses')) },
          { path: 'evaluate', lazy: page(() => import('./pages/teacher/Evaluation')) },
          { path: 'announcements', lazy: announcements },
          { path: 'setting', lazy: setting },
        ],
      },
      {
        path: '/admin',
        element: <RoleLayout allow="admin" />,
        children: [
          { path: 'dashboard', lazy: page(() => import('./pages/admin/Dashboard')) },
          { path: 'teacher/evaluate', lazy: page(() => import('./pages/admin/Evaluations')) },
          { path: 'teacher/list', lazy: page(() => import('./pages/admin/Teachers')) },
          {
            path: 'teacher/publication-list',
            lazy: page(() => import('./pages/admin/Publications')),
          },
          { path: 'student/list', lazy: page(() => import('./pages/admin/Students')) },
          { path: 'courses', lazy: page(() => import('./pages/admin/Courses')) },
          { path: 'announcements', lazy: announcements },
          { path: 'setting', lazy: setting },
        ],
      },
      { path: '*', element: <NotFound /> },
    ],
  },
];
