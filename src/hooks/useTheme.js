import { createContext, useContext } from 'react';

export const ThemeContext = createContext(null);

/** Donne accès au thème actuel ('dark' | 'light') et à la fonction toggleTheme. */
export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme doit être utilisé dans <ThemeProvider>');
  return ctx;
}
