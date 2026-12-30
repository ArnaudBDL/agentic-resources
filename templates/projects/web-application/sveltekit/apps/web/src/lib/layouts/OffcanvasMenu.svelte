<script lang="ts">
  // Layout : menu mobile en offcanvas (défaut mobile), tiroir
  // latéral. Fermeture Échap / clic extérieur / navigation, focus
  // piégé dans le panneau puis rendu au bouton d'ouverture,
  // défilement du fond bloqué, refermeture au retour desktop.
  // Syntaxe runes : adapter à la version Svelte choisie.
  import { NAV_LINKS } from './navigation';

  let {
    open,
    currentPath,
    onClose,
  }: { open: boolean; currentPath: string; onClose: () => void } = $props();

  let panel: HTMLElement | undefined = $state();
  let previouslyFocused: HTMLElement | null = null;

  function focusables(): HTMLElement[] {
    if (!panel) return [];
    return Array.from(
      panel.querySelectorAll<HTMLElement>('a[href], button:not([disabled])'),
    );
  }

  $effect(() => {
    if (!open) return;
    previouslyFocused = document.activeElement as HTMLElement | null;
    document.body.classList.add('offcanvas-open');
    focusables()[0]?.focus();
    // Retour au breakpoint desktop : refermer proprement.
    const desktop = window.matchMedia('(min-width: 48.01rem)');
    const onBreakpoint = (event: MediaQueryListEvent) => {
      if (event.matches) onClose();
    };
    desktop.addEventListener('change', onBreakpoint);
    return () => {
      desktop.removeEventListener('change', onBreakpoint);
      document.body.classList.remove('offcanvas-open');
      previouslyFocused?.focus();
      previouslyFocused = null;
    };
  });

  function onKeydown(event: KeyboardEvent) {
    if (!open) return;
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
</script>

<svelte:window onkeydown={onKeydown} />

<div class="layout-offcanvas" class:is-open={open} data-offcanvas>
  <button
    class="layout-offcanvas__backdrop"
    type="button"
    aria-label="Fermer le menu"
    tabindex="-1"
    onclick={onClose}
  ></button>
  <div
    bind:this={panel}
    class="layout-offcanvas__panel"
    id="offcanvas-menu"
    role="dialog"
    aria-modal="true"
    aria-label="Menu"
  >
    <div class="layout-offcanvas__header">
      <span class="layout-offcanvas__title">Menu</span>
      <button
        class="layout-offcanvas__close"
        type="button"
        aria-label="Fermer le menu"
        onclick={onClose}
      >
        ×
      </button>
    </div>
    <nav aria-label="Navigation mobile">
      <ul class="layout-offcanvas__list">
        {#each NAV_LINKS as link (link.href)}
          <li>
            <a
              class="layout-offcanvas__link"
              class:is-active={link.href === currentPath}
              href={link.href}
              aria-current={link.href === currentPath ? 'page' : undefined}
              onclick={onClose}
            >
              {link.label}
            </a>
          </li>
        {/each}
      </ul>
    </nav>
  </div>
</div>
