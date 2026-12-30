<script lang="ts">
  // Layout : en-tête du site. Mobile : bouton d'ouverture de
  // l'offcanvas (défaut), navigation desktop masquée (voir SCSS).
  // Syntaxe runes : adapter à la version Svelte choisie.
  import { NAV_LINKS } from './navigation';

  let {
    menuOpen,
    currentPath,
    onOpenMenu,
  }: { menuOpen: boolean; currentPath: string; onOpenMenu: () => void } =
    $props();
</script>

<header class="site-header">
  <button
    class="site-header__menu-button"
    type="button"
    aria-expanded={menuOpen}
    aria-controls="offcanvas-menu"
    aria-label="Ouvrir le menu"
    onclick={onOpenMenu}
  >
    <span aria-hidden="true">☰</span>
  </button>
  <a href="/">&lt;nom-application&gt;</a>
  <nav class="site-header__nav" aria-label="Navigation principale">
    {#each NAV_LINKS as link (link.href)}
      <a
        href={link.href}
        aria-current={link.href === currentPath ? 'page' : undefined}
      >
        {link.label}
      </a>
    {/each}
  </nav>
</header>
