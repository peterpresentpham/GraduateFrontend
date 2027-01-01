import { useState } from 'react';

export const themes = ['light', 'dark', 'amoled'] as const;
export type Theme = (typeof themes)[number];

const KEY = 'theme';

export function savedTheme(): Theme {
  const saved = localStorage.getItem(KEY)?.toLowerCase();
  return themes.find((theme) => theme === saved) ?? 'light';
}

export function applyTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  localStorage.setItem(KEY, theme);
}

export function useTheme() {
  const [theme, setTheme] = useState(savedTheme);
  return [
    theme,
    (next: Theme) => {
      applyTheme(next);
      setTheme(next);
    },
  ] as const;
}
