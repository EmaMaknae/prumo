<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '../stores/auth';
import AuthShell from '../components/AuthShell.vue';
import { contaDemo } from '../demo/api';

const auth = useAuthStore();
const router = useRouter();
const demo = import.meta.env.MODE === 'demo';
const email = ref(demo ? contaDemo.email : '');
const senha = ref(demo ? contaDemo.senha : '');
const erro = ref('');
const enviando = ref(false);

async function entrar() {
  enviando.value = true;
  erro.value = '';
  try {
    await auth.entrar(email.value, senha.value);
    router.push('/');
  } catch (e) {
    erro.value = e.message;
  } finally {
    enviando.value = false;
  }
}
</script>

<template>
  <AuthShell titulo="Entrar" :subtitulo="demo ? 'Demonstração: a conta de teste já está preenchida.' : 'Acesse o painel com seu e-mail e senha.'">
    <form class="space-y-4" @submit.prevent="entrar">
      <div><label for="email" class="rotulo">E-mail</label><input id="email" v-model="email" type="email" class="campo" required autocomplete="email" /></div>
      <div><label for="senha" class="rotulo">Senha</label><input id="senha" v-model="senha" type="password" class="campo" required autocomplete="current-password" /></div>
      <p v-if="erro" class="text-sm text-red-600" role="alert">{{ erro }}</p>
      <button class="btn-primario w-full" :disabled="enviando">{{ enviando ? 'Entrando...' : 'Entrar' }}</button>
    </form>
    <p class="mt-6 text-sm text-mute dark:text-[#9DB3AF]">Ainda não tem conta? <router-link to="/cadastro" class="font-semibold text-brand underline dark:text-brand-light">Criar conta</router-link></p>
  </AuthShell>
</template>
