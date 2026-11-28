<script setup lang="ts">
import Reveal from '../Reveal.vue'
import { stats } from '@/data/school'
</script>

<template>
  <section class="bg-paper">
    <div class="mx-auto max-w-8xl px-5 py-16 sm:px-8 lg:py-20">
      <dl class="grid gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
        <Reveal
          v-for="(stat, i) in stats"
          :key="stat.label"
          :delay="i * 0.08"
          class-name="border-t-2 border-forest-900 pt-5 lg:pr-8"
        >
          <dd class="font-display text-4xl leading-none tracking-tight text-forest-900 sm:text-5xl">
            {{ stat.value }}
          </dd>
          <dt class="mt-3 text-sm font-semibold text-forest-900">{{ stat.label }}</dt>
          <p v-if="stat.detail" class="mt-1.5 text-sm text-forest-900/55">{{ stat.detail }}</p>
        </Reveal>
      </dl>
    </div>
  </section>
</template>
