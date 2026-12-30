<script lang="ts">
  // Layout racine SvelteKit : compose les pièces de layout et
  // porte l'état du menu mobile. Navigation mobile : offcanvas
  // par défaut, barre basse selon l'application (choix à
  // l'initialisation ; retirer BottomNav et has-bottom-nav si
  // offcanvas seul). Syntaxe runes / $app/state : adapter à la
  // version choisie.
  import { page } from '$app/state';
  import Header from '$lib/layouts/Header.svelte';
  import OffcanvasMenu from '$lib/layouts/OffcanvasMenu.svelte';
  import BottomNav from '$lib/layouts/BottomNav.svelte';
  import '../styles/main.scss';

  let { children } = $props();
  let menuOpen = $state(false);
</script>

<div class="has-bottom-nav">
  <Header
    {menuOpen}
    currentPath={page.url.pathname}
    onOpenMenu={() => (menuOpen = true)}
  />
  <OffcanvasMenu
    open={menuOpen}
    currentPath={page.url.pathname}
    onClose={() => (menuOpen = false)}
  />
  <main>
    {@render children()}
  </main>
  <BottomNav
    {menuOpen}
    currentPath={page.url.pathname}
    onOpenMenu={() => (menuOpen = true)}
  />
</div>
