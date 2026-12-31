import { useEffect, useState } from 'react';
type Theme = 'dark' | 'light' | 'system';
// Selecteur dark/light/systeme, defaut systeme, choix memorise.
export function ThemeSelector() {
  const [theme, setTheme] = useState<Theme>(
    () => (localStorage.getItem('theme') as Theme) || 'system');
  useEffect(() => {
    const dark = theme === 'dark' || (theme === 'system' &&
      matchMedia('(prefers-color-scheme: dark)').matches);
    document.documentElement.dataset.bsTheme = dark ? 'dark' : 'light';
    localStorage.setItem('theme', theme);
  }, [theme]);
  return (<label>Theme <select value={theme}
    onChange={(e) => setTheme(e.target.value as Theme)}>
    <option value="system">Systeme</option>
    <option value="light">Clair</option>
    <option value="dark">Sombre</option></select></label>);
}
