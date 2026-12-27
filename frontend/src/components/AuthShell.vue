<script setup>
defineProps({ titulo: String, subtitulo: String });
</script>
<template>
  <div class="grid min-h-screen lg:grid-cols-[1fr_1.1fr]">
    <section class="hidden flex-col justify-between bg-brand-dark p-12 text-white lg:flex">
      <span class="font-display text-2xl font-bold">Prumo</span>
      <p class="max-w-md font-display text-4xl font-bold leading-tight tracking-tight">Clientes, equipe e números da empresa no mesmo lugar.</p>
    </section>
    <section class="flex items-center justify-center p-6">
      <div class="w-full max-w-sm">
        <span class="mb-8 block font-display text-2xl font-bold text-brand dark:text-brand-light lg:hidden">Prumo</span>
        <h1 class="font-display text-3xl font-bold tracking-tight">{{ titulo }}</h1>
        <p class="mb-6 mt-1 text-sm text-mute dark:text-[#9DB3AF]">{{ subtitulo }}</p>
        <slot />
      </div>
    </section>
  </div>
</template>
