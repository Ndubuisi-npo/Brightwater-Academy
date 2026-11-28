<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { ArrowRight } from 'lucide-vue-next'
import Reveal from './Reveal.vue'

withDefaults(
  defineProps<{
    eyebrow?: string
    title: string
    body: string
    primary?: { label: string; to: string }
    secondary?: { label: string; to: string }
  }>(),
  {
    eyebrow: 'Come and see for yourself',
    primary: () => ({ label: 'Book a tour', to: '/admissions#events' }),
    secondary: () => ({ label: 'Contact the office', to: '/contact' })
  }
)
</script>

<template>
  <section class="bg-brass-100">
    <div class="mx-auto max-w-8xl px-5 py-16 sm:px-8 lg:py-20">
      <Reveal class-name="grid gap-8 lg:grid-cols-[1.5fr_1fr] lg:items-end">
        <div>
          <p class="eyebrow text-brass-700">{{ eyebrow }}</p>
          <h2 class="mt-4 max-w-2xl font-display text-3xl leading-[1.08] tracking-tight text-forest-900 sm:text-[2.6rem]">
            {{ title }}
          </h2>
          <p class="mt-5 max-w-xl text-base leading-relaxed text-forest-900/70">{{ body }}</p>
        </div>
        <div class="flex flex-wrap gap-3 lg:justify-end">
          <RouterLink
            :to="primary.to"
            class="group inline-flex items-center gap-2.5 bg-forest-900 px-6 py-3.5 text-[11px] font-semibold uppercase tracking-widest2 text-cream transition-colors hover:bg-forest-950"
          >
            {{ primary.label }}
            <ArrowRight class="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
          </RouterLink>
          <RouterLink
            :to="secondary.to"
            class="inline-flex items-center border border-forest-900/25 px-6 py-3.5 text-[11px] font-semibold uppercase tracking-widest2 text-forest-900 transition-colors hover:bg-forest-900/[0.06]"
          >
            {{ secondary.label }}
          </RouterLink>
        </div>
      </Reveal>
    </div>
  </section>
</template>
