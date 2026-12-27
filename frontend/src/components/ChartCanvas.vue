<script setup>
import { ref, onMounted, onBeforeUnmount, watch } from 'vue';
import Chart from 'chart.js/auto';
import { useThemeStore } from '../stores/theme';

const props = defineProps({
  type: String,
  labels: Array,
  datasets: Array,
  horizontal: Boolean,
});
const tema = useThemeStore();
const canvas = ref();
let chart;

function desenhar() {
  chart?.destroy();
  const texto = tema.escuro ? '#9DB3AF' : '#5A6B68';
  const grade = tema.escuro ? '#2A3C3A' : '#E3E9E6';
  const circular = ['doughnut', 'pie'].includes(props.type);
  chart = new Chart(canvas.value, {
    type: props.type,
    data: { labels: props.labels, datasets: props.datasets },
    options: {
      indexAxis: props.horizontal ? 'y' : 'x',
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: circular, position: 'bottom', labels: { color: texto, usePointStyle: true, padding: 16 } },
      },
      ...(circular
        ? { cutout: '62%', borderWidth: 0 }
        : {
            scales: {
              x: { ticks: { color: texto, precision: 0 }, grid: { color: props.horizontal ? grade : 'transparent' }, beginAtZero: true },
              y: { ticks: { color: texto, precision: 0 }, grid: { color: props.horizontal ? 'transparent' : grade }, beginAtZero: true },
            },
          }),
    },
  });
}

onMounted(desenhar);
watch(() => [props.labels, props.datasets, tema.escuro], desenhar, { deep: true });
onBeforeUnmount(() => chart?.destroy());
</script>

<template>
  <div class="h-64"><canvas ref="canvas" /></div>
</template>
