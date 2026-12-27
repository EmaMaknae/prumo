<script setup>
import { ref, computed, onMounted } from 'vue';
import { api } from '../api';
import { useThemeStore } from '../stores/theme';
import ChartCanvas from '../components/ChartCanvas.vue';

const tema = useThemeStore();
const dados = ref(null);
const erro = ref('');

onMounted(async () => {
  try { dados.value = await api.get('/dashboard'); } catch (e) { erro.value = e.message; }
});

const principal = computed(() => (tema.escuro ? '#5FC2B6' : '#0F5E5A'));

const meses = computed(() => {
  const hoje = new Date();
  return Array.from({ length: 6 }, (_, k) => {
    const d = new Date(hoje.getFullYear(), hoje.getMonth() - (5 - k), 1);
    return {
      chave: `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`,
      rotulo: d.toLocaleDateString('pt-BR', { month: 'short' }).replace('.', ''),
    };
  });
});

const graficoMes = computed(() => ({
  labels: meses.value.map((m) => m.rotulo),
  datasets: [{ label: 'Novos clientes', data: meses.value.map((m) => dados.value.porMes.find((x) => x.mes === m.chave)?.total || 0), backgroundColor: principal.value, borderRadius: 4 }],
}));

const nomesStatus = { ativo: 'Ativos', inativo: 'Inativos', prospecto: 'Prospectos' };
const coresStatus = { ativo: '#0F5E5A', inativo: '#9AA9A6', prospecto: '#C98A1B' };
const graficoStatus = computed(() => ({
  labels: dados.value.porStatus.map((s) => nomesStatus[s.status]),
  datasets: [{ data: dados.value.porStatus.map((s) => s.total), backgroundColor: dados.value.porStatus.map((s) => coresStatus[s.status]) }],
}));

const graficoDepto = computed(() => ({
  labels: dados.value.porDepto.map((d) => d.departamento),
  datasets: [{ label: 'Funcionários', data: dados.value.porDepto.map((d) => d.total), backgroundColor: principal.value, borderRadius: 4 }],
}));

const indicadores = computed(() => [
  { rotulo: 'Clientes', valor: dados.value.totais.clientes },
  { rotulo: 'Clientes ativos', valor: dados.value.totais.clientesAtivos },
  { rotulo: 'Novos neste mês', valor: dados.value.totais.novosNoMes },
  { rotulo: 'Funcionários na equipe', valor: dados.value.totais.funcionarios },
]);
</script>

<template>
  <div class="mx-auto max-w-6xl">
    <h1 class="mb-6 font-display text-3xl font-bold tracking-tight">Visão geral</h1>
    <p v-if="erro" class="rounded-md bg-red-50 px-4 py-3 text-sm text-red-700 dark:bg-red-500/10 dark:text-red-300" role="alert">{{ erro }}</p>

    <template v-if="dados">
      <div class="painel grid grid-cols-2 divide-line dark:divide-night-line lg:grid-cols-4 lg:divide-x">
        <div v-for="i in indicadores" :key="i.rotulo" class="p-5">
          <p class="text-sm text-mute dark:text-[#9DB3AF]">{{ i.rotulo }}</p>
          <p class="mt-1 font-display text-4xl font-bold tabular-nums">{{ i.valor }}</p>
        </div>
      </div>

      <div class="mt-6 grid gap-6 lg:grid-cols-3">
        <section class="painel p-5 lg:col-span-2">
          <h2 class="mb-4 font-display text-lg font-bold">Novos clientes nos últimos 6 meses</h2>
          <ChartCanvas type="bar" :labels="graficoMes.labels" :datasets="graficoMes.datasets" />
        </section>
        <section class="painel p-5">
          <h2 class="mb-4 font-display text-lg font-bold">Clientes por situação</h2>
          <ChartCanvas type="doughnut" :labels="graficoStatus.labels" :datasets="graficoStatus.datasets" />
        </section>
        <section class="painel p-5 lg:col-span-3">
          <h2 class="mb-4 font-display text-lg font-bold">Funcionários por departamento</h2>
          <ChartCanvas type="bar" horizontal :labels="graficoDepto.labels" :datasets="graficoDepto.datasets" />
        </section>
      </div>
    </template>
    <p v-else-if="!erro" class="text-mute">Carregando indicadores...</p>
  </div>
</template>
