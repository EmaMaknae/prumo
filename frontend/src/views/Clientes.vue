<script setup>
import CrudPage from '../components/CrudPage.vue';
import { useClientesStore } from '../stores/crud';

const status = [
  { valor: 'ativo', rotulo: 'Ativo' },
  { valor: 'prospecto', rotulo: 'Prospecto' },
  { valor: 'inativo', rotulo: 'Inativo' },
];
const colunas = [
  { chave: 'nome', rotulo: 'Nome' },
  { chave: 'empresa', rotulo: 'Empresa' },
  { chave: 'email', rotulo: 'E-mail' },
  { chave: 'telefone', rotulo: 'Telefone' },
  { chave: 'status', rotulo: 'Situação', tipo: 'status' },
];
const campos = [
  { chave: 'nome', rotulo: 'Nome' },
  { chave: 'empresa', rotulo: 'Empresa' },
  { chave: 'email', rotulo: 'E-mail', tipo: 'email' },
  { chave: 'telefone', rotulo: 'Telefone', tipo: 'tel' },
  { chave: 'status', rotulo: 'Situação', tipo: 'select', opcoes: status, padrao: 'ativo' },
];
</script>

<template>
  <CrudPage titulo="Clientes" singular="cliente" :store="useClientesStore()" :colunas="colunas" :campos="campos" :filtro="{ rotulo: 'Situação', opcoes: status }" />
</template>
