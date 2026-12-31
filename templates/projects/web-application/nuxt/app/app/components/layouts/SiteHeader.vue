<script setup lang="ts">
// Layout : en-tête du site. Mobile : bouton d'ouverture de
// l'offcanvas (défaut), navigation desktop masquée (voir SCSS).
import { NAV_LINKS } from '../../utils/navigation';

defineProps<{ menuOpen: boolean; currentPath: string }>();
defineEmits<{ openMenu: [] }>();
</script>

<template>
  <header class="site-header">
    <button
      class="site-header__menu-button"
      type="button"
      :aria-expanded="menuOpen"
      aria-controls="offcanvas-menu"
      aria-label="Ouvrir le menu"
      @click="$emit('openMenu')"
    >
      <span aria-hidden="true">☰</span>
    </button>
    <a href="/">&lt;nom-application&gt;</a>
    <nav class="site-header__nav" aria-label="Navigation principale">
      <a
        v-for="link in NAV_LINKS"
        :key="link.href"
        :href="link.href"
        :aria-current="link.href === currentPath ? 'page' : undefined"
      >
        {{ link.label }}
      </a>
    </nav>
  </header>
</template>
