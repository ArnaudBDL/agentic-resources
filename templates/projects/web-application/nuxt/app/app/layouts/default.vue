<script setup lang="ts">
// Layout par défaut Nuxt : compose les pièces de layout et porte
// l'état du menu mobile. Navigation mobile : offcanvas par
// défaut, barre basse selon l'application (choix à
// l'initialisation ; retirer BottomNav et has-bottom-nav si
// offcanvas seul).
import { ref } from 'vue';
import SiteHeader from '../components/layouts/SiteHeader.vue';
import OffcanvasMenu from '../components/layouts/OffcanvasMenu.vue';
import BottomNav from '../components/layouts/BottomNav.vue';

const menuOpen = ref(false);
const route = useRoute();
</script>

<template>
  <div class="has-bottom-nav">
    <SiteHeader
      :menu-open="menuOpen"
      :current-path="route.path"
      @open-menu="menuOpen = true"
    />
    <OffcanvasMenu
      :open="menuOpen"
      :current-path="route.path"
      @close="menuOpen = false"
    />
    <main>
      <slot />
    </main>
    <BottomNav
      :menu-open="menuOpen"
      :current-path="route.path"
      @open-menu="menuOpen = true"
    />
  </div>
</template>
