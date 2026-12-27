<script setup>
import CrudPage from '../components/CrudPage.vue';
import { useFuncionariosStore } from '../stores/crud';

const status = [
  { valor: 'ativo', rotulo: 'Ativo' },
  { valor: 'ferias', rotulo: 'Férias' },
  { valor: 'afastado', rotulo: 'Afastado' },
  { valor: 'desligado', rotulo: 'Desligado' },
];
const colunas = [
  { chave: 'nome', rotulo: 'Nome' },
  { chave: 'cargo', rotulo: 'Cargo' },
  { chave: 'departamento', rotulo: 'Departamento' },
  { chave: 'data_admissao', rotulo: 'Admissão', tipo: 'data' },
  { chave: 'status', rotulo: 'Situação', tipo: 'status' },
];
const campos = [
  { chave: 'nome', rotulo: 'Nome' },
  { chave: 'email', rotulo: 'E-mail', tipo: 'email' },
  { chave: 'cargo', rotulo: 'Cargo' },
  { chave: 'departamento', rotulo: 'Departamento' },
  { chave: 'data_admissao', rotulo: 'Data de admissão', tipo: 'date' },
  { chave: 'status', rotulo: 'Situação', tipo: 'select', opcoes: status, padrao: 'ativo' },
];
</script>

<template>
  <CrudPage titulo="Funcionários" singular="funcionário" :store="useFuncionariosStore()" :colunas="colunas" :campos="campos" :filtro="{ rotulo: 'Situação', opcoes: status }" />
</template>
