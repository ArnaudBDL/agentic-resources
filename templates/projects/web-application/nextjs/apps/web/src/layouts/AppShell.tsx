'use client';

import { useState, type ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import { Header } from './Header';
import { OffcanvasMenu } from './OffcanvasMenu';
import { BottomNav } from './BottomNav';

// Coquille cliente du layout racine : compose les layouts et
// porte l'état du menu mobile. Navigation mobile : offcanvas par
// défaut, barre basse selon l'application (choix à
// l'initialisation ; retirer BottomNav et has-bottom-nav si
// offcanvas seul).
export function AppShell({ children }: { children: ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const currentPath = usePathname() ?? '/';
  return (
    <div className="has-bottom-nav">
      <Header
        menuOpen={menuOpen}
        onOpenMenu={() => setMenuOpen(true)}
        currentPath={currentPath}
      />
      <OffcanvasMenu
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        currentPath={currentPath}
      />
      <main>{children}</main>
      <BottomNav
        menuOpen={menuOpen}
        onOpenMenu={() => setMenuOpen(true)}
        currentPath={currentPath}
      />
    </div>
  );
}
