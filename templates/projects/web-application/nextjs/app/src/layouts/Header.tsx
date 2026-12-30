'use client';

import { NAV_LINKS } from './navigation';

// Layout : en-tête du site. Mobile : bouton d'ouverture de
// l'offcanvas (défaut), navigation desktop masquée (voir SCSS).
interface HeaderProps {
  menuOpen: boolean;
  onOpenMenu: () => void;
  currentPath?: string;
}

export function Header({ menuOpen, onOpenMenu, currentPath = '/' }: HeaderProps) {
  return (
    <header className="site-header">
      <button
        className="site-header__menu-button"
        type="button"
        aria-expanded={menuOpen}
        aria-controls="offcanvas-menu"
        aria-label="Ouvrir le menu"
        onClick={onOpenMenu}
      >
        <span aria-hidden="true">☰</span>
      </button>
      <a href="/">{'<nom-application>'}</a>
      <nav className="site-header__nav" aria-label="Navigation principale">
        {NAV_LINKS.map((link) => (
          <a
            key={link.href}
            href={link.href}
            aria-current={link.href === currentPath ? 'page' : undefined}
          >
            {link.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
