<script setup lang="ts">
import { computed, ref } from 'vue'
import { MapPin, Users } from 'lucide-vue-next'
import PageHeader from '@/components/PageHeader.vue'
import ChapterNav from '@/components/ChapterNav.vue'
import SectionHeading from '@/components/SectionHeading.vue'
import Reveal from '@/components/Reveal.vue'
import NewsCard from '@/components/NewsCard.vue'
import CtaBand from '@/components/CtaBand.vue'
import { news, events, termDates } from '@/data/news'
import { formatDayMonth } from '@/utils/format'
import { images } from '@/data/images'
import type { NewsItem } from '@/types/school'

const chapters = [
  { id: 'stories', label: 'Latest stories' },
  { id: 'calendar', label: 'Calendar' },
  { id: 'terms', label: 'Term dates' }
]

const filters: (NewsItem['category'] | 'All')[] = ['All', 'Academic', 'Sport', 'Arts', 'Community']

const filter = ref<NewsItem['category'] | 'All'>('All')
const visible = computed(() => (filter.value === 'All' ? news : news.filter((item) => item.category === filter.value)))
const featured = computed(() => visible.value[0])
const rest = computed(() => visible.value.slice(1))

const headerMeta = [
  { label: 'Stories this term', value: '24' },
  { label: 'Events this term', value: '38' },
  { label: 'Student reporters', value: '11' },
  { label: 'Next open evening', value: '17 Sep' }
]
</script>

<template>
  <PageHeader
    index="05"
    title="News & Events"
    lede="Written by staff and by the student newsroom, who file two stories a fortnight and are notably less diplomatic than we are."
    :image="images.library"
    :meta="headerMeta"
  />
  <ChapterNav :chapters="chapters" />

  <section id="stories" class="scroll-mt-32 bg-paper">
    <div class="mx-auto max-w-8xl px-5 py-16 sm:px-8 lg:py-24">
      <SectionHeading eyebrow="Latest stories" title="What has been happening at Brightwater Academy.">
        <template #aside>
          <div class="flex flex-wrap gap-2">
            <button
              v-for="category in filters"
              :key="category"
              type="button"
              :aria-pressed="filter === category"
              :class="[
                'rounded-full px-4 py-2 text-[11px] font-semibold uppercase tracking-widest2 transition-colors',
                filter === category
                  ? 'bg-forest-900 text-cream'
                  : 'border border-forest-900/20 text-forest-900/70 hover:bg-forest-900/[0.06]'
              ]"
              @click="filter = category"
            >
              {{ category }}
            </button>
          </div>
        </template>
      </SectionHeading>

      <div v-if="featured" class="mt-14 space-y-6">
        <Transition name="fade" mode="out-in">
          <div :key="featured.slug">
            <NewsCard :item="featured" featured />
          </div>
        </Transition>
        <TransitionGroup tag="div" name="club-fade" class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <NewsCard v-for="item in rest" :key="item.slug" :item="item" />
        </TransitionGroup>
      </div>
      <p v-else class="mt-14 border border-dashed border-forest-900/20 p-10 text-center text-forest-900/55">
        No stories in this category yet. Try another filter.
      </p>
    </div>
  </section>

  <section id="calendar" class="scroll-mt-32 bg-forest-950 text-cream">
    <div class="mx-auto max-w-8xl px-5 py-16 sm:px-8 lg:py-24">
      <SectionHeading
        tone="light"
        eyebrow="Calendar"
        title="Everything in the diary for First Term."
        lede="Concerts, fixtures, parents’ evenings and deadlines. Spectators and family are welcome at anything marked ‘all welcome’."
      />
      <ul class="mt-14 divide-y divide-white/10 border-y border-white/10">
        <Reveal
          v-for="(event, i) in events"
          :key="event.title"
          :delay="Math.min(i * 0.04, 0.3)"
          tag="li"
          class-name="grid gap-4 py-6 lg:grid-cols-[7rem_1fr_1fr_auto] lg:items-center lg:gap-8"
        >
          <div class="flex items-baseline gap-2">
            <span class="font-display text-3xl leading-none text-brass-200">{{ formatDayMonth(event.date).day }}</span>
            <span class="text-[11px] font-semibold tracking-widest2 text-cream/50">
              {{ formatDayMonth(event.date).month }}
              <span class="ml-1.5 text-cream/35">{{ formatDayMonth(event.date).weekday }}</span>
            </span>
          </div>
          <div>
            <p class="text-[10px] font-semibold uppercase tracking-widest2 text-brass-300">
              {{ event.type }}
            </p>
            <h3 class="mt-1.5 font-display text-xl leading-snug">{{ event.title }}</h3>
          </div>
          <p class="flex items-center gap-2.5 text-sm text-cream/60">
            <MapPin class="h-4 w-4 shrink-0 text-brass-300" />
            {{ event.time }} · {{ event.location }}
          </p>
          <p class="flex items-center gap-2.5 text-sm text-cream/60 lg:justify-end">
            <Users class="h-4 w-4 shrink-0 text-brass-300" />
            {{ event.audience }}
          </p>
        </Reveal>
      </ul>
    </div>
  </section>

  <section id="terms" class="scroll-mt-32 bg-paper">
    <div class="mx-auto max-w-8xl px-5 py-16 sm:px-8 lg:py-24">
      <SectionHeading
        eyebrow="Term dates"
        title="The 2026 / 2027 academic session."
        lede="Three terms, each with a one-week midterm break in the middle. WAEC and NECO exams for SSS3 sit within Second and Third Term."
      />
      <div class="mt-14 grid gap-px border-t border-forest-900/15 lg:grid-cols-3">
        <Reveal
          v-for="(term, i) in termDates"
          :key="term.term"
          :delay="i * 0.08"
          class-name="border-b border-forest-900/15 p-7 lg:border-r lg:last:border-r-0"
        >
          <h3 class="font-display text-2xl tracking-tight text-forest-900">{{ term.term }}</h3>
          <dl class="mt-6 space-y-3 text-sm">
            <div class="flex justify-between gap-4 border-b border-forest-900/10 pb-3">
              <dt class="text-forest-900/55">Starts</dt>
              <dd class="font-medium text-forest-900">{{ term.start }}</dd>
            </div>
            <div class="flex justify-between gap-4 border-b border-forest-900/10 pb-3">
              <dt class="text-forest-900/55">Ends</dt>
              <dd class="font-medium text-forest-900">{{ term.end }}</dd>
            </div>
          </dl>
          <p class="mt-4 text-sm text-brass-700">{{ term.half }}</p>
        </Reveal>
      </div>
    </div>
  </section>

  <CtaBand
    eyebrow="Stay in touch"
    title="The weekly bulletin goes out every Friday at four."
    body="One email, five minutes to read: what happened, what is coming, and anything you need to sign. Ask the office to add you, whether or not you have a child here."
    :primary="{ label: 'Join the mailing list', to: '/contact#form' }"
    :secondary="{ label: 'See term dates', to: '/news#terms' }"
  />
</template>
