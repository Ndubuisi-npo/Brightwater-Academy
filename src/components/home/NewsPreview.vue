<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { ArrowUpRight, MapPin } from 'lucide-vue-next'
import Reveal from '../Reveal.vue'
import NewsCard from '../NewsCard.vue'
import { news, events } from '@/data/news'
import { formatDayMonth } from '@/utils/format'

const featured = computed(() => news[0])
const rest = computed(() => news.slice(1, 3))
const upcoming = computed(() => {
  const now = new Date()
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())

  return events
    .filter((event) => new Date(`${event.date}T00:00:00`) >= today)
    .sort((a, b) => a.date.localeCompare(b.date))
    .slice(0, 6)
})
</script>

<template>
  <section class="border-t border-forest-900/10 bg-paper">
    <div class="mx-auto max-w-8xl px-5 py-16 sm:px-8 lg:py-24">
      <div class="grid gap-12 lg:grid-cols-[1.6fr_1fr] lg:gap-16">
        <div>
          <Reveal class-name="flex items-end justify-between gap-6">
            <div>
              <p class="eyebrow text-brass-600">From Brightwater Academy</p>
              <h2 class="mt-4 font-display text-3xl leading-tight tracking-tight text-forest-900 sm:text-[2.4rem]">
                This week at school
              </h2>
            </div>
            <RouterLink
              to="/news"
              class="group inline-flex shrink-0 items-center gap-2 text-[11px] font-semibold uppercase tracking-widest2 text-forest-800"
            >
              All news
              <ArrowUpRight class="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </RouterLink>
          </Reveal>

          <div class="mt-10 space-y-5">
            <Reveal>
              <NewsCard :item="featured" featured />
            </Reveal>
            <div class="grid gap-5 sm:grid-cols-2">
              <Reveal v-for="(item, i) in rest" :key="item.slug" :delay="i * 0.1">
                <NewsCard :item="item" />
              </Reveal>
            </div>
          </div>
        </div>

        <Reveal :delay="0.15">
          <p class="eyebrow text-brass-600">Diary</p>
          <h2 class="mt-4 font-display text-3xl leading-tight tracking-tight text-forest-900 sm:text-[2.4rem]">
            What is coming up
          </h2>
          <ul class="mt-10 divide-y divide-forest-900/10 border-y border-forest-900/10">
            <li v-for="event in upcoming" :key="event.title" class="flex gap-5 py-5">
              <div class="w-14 shrink-0 border-r border-forest-900/10 pr-4 text-center">
                <p class="font-display text-2xl leading-none text-forest-900">{{ formatDayMonth(event.date).day }}</p>
                <p class="mt-1 text-[10px] font-semibold tracking-widest2 text-brass-600">
                  {{ formatDayMonth(event.date).month }}
                </p>
                <p class="mt-0.5 text-[10px] text-forest-900/40">{{ formatDayMonth(event.date).weekday }}</p>
              </div>
              <div>
                <p class="text-[10px] font-semibold uppercase tracking-widest2 text-forest-900/40">
                  {{ event.type }}
                </p>
                <h3 class="mt-1.5 font-display text-lg leading-snug text-forest-900">{{ event.title }}</h3>
                <p class="mt-1.5 flex items-center gap-2 text-sm text-forest-900/60">
                  <MapPin class="h-3.5 w-3.5 shrink-0 text-brass-600" />
                  {{ event.time }} · {{ event.location }}
                </p>
              </div>
            </li>
          </ul>
          <RouterLink
            to="/news#calendar"
            class="group mt-6 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-widest2 text-forest-800"
          >
            Full calendar and term dates
            <ArrowUpRight class="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </RouterLink>
        </Reveal>
      </div>
    </div>
  </section>
</template>
