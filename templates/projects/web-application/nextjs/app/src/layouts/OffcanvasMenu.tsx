'use client';

import { useEffect, useRef } from 'react';
import { NAV_LINKS } from './navigation';

// Layout : menu mobile en offcanvas (défaut mobile), tiroir
// latéral. Fermeture Échap / clic extérieur / navigation, focus
// piégé dans le panneau puis rendu au bouton d'ouverture,
// défilement du fond bloqué, refermeture au retour desktop.
interface OffcanvasMenuProps {
  open: boolean;
  onClose: () => void;
  currentPath?: string;
}

export function OffcanvasMenu({ open, onClose, currentPath = '/' }: OffcanvasMenuProps) {
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    document.body.classList.add('offcanvas-open');
    const panel = panelRef.current;
    const focusables = () =>
      panel
        ? Array.from(
            panel.querySelectorAll<HTMLElement>(
              'a[href], button:not([disabled])',
            ),
          )
        : [];
    focusables()[0]?.focus();

    function onKeydown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'Tab') {
        const items = focusables();
        if (!items.length) return;
        const first = items[0];
        const last = items[items.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    }
    // Retour au breakpoint desktop : refermer proprement.
    // Breakpoint aligné sur le jeton SCSS du projet.
    const desktop = window.matchMedia('(min-width: 48.01rem)');
    const onBreakpoint = (event: MediaQueryListEvent) => {
      if (event.matches) onClose();
    };
    document.addEventListener('keydown', onKeydown);
    desktop.addEventListener('change', onBreakpoint);
    return () => {
      document.removeEventListener('keydown', onKeydown);
      desktop.removeEventListener('change', onBreakpoint);
      document.body.classList.remove('offcanvas-open');
      previouslyFocused?.focus();
    };
  }, [open, onClose]);

  return (
    <div className={`layout-offcanvas${open ? ' is-open' : ''}`} data-offcanvas>
      <button
        className="layout-offcanvas__backdrop"
        type="button"
        aria-label="Fermer le menu"
        tabIndex={-1}
        onClick={onClose}
      />
      <div
        className="layout-offcanvas__panel"
        id="offcanvas-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        ref={panelRef}
      >
        <div className="layout-offcanvas__header">
          <span className="layout-offcanvas__title">Menu</span>
          <button
            className="layout-offcanvas__close"
            type="button"
            aria-label="Fermer le menu"
            onClick={onClose}
          >
            ×
          </button>
        </div>
        <nav aria-label="Navigation mobile">
          <ul className="layout-offcanvas__list">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  className={`layout-offcanvas__link${
                    link.href === currentPath ? ' is-active' : ''
                  }`}
                  href={link.href}
                  aria-current={link.href === currentPath ? 'page' : undefined}
                  onClick={onClose}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </div>
  );
}
