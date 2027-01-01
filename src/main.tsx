import { QueryClientProvider } from '@tanstack/react-query';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { RouterProvider, createBrowserRouter } from 'react-router';
import { ToastContainer } from 'react-toastify';
import { queryClient } from './api/queries';
import './i18n';
import { applyTheme, savedTheme } from './lib/theme';
import { routes } from './routes';
import './styles.css';

applyTheme(savedTheme());

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={createBrowserRouter(routes)} />
      <ToastContainer position="bottom-right" autoClose={4000} />
    </QueryClientProvider>
  </StrictMode>
);
