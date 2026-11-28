<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { ArrowRight } from 'lucide-vue-next'
import Reveal from '../Reveal.vue'
import { leadership } from '@/data/people'

const head = leadership[0]
</script>

<template>
  <section class="bg-forest-900 text-cream">
    <div class="mx-auto grid max-w-8xl gap-10 px-5 py-16 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16 lg:py-24">
      <Reveal class-name="relative">
        <img :src="head.image" :alt="`${head.name}, ${head.role}`" class="aspect-[4/5] w-full object-cover" />
        <div class="mt-5">
          <p class="font-display text-xl">{{ head.name }}</p>
          <p class="eyebrow mt-1 text-brass-300">{{ head.role }}</p>
        </div>
      </Reveal>

      <Reveal :delay="0.1" class-name="flex flex-col justify-center">
        <p class="eyebrow text-brass-300">A word from the Principal</p>
        <blockquote class="mt-6 font-display text-2xl leading-[1.3] tracking-tight sm:text-[2.1rem]">
          &ldquo;Teenagers are not a problem to be managed. Given a real question, a teacher who knows them, and the
          time to get something wrong, they will surprise you — and they surprise us here, every week.&rdquo;
        </blockquote>
        <div class="mt-8 space-y-4 text-base leading-relaxed text-cream/70">
          <p>
            We do not select on ability, and we do not sort students into categories before they arrive. What we do
            instead is hold a broad curriculum open for as long as possible, keep the same form teacher with a class
            for three years at a time so nobody slips quietly through, and insist that every student leaves able to
            argue a case, make a thing, and look after someone else.
          </p>
          <p>
            If you are choosing a secondary school, please come and walk around on an ordinary Wednesday. Open Days
            are useful, but a normal school day tells you far more.
          </p>
        </div>
        <RouterLink
          to="/our-school#leadership"
          class="group mt-9 inline-flex w-fit items-center gap-2.5 border border-cream/25 px-6 py-3.5 text-[11px] font-semibold uppercase tracking-widest2 text-cream transition-colors hover:bg-cream hover:text-forest-900"
        >
          Meet the leadership team
          <ArrowRight class="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
        </RouterLink>
      </Reveal>
    </div>
  </section>
</template>
