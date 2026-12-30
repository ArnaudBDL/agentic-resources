<script setup lang="ts">
// Layout : menu mobile en offcanvas (défaut mobile), tiroir
// latéral. Fermeture Échap / clic extérieur / navigation, focus
// piégé dans le panneau puis rendu au bouton d'ouverture,
// défilement du fond bloqué, refermeture au retour desktop.
import { nextTick, onBeforeUnmount, ref, watch } from 'vue';
import { NAV_LINKS } from '../../utils/navigation';

const props = defineProps<{ open: boolean; currentPath: string }>();
const emit = defineEmits<{ close: [] }>();
const panel = ref<HTMLElement | null>(null);
let previouslyFocused: HTMLElement | null = null;

function focusables(): HTMLElement[] {
  if (!panel.value) return [];
  return Array.from(
    panel.value.querySelectorAll<HTMLElement>('a[href], button:not([disabled])'),
  );
}

function onKeydown(event: KeyboardEvent) {
  if (!props.open) return;
  if (event.key === 'Escape') {
    emit('close');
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
const desktop = () => window.matchMedia('(min-width: 48.01rem)');
function onBreakpoint(event: MediaQueryListEvent) {
  if (event.matches) emit('close');
}

watch(
  () => props.open,
  async (open) => {
    if (open) {
      previouslyFocused = document.activeElement as HTMLElement | null;
      document.body.classList.add('offcanvas-open');
      document.addEventListener('keydown', onKeydown);
      desktop().addEventListener('change', onBreakpoint);
      await nextTick();
      focusables()[0]?.focus();
    } else {
      document.body.classList.remove('offcanvas-open');
      document.removeEventListener('keydown', onKeydown);
      desktop().removeEventListener('change', onBreakpoint);
      previouslyFocused?.focus();
      previouslyFocused = null;
    }
  },
);
onBeforeUnmount(() => {
  document.removeEventListener('keydown', onKeydown);
  document.body.classList.remove('offcanvas-open');
});
</script>

<template>
  <div class="layout-offcanvas" :class="{ 'is-open': open }" data-offcanvas>
    <button
      class="layout-offcanvas__backdrop"
      type="button"
      aria-label="Fermer le menu"
      tabindex="-1"
      @click="emit('close')"
    />
    <div
      ref="panel"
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
          @click="emit('close')"
        >
          ×
        </button>
      </div>
      <nav aria-label="Navigation mobile">
        <ul class="layout-offcanvas__list">
          <li v-for="link in NAV_LINKS" :key="link.href">
            <a
              class="layout-offcanvas__link"
              :class="{ 'is-active': link.href === currentPath }"
              :href="link.href"
              :aria-current="link.href === currentPath ? 'page' : undefined"
              @click="emit('close')"
            >
              {{ link.label }}
            </a>
          </li>
        </ul>
      </nav>
    </div>
  </div>
</template>
