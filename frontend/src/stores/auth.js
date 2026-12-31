import { defineStore } from 'pinia';
import { api } from '../api';

export const useAuthStore = defineStore('auth', {
  state: () => ({ user: null }),
  actions: {
    _sessao({ token, user }) {
      localStorage.setItem('token', token);
      this.user = user;
    },
    async entrar(email, senha) {
      this._sessao(await api.post('/auth/login', { email, senha }));
    },
    async cadastrar(dados) {
      this._sessao(await api.post('/auth/register', dados));
    },
    async carregar() {
      if (!this.user) this.user = await api.get('/perfil');
    },
    async atualizar(dados) {
      this.user = await api.put('/perfil', dados);
    },
    sair() {
      localStorage.removeItem('token');
      this.user = null;
      if (import.meta.env.MODE === 'demo') location.reload();
      else location.href = '/login';
    },
  },
});
