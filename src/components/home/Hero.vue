<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { ArrowRight, CalendarDays } from 'lucide-vue-next'
import { school } from '@/data/school'
import { images } from '@/data/images'

const words = ['Curiosity', 'Courage', 'Community']
const headingLines = ['A school that', 'takes teenagers', 'seriously.']
</script>

<template>
  <section class="relative bg-paper">
    <div class="mx-auto grid max-w-8xl gap-10 px-5 pb-12 pt-12 sm:px-8 lg:grid-cols-[1fr_1.05fr] lg:items-center lg:gap-16 lg:pb-20 lg:pt-16">
      <div>
        <p class="hero-fade eyebrow text-brass-600" style="animation-delay: 0s">
          {{ school.address.line2 }} · Ages {{ school.ages }}
        </p>

        <h1 class="mt-5 font-display text-[2.75rem] leading-[0.98] tracking-tight text-forest-900 sm:text-6xl lg:text-[4.4rem]">
          <span
            v-for="(line, i) in headingLines"
            :key="line"
            class="hero-line block"
            :style="{ animationDelay: `${0.08 * i}s` }"
          >
            <span v-if="i === 2" class="italic text-brass-500">{{ line }}</span>
            <template v-else>{{ line }}</template>
          </span>
        </h1>

        <p class="hero-fade mt-7 max-w-xl text-lg leading-relaxed text-forest-900/70" style="animation-delay: 0.35s">
          {{ school.strapline }}
        </p>

        <div class="hero-fade-up mt-9 flex flex-wrap items-center gap-3" style="animation-delay: 0.45s">
          <RouterLink
            to="/admissions"
            class="group inline-flex items-center gap-2.5 bg-forest-900 px-6 py-4 text-[11px] font-semibold uppercase tracking-widest2 text-cream transition-colors hover:bg-forest-950"
          >
            Start an application
            <ArrowRight class="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
          </RouterLink>
          <RouterLink
            to="/our-school"
            class="inline-flex items-center border border-forest-900/25 px-6 py-4 text-[11px] font-semibold uppercase tracking-widest2 text-forest-900 transition-colors hover:bg-forest-900/[0.06]"
          >
            Why Brightwater Academy
          </RouterLink>
        </div>

        <div class="hero-fade mt-10 flex items-center gap-4 border-t border-forest-900/10 pt-6" style="animation-delay: 0.6s">
          <CalendarDays class="h-5 w-5 shrink-0 text-brass-600" />
          <p class="text-sm text-forest-900/70">
            <span class="font-semibold text-forest-900">Wednesday tours:</span> Student-led visits run during
            term. Contact admissions to arrange a visit.
          </p>
        </div>
      </div>

      <div class="hero-image relative">
        <div class="relative aspect-[4/3] overflow-hidden">
          <img
            :src="images.campus"
            alt="Students walking through the Brightwater Academy courtyard on a school morning"
            class="h-full w-full object-cover"
          />
        </div>
        <div class="absolute -bottom-6 left-6 max-w-[16rem] bg-forest-900 p-6 text-cream shadow-xl sm:left-auto sm:right-6">
          <p class="font-display text-4xl leading-none text-brass-300">{{ school.founded }}</p>
          <p class="mt-2 text-sm leading-snug text-cream/70">
            Teaching in Lekki, Lagos, for over a quarter of a century.
          </p>
        </div>
      </div>
    </div>

    <div class="overflow-hidden border-y border-forest-900/10 bg-cream py-3">
      <div class="marquee-track flex w-max items-center gap-10 whitespace-nowrap">
        <span v-for="i in 6" :key="i" class="flex items-center gap-10">
          <span v-for="word in words" :key="word" class="flex items-center gap-10">
            <span class="font-display text-lg italic text-forest-800/70">{{ word }}</span>
            <span class="h-1.5 w-1.5 rotate-45 bg-brass-400" />
          </span>
        </span>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero-fade {
  opacity: 0;
  animation: fade-in 0.6s ease forwards;
}
.hero-fade-up {
  opacity: 0;
  transform: translateY(12px);
  animation: fade-in-up 0.6s ease forwards;
  --fiu-y: 12px;
}
.hero-line {
  opacity: 0;
  transform: translateY(28px);
  animation: fade-in-up 0.7s cubic-bezier(0.22, 1, 0.36, 1) forwards;
  --fiu-y: 28px;
}
.hero-image {
  opacity: 0;
  transform: scale(1.02);
  animation: scale-in 0.9s cubic-bezier(0.22, 1, 0.36, 1) forwards;
}
</style>
