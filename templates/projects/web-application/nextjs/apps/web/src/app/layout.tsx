import type { ReactNode } from 'react';
import { AppShell } from '../layouts/AppShell';
import '../styles/main.scss';

// Layout racine (App Router) : document, styles globaux SCSS et
// coquille de navigation (voir layouts/AppShell.tsx).
export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr">
      <body>
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
