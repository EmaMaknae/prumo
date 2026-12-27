<script setup>
import { ref, reactive, computed, watch, onMounted } from 'vue';
import Icon from './Icon.vue';

const props = defineProps({
  titulo: String,
  singular: String, // ex.: "cliente"
  store: Object,
  colunas: Array, // { chave, rotulo, tipo?: 'status' | 'data' }
  campos: Array, // { chave, rotulo, tipo?: 'text' | 'email' | 'date' | 'select', opcoes?, padrao? }
  filtro: Object, // { rotulo, opcoes: [{ valor, rotulo }] }
});

const rotulosStatus = { ativo: 'Ativo', inativo: 'Inativo', prospecto: 'Prospecto', ferias: 'Férias', afastado: 'Afastado', desligado: 'Desligado' };
const coresStatus = {
  ativo: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-300',
  inativo: 'bg-slate-200 text-slate-700 dark:bg-slate-500/20 dark:text-slate-300',
  prospecto: 'bg-amber-100 text-amber-800 dark:bg-amber-500/15 dark:text-amber-300',
  ferias: 'bg-sky-100 text-sky-800 dark:bg-sky-500/15 dark:text-sky-300',
  afastado: 'bg-orange-100 text-orange-800 dark:bg-orange-500/15 dark:text-orange-300',
  desligado: 'bg-red-100 text-red-800 dark:bg-red-500/15 dark:text-red-300',
};

const porPagina = 8;
const pagina = ref(1);
const modal = ref(false);
const excluindo = ref(null);
const form = reactive({});
const erroForm = ref('');
const salvando = ref(false);
let temporizador;

const totalPaginas = computed(() => Math.max(1, Math.ceil(props.store.itens.length / porPagina)));
const visiveis = computed(() => props.store.itens.slice((pagina.value - 1) * porPagina, pagina.value * porPagina));
const formatarData = (v) => (v ? new Date(v.slice(0, 10) + 'T00:00:00').toLocaleDateString('pt-BR') : '—');

watch(() => props.store.busca, () => {
  clearTimeout(temporizador);
  temporizador = setTimeout(() => { pagina.value = 1; props.store.listar(); }, 300);
});
watch(() => props.store.filtro, () => { pagina.value = 1; props.store.listar(); });
watch(totalPaginas, (n) => { if (pagina.value > n) pagina.value = n; });
onMounted(() => props.store.listar());

function abrir(item) {
  Object.keys(form).forEach((k) => delete form[k]);
  props.campos.forEach((c) => (form[c.chave] = c.padrao ?? ''));
  if (item) {
    Object.assign(form, item);
    props.campos.filter((c) => c.tipo === 'date').forEach((c) => (form[c.chave] = (item[c.chave] || '').slice(0, 10)));
  }
  erroForm.value = '';
  modal.value = true;
}

async function salvar() {
  salvando.value = true;
  erroForm.value = '';
  try {
    await props.store.salvar({ ...form });
    modal.value = false;
  } catch (e) {
    erroForm.value = e.message;
  } finally {
    salvando.value = false;
  }
}

async function excluir() {
  try { await props.store.excluir(excluindo.value.id); } catch (e) { props.store.erro = e.message; }
  excluindo.value = null;
}
</script>

