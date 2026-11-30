<script setup lang="ts">
import { computed, ref } from 'vue'
import PageHeader from '@/components/PageHeader.vue'
import ChapterNav from '@/components/ChapterNav.vue'
import SectionHeading from '@/components/SectionHeading.vue'
import Reveal from '@/components/Reveal.vue'
import CtaBand from '@/components/CtaBand.vue'
import { clubs, dayShape, support } from '@/data/life'
import { houses } from '@/data/school'
import { images } from '@/data/images'
import type { Club } from '@/types/school'
import { useInView } from '@/composables/useInView'

const chapters = [
  { id: 'houses', label: 'The four houses' },
  { id: 'clubs', label: 'Clubs & societies' },
  { id: 'sport', label: 'Sport' },
  { id: 'day', label: 'A day at Brightwater Academy' },
  { id: 'support', label: 'Pastoral care' }
]

const categories: (Club['category'] | 'All')[] = ['All', 'Sport', 'Arts', 'Academic', 'Service', 'Outdoors']

const filter = ref<Club['category'] | 'All'>('All')
const visible = computed(() => (filter.value === 'All' ? clubs : clubs.filter((club) => club.category === filter.value)))

const leader = [...houses].sort((a, b) => b.points - a.points)[0]
const maxPoints = Math.max(...houses.map((h) => h.points))

const sportStats = [
  { value: '71%', label: 'Students playing weekly' },
  { value: '23', label: 'Teams across four sports' },
  { value: '2', label: 'League finals in 2026' }
]

const headerMeta = [
  { label: 'Clubs & societies', value: '40+' },
  { label: 'Houses', value: '4' },
  { label: 'Sports teams', value: '23' },
  { label: 'Library open until', value: '6pm' }
]

const { target: houseBarsTarget, isVisible: houseBarsVisible } = useInView({ once: true })
</script>

