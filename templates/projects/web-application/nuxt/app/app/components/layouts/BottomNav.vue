<script setup lang="ts">
// Layout : barre de navigation basse mobile, selon l'application
// (actions principales au pouce, icône et libellé toujours
// visible, safe-area dans le SCSS). Coexiste avec l'offcanvas :
// barre = principal, offcanvas = reste (entrée « Menu »).
// Retirer ce composant si le choix est offcanvas seul.
import { BOTTOM_NAV_LINKS } from '../../utils/navigation';

defineProps<{ menuOpen: boolean; currentPath: string }>();
defineEmits<{ openMenu: [] }>();
</script>

<template>
  <nav class="layout-bottom-nav" aria-label="Navigation principale mobile">
    <ul class="layout-bottom-nav__list">
      <li v-for="link in BOTTOM_NAV_LINKS" :key="link.href">
        <a
          class="layout-bottom-nav__link"
          :class="{ 'is-active': link.href === currentPath }"
          :href="link.href"
          :aria-current="link.href === currentPath ? 'page' : undefined"
        >
          <span class="layout-bottom-nav__icon" aria-hidden="true">{{ link.icon }}</span>
          <span>{{ link.label }}</span>
        </a>
      </li>
      <li>
        <button
          class="layout-bottom-nav__link"
          type="button"
          :aria-expanded="menuOpen"
          aria-controls="offcanvas-menu"
          aria-label="Ouvrir le menu"
          @click="$emit('openMenu')"
        >
          <span class="layout-bottom-nav__icon" aria-hidden="true">☰</span>
          <span>Menu</span>
        </button>
      </li>
    </ul>
  </nav>
</template>
