import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../hooks/useTheme';

/** Bouton Soleil (en mode sombre) / Lune (en mode clair). */
export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';
  const icon = 'absolute transition-all duration-300 ease-out motion-reduce:transition-none';
  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? 'Activer le mode clair' : 'Activer le mode sombre'}
      title={isDark ? 'Mode clair' : 'Mode sombre'}
      className="relative grid h-10 w-10 place-items-center overflow-hidden rounded-lg border border-line text-mist transition hover:border-electric hover:text-electric"
    >
      <Sun size={18} aria-hidden className={`${icon} ${isDark ? 'rotate-0 scale-100 opacity-100' : '-rotate-90 scale-50 opacity-0'}`} />
      <Moon size={18} aria-hidden className={`${icon} ${isDark ? 'rotate-90 scale-50 opacity-0' : 'rotate-0 scale-100 opacity-100'}`} />
    </button>
  );
}
