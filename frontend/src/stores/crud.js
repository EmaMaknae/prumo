import { defineStore } from 'pinia';
import { api } from '../api';

// Fábrica de stores para listas com pesquisa, filtro e CRUD
export const defineCrud = (id, caminho) =>
  defineStore(id, {
    state: () => ({ itens: [], carregando: false, erro: '', busca: '', filtro: '' }),
    actions: {
      async listar() {
        this.carregando = true;
        this.erro = '';
        try {
          const q = new URLSearchParams({ busca: this.busca, filtro: this.filtro });
          this.itens = await api.get(`${caminho}?${q}`);
        } catch (e) {
          this.erro = e.message;
        } finally {
          this.carregando = false;
        }
      },
      async salvar(item) {
        const { id: itemId, criado_em, ...dados } = item;
        if (itemId) await api.put(`${caminho}/${itemId}`, dados);
        else await api.post(caminho, dados);
        await this.listar();
      },
      async excluir(itemId) {
        await api.del(`${caminho}/${itemId}`);
        await this.listar();
      },
    },
  });

export const useClientesStore = defineCrud('clientes', '/clientes');
export const useFuncionariosStore = defineCrud('funcionarios', '/funcionarios');
