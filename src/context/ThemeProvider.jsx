import { useCallback, useEffect, useMemo, useState } from 'react';
import { ThemeContext } from '../hooks/useTheme';

const STORAGE_KEY = 'theme';
const THEME_COLORS = { dark: '#060a17', light: '#f6f8fc' };

// Le script de index.html a déjà choisi le thème : on lit simplement la classe posée sur <html>.
const readInitialTheme = () => (document.documentElement.classList.contains('dark') ? 'dark' : 'light');

export default function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(readInitialTheme);

  // Applique le thème à toute la page
  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', THEME_COLORS[theme]);
  }, [theme]);

  // Tant que le visiteur n'a rien choisi, on suit le thème de son système
  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = (e) => {
      try {
        if (localStorage.getItem(STORAGE_KEY)) return;
      } catch {
        /* stockage indisponible : on suit le système */
      }
      setTheme(e.matches ? 'dark' : 'light');
    };
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, []);

  const toggleTheme = useCallback(() => {
    const next = theme === 'dark' ? 'light' : 'dark';
    const root = document.documentElement;
    root.classList.add('theme-transition');
    window.setTimeout(() => root.classList.remove('theme-transition'), 350);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* navigation privée : le thème change quand même, sans être mémorisé */
    }
    setTheme(next);
  }, [theme]);

  const value = useMemo(() => ({ theme, toggleTheme }), [theme, toggleTheme]);
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}
