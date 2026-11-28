<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { ArrowUpRight } from 'lucide-vue-next'
import SectionHeading from '../SectionHeading.vue'
import Reveal from '../Reveal.vue'
import { keyStages } from '@/data/academics'
</script>

<template>
  <section class="border-t border-forest-900/10 bg-paper">
    <div class="mx-auto max-w-8xl px-5 py-16 sm:px-8 lg:py-24">
      <SectionHeading
        eyebrow="The academic route"
        title="Six years, planned as one journey rather than two separate schools."
        lede="A broad foundation in Junior Secondary, a real choice of stream at SSS1, and exam preparation for WAEC, NECO and JAMB that starts long before SSS3."
      >
        <template #aside>
          <RouterLink
            to="/academics"
            class="group inline-flex items-center gap-2.5 border border-forest-900/25 px-6 py-3.5 text-[11px] font-semibold uppercase tracking-widest2 text-forest-900 transition-colors hover:bg-forest-900 hover:text-cream"
          >
            All departments
            <ArrowUpRight class="h-3.5 w-3.5" />
          </RouterLink>
        </template>
      </SectionHeading>

      <div class="mt-14 grid gap-px border-t border-forest-900/15 lg:grid-cols-3">
        <Reveal
          v-for="(stage, i) in keyStages"
          :key="stage.id"
          :delay="i * 0.1"
          class-name="group relative flex flex-col border-b border-forest-900/15 bg-paper p-7 transition-colors hover:bg-cream lg:border-r lg:last:border-r-0"
        >
          <p class="eyebrow text-brass-600">{{ stage.years }}</p>
          <h3 class="mt-4 font-display text-2xl leading-snug tracking-tight text-forest-900">
            {{ stage.headline }}
          </h3>
          <p class="mt-4 flex-1 text-sm leading-relaxed text-forest-900/65">{{ stage.body }}</p>
          <ul class="mt-6 space-y-2.5 border-t border-forest-900/10 pt-5">
            <li v-for="point in stage.points" :key="point" class="flex gap-3 text-sm text-forest-900/75">
              <span class="mt-2 h-1 w-1 shrink-0 rotate-45 bg-brass-500" />
              {{ point }}
            </li>
          </ul>
          <RouterLink
            :to="`/academics#${stage.id}`"
            class="mt-7 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-widest2 text-forest-800"
          >
            {{ stage.label }}
            <ArrowUpRight class="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </RouterLink>
        </Reveal>
      </div>
    </div>
  </section>
</template>
