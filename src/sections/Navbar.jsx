import { useState } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { navLinks, profile } from '../data/profile';
import ThemeToggle from '../components/ThemeToggle';
export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line/60 bg-night/80 backdrop-blur">
      <nav
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5"
        aria-label="Navigation principale"
      >
        <a href="#accueil" className="font-display text-lg font-bold">
          {profile.shortName}
        </a>
        <ul className="hidden items-center gap-7 md:flex">
          {navLinks.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="text-sm text-mist hover:text-fg">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <a href={profile.cv} download className="btn-primary hidden md:inline-flex">
            <Download size={16} />
            Télécharger mon CV
          </a>
          <button
            className="grid h-10 w-10 place-items-center md:hidden"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </nav>
      {open && (
        <ul className="space-y-1 border-t border-line bg-night px-5 pb-5 pt-2 md:hidden">
          {navLinks.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={() => setOpen(false)}
                className="block py-2 text-mist hover:text-fg"
              >
                {l.label}
              </a>
            </li>
          ))}
          <li className="pt-2">
            <a href={profile.cv} download className="btn-primary">
              <Download size={16} />
              Télécharger mon CV
            </a>
          </li>
        </ul>
      )}
    </header>
  );
}
