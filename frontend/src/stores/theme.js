import { defineStore } from 'pinia';

export const useThemeStore = defineStore('theme', {
  state: () => ({ escuro: document.documentElement.classList.contains('dark') }),
  actions: {
    alternar() {
      this.escuro = !this.escuro;
      document.documentElement.classList.toggle('dark', this.escuro);
      localStorage.setItem('tema', this.escuro ? 'escuro' : 'claro');
    },
  },
});
