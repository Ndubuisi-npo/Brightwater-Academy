<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { ArrowRight } from 'lucide-vue-next'
import { navigation } from '@/data/navigation'
</script>

<template>
  <section class="bg-paper">
    <div class="mx-auto max-w-8xl px-5 py-24 sm:px-8 lg:py-32">
      <p class="eyebrow text-brass-600">Error 404</p>
      <h1 class="mt-5 max-w-2xl font-display text-4xl leading-[1.05] tracking-tight text-forest-900 sm:text-6xl">
        That page has been timetabled elsewhere.
      </h1>
      <p class="mt-6 max-w-xl text-lg leading-relaxed text-forest-900/70">
        The link may be old, or we may have moved something. Try one of the six sections below, or phone the school
        office and someone will find what you need.
      </p>

      <ul class="mt-14 grid gap-px border-t border-forest-900/15 sm:grid-cols-2 lg:grid-cols-3">
        <li
          v-for="item in navigation"
          :key="item.to"
          class="border-b border-forest-900/15 sm:odd:border-r lg:border-r lg:[&:nth-child(3n)]:border-r-0"
        >
          <RouterLink :to="item.to" class="group block p-6">
            <p class="eyebrow text-brass-600">{{ item.index }}</p>
            <p class="mt-3 flex items-center gap-2 font-display text-2xl tracking-tight text-forest-900">
              {{ item.label }}
              <ArrowRight class="h-4 w-4 opacity-0 transition-all group-hover:translate-x-1 group-hover:opacity-100" />
            </p>
            <p class="mt-2 text-sm text-forest-900/60">{{ item.blurb }}</p>
          </RouterLink>
        </li>
      </ul>
    </div>
  </section>
</template>
