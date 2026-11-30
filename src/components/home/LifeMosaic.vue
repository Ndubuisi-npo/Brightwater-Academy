<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { ArrowUpRight } from 'lucide-vue-next'
import Reveal from '../Reveal.vue'
import { images } from '@/data/images'
import { houses } from '@/data/school'

const tiles = [
  {
    label: 'Sport for everyone',
    detail: 'Four age groups, competitive squads and a recreational pathway with no selection.',
    image: images.sport,
    to: '/student-life#sport',
    span: 'lg:col-span-3 lg:row-span-2'
  },
  {
    label: 'Music & drama',
    detail: 'Two ensembles, a jazz band and an annual production staged in the round.',
    image: images.drama,
    to: '/student-life#clubs',
    span: 'lg:col-span-2'
  },
  {
    label: 'A library open late',
    detail: 'Supervised study until six, four days a week, staffed by SSS volunteers.',
    image: images.library,
    to: '/student-life#day',
    span: 'lg:col-span-2'
  }
]
</script>

<template>
  <section class="bg-cream">
    <div class="mx-auto max-w-8xl px-5 py-16 sm:px-8 lg:py-24">
      <Reveal class-name="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div class="max-w-2xl">
          <p class="eyebrow text-brass-600">Life beyond the timetable</p>
          <h2 class="mt-4 font-display text-3xl leading-[1.08] tracking-tight text-forest-900 sm:text-[2.6rem]">
            Forty clubs, four houses, and a school day built with room to breathe.
          </h2>
        </div>
        <RouterLink
          to="/student-life"
          class="group inline-flex w-fit items-center gap-2.5 border border-forest-900/25 px-6 py-3.5 text-[11px] font-semibold uppercase tracking-widest2 text-forest-900 transition-colors hover:bg-forest-900 hover:text-cream"
        >
          Explore student life
          <ArrowUpRight class="h-3.5 w-3.5" />
        </RouterLink>
      </Reveal>

      <div class="mt-12 grid gap-4 lg:grid-cols-5 lg:grid-rows-2">
        <Reveal v-for="(tile, i) in tiles" :key="tile.label" :delay="i * 0.08" :class-name="tile.span">
          <RouterLink :to="tile.to" class="group relative block h-full min-h-[15rem] overflow-hidden">
            <img
              :src="tile.image"
              alt=""
              class="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.05]"
            />
            <div class="absolute inset-0 bg-gradient-to-t from-forest-950/85 via-forest-950/25 to-transparent" />
            <div class="relative flex h-full flex-col justify-end p-6 text-cream">
              <h3 class="font-display text-2xl tracking-tight">{{ tile.label }}</h3>
              <p class="mt-2 max-w-sm text-sm text-cream/75">{{ tile.detail }}</p>
            </div>
          </RouterLink>
        </Reveal>
      </div>

      <Reveal class-name="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div
          v-for="house in houses"
          :key="house.name"
          class="border border-forest-900/10 bg-paper p-5"
          :style="{ borderTopWidth: '3px', borderTopColor: house.colour }"
        >
          <p class="font-display text-xl text-forest-900">{{ house.name }}</p>
          <p class="mt-1 text-sm italic text-forest-900/55">{{ house.motto }}</p>
          <p class="mt-4 text-[11px] uppercase tracking-widest2 text-forest-900/45">
            {{ house.points.toLocaleString() }} pts · since {{ house.founded }}
          </p>
        </div>
      </Reveal>
    </div>
  </section>
</template>
