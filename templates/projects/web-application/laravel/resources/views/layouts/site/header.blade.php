{{-- En-tête du site. Mobile : bouton d'ouverture de
     l'offcanvas (défaut), navigation desktop masquée.
     Brancher is-active / aria-current="page" sur la route courante. --}}
<header class="site-header">
  <button class="site-header__menu-button" type="button"
          data-offcanvas-open aria-expanded="false"
          aria-controls="offcanvas-menu" aria-label="Ouvrir le menu">
    <span aria-hidden="true">☰</span>
  </button>
  <a href="/">&lt;nom-application&gt;</a>
  <nav class="site-header__nav" aria-label="Navigation principale">
    <a href="/">Accueil</a>
    <a href="/aide">Aide</a>
    <a href="/connexion">Se connecter</a>
  </nav>
</header>
