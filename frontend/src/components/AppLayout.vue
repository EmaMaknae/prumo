<script setup>
import { ref, watch, computed, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import { useAuthStore } from '../stores/auth';
import { useThemeStore } from '../stores/theme';
import Icon from './Icon.vue';

const route = useRoute();
const auth = useAuthStore();
const tema = useThemeStore();
const aberto = ref(false);

const itens = [
  { to: '/', rotulo: 'Visão geral', icone: 'home' },
  { to: '/clientes', rotulo: 'Clientes', icone: 'users' },
  { to: '/funcionarios', rotulo: 'Funcionários', icone: 'briefcase' },
  { to: '/perfil', rotulo: 'Meu perfil', icone: 'user' },
];
const iniciais = computed(() =>
  (auth.user?.nome || '?').split(' ').slice(0, 2).map((p) => p[0]).join('').toUpperCase()
);

watch(() => route.path, () => (aberto.value = false));
onMounted(() => auth.carregar().catch(() => auth.sair()));
</script>

<template>
  <div class="min-h-screen">
    <div v-if="aberto" class="fixed inset-0 z-30 bg-black/50 lg:hidden" @click="aberto = false" />

    <aside
      class="fixed inset-y-0 left-0 z-40 flex w-64 flex-col bg-brand-dark text-white transition-transform duration-200 dark:bg-night-card dark:border-r dark:border-night-line lg:translate-x-0"
      :class="aberto ? 'translate-x-0' : '-translate-x-full'"
    >
      <div class="flex h-16 items-center justify-between px-5">
        <span class="font-display text-2xl font-bold tracking-tight">Prumo</span>
        <button class="rounded p-1 hover:bg-white/10 lg:hidden" aria-label="Fechar menu" @click="aberto = false">
          <Icon nome="x" />
        </button>
      </div>
      <nav class="flex-1 space-y-1 px-3 py-4" aria-label="Menu principal">
        <router-link
          v-for="i in itens"
          :key="i.to"
          :to="i.to"
          class="flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium transition-colors hover:bg-white/10"
          :class="route.path === i.to ? 'bg-white/15' : 'text-white/80'"
        >
          <Icon :nome="i.icone" /> {{ i.rotulo }}
        </router-link>
      </nav>
      <button class="m-3 flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium text-white/80 hover:bg-white/10" @click="auth.sair()">
        <Icon nome="logout" /> Sair
      </button>
    </aside>

    <div class="lg:pl-64">
      <header class="sticky top-0 z-20 flex h-16 items-center gap-3 border-b border-line bg-paper/90 px-4 backdrop-blur dark:border-night-line dark:bg-night/90 sm:px-8">
        <button class="rounded p-2 hover:bg-black/5 dark:hover:bg-white/10 lg:hidden" aria-label="Abrir menu" @click="aberto = true">
          <Icon nome="menu" />
        </button>
        <div class="flex-1" />
        <button
          class="rounded-md p-2 hover:bg-black/5 dark:hover:bg-white/10"
          :aria-label="tema.escuro ? 'Ativar modo claro' : 'Ativar modo escuro'"
          @click="tema.alternar()"
        >
          <Icon :nome="tema.escuro ? 'sun' : 'moon'" />
        </button>
        <router-link to="/perfil" class="flex items-center gap-2 rounded-md p-1 pr-2 hover:bg-black/5 dark:hover:bg-white/10">
          <span class="grid h-8 w-8 place-items-center rounded-full bg-brand text-xs font-semibold text-white dark:bg-brand-light dark:text-night">{{ iniciais }}</span>
          <span class="hidden text-sm font-medium sm:inline">{{ auth.user?.nome }}</span>
        </router-link>
      </header>
      <main class="px-4 py-8 sm:px-8"><router-view /></main>
    </div>
  </div>
</template>
