// Source unique de navigation : header desktop, offcanvas mobile
// et barre basse affichent ces destinations, jamais des listes
// recopiées qui divergent. Adapter aux routes réelles du projet.
export interface NavLink {
  href: string;
  label: string;
  icon?: string;
}

export const NAV_LINKS: NavLink[] = [
  { href: '/', label: 'Accueil' },
  { href: '/aide', label: 'Aide' },
  { href: '/connexion', label: 'Se connecter' },
];

// Actions principales au pouce pour la barre basse (3 à 5 entrées).
export const BOTTOM_NAV_LINKS: NavLink[] = [
  { href: '/', label: 'Accueil', icon: '⌂' },
  { href: '/recherche', label: 'Recherche', icon: '⌕' },
  { href: '/compte', label: 'Compte', icon: '◉' },
];
