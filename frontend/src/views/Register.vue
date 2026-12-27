<script setup>
import { reactive, ref } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '../stores/auth';
import AuthShell from '../components/AuthShell.vue';

const auth = useAuthStore();
const router = useRouter();
const form = reactive({ nome: '', email: '', senha: '' });
const erro = ref('');
const enviando = ref(false);

async function cadastrar() {
  enviando.value = true;
  erro.value = '';
  try {
    await auth.cadastrar({ ...form });
    router.push('/');
  } catch (e) {
    erro.value = e.message;
  } finally {
    enviando.value = false;
  }
}
</script>

<template>
  <AuthShell titulo="Criar conta" subtitulo="Leva menos de um minuto.">
    <form class="space-y-4" @submit.prevent="cadastrar">
      <div><label for="nome" class="rotulo">Nome</label><input id="nome" v-model="form.nome" class="campo" required autocomplete="name" /></div>
      <div><label for="email" class="rotulo">E-mail</label><input id="email" v-model="form.email" type="email" class="campo" required autocomplete="email" /></div>
      <div><label for="senha" class="rotulo">Senha (mínimo 6 caracteres)</label><input id="senha" v-model="form.senha" type="password" minlength="6" class="campo" required autocomplete="new-password" /></div>
      <p v-if="erro" class="text-sm text-red-600" role="alert">{{ erro }}</p>
      <button class="btn-primario w-full" :disabled="enviando">{{ enviando ? 'Criando conta...' : 'Criar conta' }}</button>
    </form>
    <p class="mt-6 text-sm text-mute dark:text-[#9DB3AF]">Já tem conta? <router-link to="/login" class="font-semibold text-brand underline dark:text-brand-light">Entrar</router-link></p>
  </AuthShell>
</template>