<template>
  <div class="mx-auto max-w-6xl">
    <div class="mb-6 flex flex-wrap items-end justify-between gap-3">
      <h1 class="font-display text-3xl font-bold tracking-tight">{{ titulo }}</h1>
      <button class="btn-primario" @click="abrir()"><Icon nome="plus" :tamanho="18" /> Novo {{ singular }}</button>
    </div>

    <div class="mb-4 flex flex-col gap-3 sm:flex-row">
      <label class="relative flex-1">
        <span class="sr-only">Pesquisar</span>
        <Icon nome="search" :tamanho="18" class="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-mute" />
        <input v-model="store.busca" type="search" class="campo pl-10" :placeholder="`Pesquisar ${titulo.toLowerCase()}`" />
      </label>
      <label class="sm:w-52">
        <span class="sr-only">{{ filtro.rotulo }}</span>
        <select v-model="store.filtro" class="campo">
          <option value="">{{ filtro.rotulo }}: todos</option>
          <option v-for="o in filtro.opcoes" :key="o.valor" :value="o.valor">{{ o.rotulo }}</option>
        </select>
      </label>
    </div>

    <p v-if="store.erro" class="mb-4 rounded-md bg-red-50 px-4 py-3 text-sm text-red-700 dark:bg-red-500/10 dark:text-red-300" role="alert">{{ store.erro }}</p>

    <div class="painel overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full text-left text-sm">
          <thead class="border-b border-line text-mute dark:border-night-line dark:text-[#9DB3AF]">
            <tr>
              <th v-for="c in colunas" :key="c.chave" class="whitespace-nowrap px-4 py-3 font-medium">{{ c.rotulo }}</th>
              <th class="px-4 py-3"><span class="sr-only">Ações</span></th>
            </tr>
          </thead>
          <tbody class="divide-y divide-line dark:divide-night-line">
            <tr v-for="item in visiveis" :key="item.id" class="hover:bg-brand-soft/40 dark:hover:bg-white/5">
              <td v-for="c in colunas" :key="c.chave" class="whitespace-nowrap px-4 py-3">
                <span v-if="c.tipo === 'status'" class="rounded-full px-2.5 py-1 text-xs font-semibold" :class="coresStatus[item[c.chave]]">{{ rotulosStatus[item[c.chave]] }}</span>
                <template v-else-if="c.tipo === 'data'">{{ formatarData(item[c.chave]) }}</template>
                <template v-else>{{ item[c.chave] || '—' }}</template>
              </td>
              <td class="whitespace-nowrap px-4 py-3 text-right">
                <button class="rounded p-2 hover:bg-black/5 dark:hover:bg-white/10" :aria-label="`Editar ${item.nome}`" @click="abrir(item)"><Icon nome="edit" :tamanho="18" /></button>
                <button class="rounded p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-500/10" :aria-label="`Excluir ${item.nome}`" @click="excluindo = item"><Icon nome="trash" :tamanho="18" /></button>
              </td>
            </tr>
            <tr v-if="!visiveis.length">
              <td :colspan="colunas.length + 1" class="px-4 py-12 text-center text-mute dark:text-[#9DB3AF]">
                {{ store.carregando ? 'Carregando...' : store.busca || store.filtro ? 'Nenhum resultado para esses filtros.' : `Nenhum ${singular} cadastrado. Use "Novo ${singular}" para começar.` }}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <div class="flex items-center justify-between border-t border-line px-4 py-3 text-sm text-mute dark:border-night-line dark:text-[#9DB3AF]">
        <span>{{ store.itens.length }} {{ store.itens.length === 1 ? 'registro' : 'registros' }}</span>
        <div class="flex items-center gap-2">
          <button class="btn-neutro !px-3 !py-1.5" :disabled="pagina === 1" @click="pagina--">Anterior</button>
          <span>{{ pagina }} de {{ totalPaginas }}</span>
          <button class="btn-neutro !px-3 !py-1.5" :disabled="pagina === totalPaginas" @click="pagina++">Próxima</button>
        </div>
      </div>
    </div>

    <!-- Formulário -->
    <div v-if="modal" class="fixed inset-0 z-50 grid place-items-center bg-black/50 p-4" @click.self="modal = false" @keydown.esc="modal = false">
      <form class="painel max-h-full w-full max-w-lg overflow-y-auto p-6" @submit.prevent="salvar">
        <h2 class="mb-5 font-display text-xl font-bold">{{ form.id ? `Editar ${singular}` : `Novo ${singular}` }}</h2>
        <div class="grid gap-4 sm:grid-cols-2">
          <div v-for="c in campos" :key="c.chave" :class="c.chave === 'nome' ? 'sm:col-span-2' : ''">
            <label :for="`f-${c.chave}`" class="rotulo">{{ c.rotulo }}</label>
            <select v-if="c.tipo === 'select'" :id="`f-${c.chave}`" v-model="form[c.chave]" class="campo">
              <option v-for="o in c.opcoes" :key="o.valor" :value="o.valor">{{ o.rotulo }}</option>
            </select>
            <input v-else :id="`f-${c.chave}`" v-model="form[c.chave]" :type="c.tipo || 'text'" class="campo" :required="c.chave === 'nome'" />
          </div>
        </div>
        <p v-if="erroForm" class="mt-4 text-sm text-red-600" role="alert">{{ erroForm }}</p>
        <div class="mt-6 flex justify-end gap-2">
          <button type="button" class="btn-neutro" @click="modal = false">Cancelar</button>
          <button type="submit" class="btn-primario" :disabled="salvando">{{ salvando ? 'Salvando...' : 'Salvar' }}</button>
        </div>
      </form>
    </div>

    <!-- Confirmação de exclusão -->
    <div v-if="excluindo" class="fixed inset-0 z-50 grid place-items-center bg-black/50 p-4" @click.self="excluindo = null">
      <div class="painel w-full max-w-sm p-6" role="alertdialog">
        <h2 class="font-display text-xl font-bold">Excluir {{ singular }}?</h2>
        <p class="mt-2 text-sm text-mute dark:text-[#9DB3AF]">{{ excluindo.nome }} será removido permanentemente. Essa ação não pode ser desfeita.</p>
        <div class="mt-6 flex justify-end gap-2">
          <button class="btn-neutro" @click="excluindo = null">Cancelar</button>
          <button class="btn-perigo" @click="excluir">Excluir {{ singular }}</button>
        </div>
      </div>
    </div>
  </div>
</template>
