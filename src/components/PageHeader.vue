<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { ChevronRight } from 'lucide-vue-next'

defineProps<{
  index: string
  title: string
  lede: string
  image: string
  meta?: { label: string; value: string }[]
}>()
</script>

<template>
  <section class="relative overflow-hidden bg-forest-900 text-cream">
    <img :src="image" alt="" class="absolute inset-0 h-full w-full object-cover opacity-25" />
    <div class="absolute inset-0 bg-forest-950/70" />
    <div class="relative mx-auto max-w-8xl px-5 pb-14 pt-14 sm:px-8 lg:pb-20 lg:pt-20">
      <nav aria-label="Breadcrumb" class="flex items-center gap-2 text-[11px] uppercase tracking-widest2 text-cream/50">
        <RouterLink to="/" class="hover:text-brass-200">Home</RouterLink>
        <ChevronRight class="h-3 w-3" />
        <span class="text-brass-300">{{ title }}</span>
      </nav>

      <div class="mt-8 grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-end">
        <div>
          <p class="eyebrow text-brass-300">Section {{ index }}</p>
          <h1
            class="page-header-title mt-4 max-w-3xl font-display text-4xl leading-[1.03] tracking-tight sm:text-6xl"
          >
            {{ title }}
          </h1>
        </div>
        <p class="page-header-lede max-w-md border-l border-brass-400/50 pl-5 text-base leading-relaxed text-cream/75">
          {{ lede }}
        </p>
      </div>

      <dl v-if="meta" class="mt-12 grid gap-px overflow-hidden border-t border-white/15 sm:grid-cols-2 lg:grid-cols-4">
        <div v-for="item in meta" :key="item.label" class="border-b border-white/10 py-5 pr-6 sm:border-r">
          <dt class="text-[11px] uppercase tracking-widest2 text-cream/50">{{ item.label }}</dt>
          <dd class="mt-2 font-display text-2xl text-brass-200">{{ item.value }}</dd>
        </div>
      </dl>
    </div>
  </section>
</template>

<style scoped>
.page-header-title {
  animation: fade-in-up 0.6s cubic-bezier(0.22, 1, 0.36, 1) both;
  --fiu-y: 24px;
}
.page-header-lede {
  animation: fade-in 0.6s ease both;
  animation-delay: 0.15s;
}
</style>
