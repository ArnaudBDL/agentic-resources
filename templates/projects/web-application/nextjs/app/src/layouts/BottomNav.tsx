'use client';

import { BOTTOM_NAV_LINKS } from './navigation';

// Layout : barre de navigation basse mobile, selon l'application
// (actions principales au pouce, icône et libellé toujours
// visible, safe-area dans le SCSS). Coexiste avec l'offcanvas :
// barre = principal, offcanvas = reste (entrée « Menu »).
// Retirer ce composant si le choix est offcanvas seul.
interface BottomNavProps {
  menuOpen: boolean;
  onOpenMenu: () => void;
  currentPath?: string;
}

export function BottomNav({ menuOpen, onOpenMenu, currentPath = '/' }: BottomNavProps) {
  return (
    <nav className="layout-bottom-nav" aria-label="Navigation principale mobile">
      <ul className="layout-bottom-nav__list">
        {BOTTOM_NAV_LINKS.map((link) => (
          <li key={link.href}>
            <a
              className={`layout-bottom-nav__link${
                link.href === currentPath ? ' is-active' : ''
              }`}
              href={link.href}
              aria-current={link.href === currentPath ? 'page' : undefined}
            >
              <span className="layout-bottom-nav__icon" aria-hidden="true">
                {link.icon}
              </span>
              <span>{link.label}</span>
            </a>
          </li>
        ))}
        <li>
          <button
            className="layout-bottom-nav__link"
            type="button"
            aria-expanded={menuOpen}
            aria-controls="offcanvas-menu"
            aria-label="Ouvrir le menu"
            onClick={onOpenMenu}
          >
            <span className="layout-bottom-nav__icon" aria-hidden="true">☰</span>
            <span>Menu</span>
          </button>
        </li>
      </ul>
    </nav>
  );
}
