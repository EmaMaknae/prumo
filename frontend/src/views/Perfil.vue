<script setup>
import { reactive, ref, watchEffect } from 'vue';
import { api } from '../api';
import { useAuthStore } from '../stores/auth';

const auth = useAuthStore();
const dados = reactive({ nome: '', cargo: '' });
const senhas = reactive({ atual: '', nova: '' });
const msgDados = ref({ tipo: '', texto: '' });
const msgSenha = ref({ tipo: '', texto: '' });

watchEffect(() => {
  if (auth.user) Object.assign(dados, { nome: auth.user.nome, cargo: auth.user.cargo || '' });
});

async function salvarDados() {
  try {
    await auth.atualizar({ ...dados });
    msgDados.value = { tipo: 'ok', texto: 'Perfil atualizado.' };
  } catch (e) {
    msgDados.value = { tipo: 'erro', texto: e.message };
  }
}

async function trocarSenha() {
  try {
    await api.put('/perfil/senha', { ...senhas });
    Object.assign(senhas, { atual: '', nova: '' });
    msgSenha.value = { tipo: 'ok', texto: 'Senha alterada.' };
  } catch (e) {
    msgSenha.value = { tipo: 'erro', texto: e.message };
  }
}
const cor = (m) => (m.tipo === 'ok' ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-600');
</script>

<template>
  <div class="mx-auto max-w-2xl space-y-6">
    <h1 class="font-display text-3xl font-bold tracking-tight">Meu perfil</h1>

    <form class="painel space-y-4 p-6" @submit.prevent="salvarDados">
      <h2 class="font-display text-lg font-bold">Dados pessoais</h2>
      <div><label for="p-nome" class="rotulo">Nome</label><input id="p-nome" v-model="dados.nome" class="campo" required /></div>
      <div><label for="p-cargo" class="rotulo">Cargo</label><input id="p-cargo" v-model="dados.cargo" class="campo" /></div>
      <div><label for="p-email" class="rotulo">E-mail</label><input id="p-email" :value="auth.user?.email" class="campo opacity-60" disabled /></div>
      <div class="flex items-center gap-4">
        <button class="btn-primario">Salvar alterações</button>
        <span v-if="msgDados.texto" class="text-sm" :class="cor(msgDados)" role="status">{{ msgDados.texto }}</span>
      </div>
    </form>

    <form class="painel space-y-4 p-6" @submit.prevent="trocarSenha">
      <h2 class="font-display text-lg font-bold">Alterar senha</h2>
      <div><label for="s-atual" class="rotulo">Senha atual</label><input id="s-atual" v-model="senhas.atual" type="password" class="campo" required autocomplete="current-password" /></div>
      <div><label for="s-nova" class="rotulo">Nova senha (mínimo 6 caracteres)</label><input id="s-nova" v-model="senhas.nova" type="password" minlength="6" class="campo" required autocomplete="new-password" /></div>
      <div class="flex items-center gap-4">
        <button class="btn-primario">Alterar senha</button>
        <span v-if="msgSenha.texto" class="text-sm" :class="cor(msgSenha)" role="status">{{ msgSenha.texto }}</span>
      </div>
    </form>
  </div>
</template>
