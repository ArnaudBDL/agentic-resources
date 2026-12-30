import { useState } from 'react';
import { Header } from './layouts/Header';
import { OffcanvasMenu } from './layouts/OffcanvasMenu';
import { BottomNav } from './layouts/BottomNav';

// Composant racine : compose les layouts, branche les routes par
// feature après le cadrage. Navigation mobile : offcanvas par
// défaut, barre basse selon l'application (choix à
// l'initialisation ; retirer BottomNav et has-bottom-nav si
// offcanvas seul). currentPath : à brancher sur le routeur retenu.
export function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const currentPath = window.location.pathname;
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
      <main>
        <h1>{'<nom-du-projet>'}</h1>
        <p>Page de démarrage générée depuis le starter React + Vite.</p>
      </main>
      <BottomNav
        menuOpen={menuOpen}
        onOpenMenu={() => setMenuOpen(true)}
        currentPath={currentPath}
      />
    </div>
  );
}