<template>
  <PageHeader
    index="04"
    title="Student Life"
    lede="Four houses, forty clubs, twenty-eight after-school activities and a wellbeing room that needs no appointment. What happens around lessons is not an extra here."
    :image="images.drama"
    :meta="headerMeta"
  />
  <ChapterNav :chapters="chapters" />

  <section id="houses" class="scroll-mt-32 bg-paper">
    <div class="mx-auto max-w-8xl px-5 py-16 sm:px-8 lg:py-24">
      <SectionHeading
        eyebrow="The four houses"
        title="Everybody is in a house from the first morning, for all seven years."
        :lede="`Points come from everything: fixtures, concerts, debating, attendance and service. ${leader.name} currently leads the shield.`"
      />
      <div ref="houseBarsTarget" class="mt-14 grid gap-5 sm:grid-cols-2">
        <Reveal v-for="(house, i) in houses" :key="house.name" :delay="i * 0.07" class-name="border border-forest-900/10 bg-cream p-7">
          <div class="flex items-start justify-between gap-4">
            <div>
              <span class="inline-block h-3 w-10" :style="{ backgroundColor: house.colour }" aria-hidden="true" />
              <h3 class="mt-4 font-display text-3xl tracking-tight text-forest-900">{{ house.name }}</h3>
              <p class="mt-1.5 font-display text-lg italic text-forest-900/55">{{ house.motto }}</p>
            </div>
            <p class="text-right">
              <span class="block font-display text-3xl text-forest-900">
                {{ house.points.toLocaleString() }}
              </span>
              <span class="text-[10px] uppercase tracking-widest2 text-forest-900/45">points</span>
            </p>
          </div>
          <div class="mt-6 h-1.5 w-full bg-forest-900/10">
            <div
              class="h-full house-bar"
              :style="{
                backgroundColor: house.colour,
                width: houseBarsVisible ? `${(house.points / maxPoints) * 100}%` : '0%'
              }"
            />
          </div>
          <p class="mt-3 text-[11px] uppercase tracking-widest2 text-forest-900/40">
            Founded {{ house.founded }}
          </p>
        </Reveal>
      </div>
    </div>
  </section>

  <section id="clubs" class="scroll-mt-32 border-t border-forest-900/10 bg-cream">
    <div class="mx-auto max-w-8xl px-5 py-16 sm:px-8 lg:py-24">
      <SectionHeading
        eyebrow="Clubs & societies"
        title="Something on every lunchtime and every night of the week."
        lede="Clubs are free, and any student can start a new one with a member of staff and six sign-ups."
      />
      <div class="mt-10 flex flex-wrap gap-2" role="tablist" aria-label="Filter clubs by category">
        <button
          v-for="category in categories"
          :key="category"
          type="button"
          role="tab"
          :aria-selected="filter === category"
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

      <TransitionGroup
        tag="div"
        class="mt-10 grid gap-px border-t border-forest-900/15 sm:grid-cols-2 lg:grid-cols-3"
        name="club-fade"
      >
        <article
          v-for="club in visible"
          :key="club.name"
          class="border-b border-forest-900/15 bg-cream p-6 sm:odd:border-r lg:border-r lg:[&:nth-child(3n)]:border-r-0"
        >
          <p class="eyebrow text-brass-600">{{ club.category }}</p>
          <h3 class="mt-3 font-display text-xl text-forest-900">{{ club.name }}</h3>
          <p class="mt-2 text-sm text-forest-900/60">{{ club.description }}</p>
          <p class="mt-4 text-[11px] uppercase tracking-widest2 text-forest-900/45">{{ club.when }}</p>
        </article>
      </TransitionGroup>
    </div>
  </section>

  <section id="sport" class="scroll-mt-32 bg-forest-950 text-cream">
    <div class="mx-auto grid max-w-8xl gap-10 px-5 py-16 sm:px-8 lg:grid-cols-[1.1fr_1fr] lg:gap-16 lg:py-24">
      <Reveal>
        <img :src="images.sport" alt="Students playing football on the school field" class="aspect-[3/2] w-full object-cover" />
      </Reveal>
      <Reveal :delay="0.1">
        <p class="eyebrow text-brass-300">Sport</p>
        <h2 class="mt-4 font-display text-3xl leading-[1.1] tracking-tight sm:text-[2.4rem]">
          Twenty-three teams, and a place to play if you are nowhere near one of them.
        </h2>
        <p class="mt-6 text-base leading-relaxed text-cream/70">
          Competitive squads train in football, basketball, table tennis and athletics, with fixtures against
          other Lagos schools every fortnight in season. Alongside them sits a recreational programme with no
          trials at all — turn up, play, go home. In 2026, 71% of students played in at least one organised
          session a week.
        </p>
        <dl class="mt-10 grid gap-y-6 border-t border-white/15 pt-6 sm:grid-cols-3">
          <div v-for="item in sportStats" :key="item.label">
            <dd class="font-display text-3xl text-brass-200">{{ item.value }}</dd>
            <dt class="mt-2 text-sm text-cream/60">{{ item.label }}</dt>
          </div>
        </dl>
      </Reveal>
    </div>
  </section>

  <section id="day" class="scroll-mt-32 bg-paper">
    <div class="mx-auto max-w-8xl px-5 py-16 sm:px-8 lg:py-24">
      <SectionHeading
        eyebrow="A day at Brightwater Academy"
        title="Bell to bell, and what happens either side of it."
        lede="Six fifty-minute lessons, a fifty-five minute lunch, and a five-minute movement gap between lessons instead of a scramble."
      />
      <ol class="mt-14 border-l border-forest-900/15 pl-6 sm:pl-10">
        <Reveal v-for="(slot, i) in dayShape" :key="slot.time" :delay="i * 0.05" class-name="relative pb-9 last:pb-0">
          <span class="absolute -left-[1.9rem] top-1.5 h-2.5 w-2.5 rotate-45 bg-brass-500 sm:-left-[2.9rem]" />
          <div class="flex flex-wrap items-baseline gap-x-5 gap-y-1">
            <p class="font-display text-xl text-brass-600">{{ slot.time }}</p>
            <h3 class="font-display text-xl text-forest-900">{{ slot.label }}</h3>
          </div>
          <p class="mt-2 max-w-2xl text-base leading-relaxed text-forest-900/65">{{ slot.detail }}</p>
        </Reveal>
      </ol>
    </div>
  </section>

  <section id="support" class="scroll-mt-32 bg-cream">
    <div class="mx-auto max-w-8xl px-5 py-16 sm:px-8 lg:py-24">
      <SectionHeading
        eyebrow="Pastoral care"
        title="Being known is the whole strategy."
        lede="Nothing here is complicated. It works because the same adults stay with the same students long enough to notice a change."
      />
      <div class="mt-14 grid gap-px border-t border-forest-900/15 sm:grid-cols-2">
        <Reveal
          v-for="(item, i) in support"
          :key="item.title"
          :delay="i * 0.07"
          class-name="border-b border-forest-900/15 p-7 sm:odd:border-r"
        >
          <h3 class="font-display text-2xl leading-snug tracking-tight text-forest-900">
            {{ item.title }}
          </h3>
          <p class="mt-3 text-base leading-relaxed text-forest-900/65">{{ item.body }}</p>
        </Reveal>
      </div>
    </div>
  </section>

  <CtaBand
    eyebrow="Student voice"
    title="Our student council meets the Vice Principal every month, and it shows."
    body="The extended library hours and the current tuck shop menu were both student proposals, put together by the prefects and approved by school management."
    :primary="{ label: 'Read the latest news', to: '/news' }"
    :secondary="{ label: 'Talk to the welfare team', to: '/contact#directory' }"
  />
</template>

<style scoped>
.house-bar {
  transition: width 1s cubic-bezier(0.22, 1, 0.36, 1);
}
.club-fade-enter-active,
.club-fade-leave-active {
  transition: opacity 0.35s ease, transform 0.35s ease;
}
.club-fade-enter-from {
  opacity: 0;
  transform: translateY(12px);
}
.club-fade-leave-to {
  opacity: 0;
}
.club-fade-leave-active {
  position: absolute;
}
</style>
