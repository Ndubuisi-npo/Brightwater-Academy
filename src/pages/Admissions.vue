<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { ArrowRight, MapPin } from 'lucide-vue-next'
import PageHeader from '@/components/PageHeader.vue'
import ChapterNav from '@/components/ChapterNav.vue'
import SectionHeading from '@/components/SectionHeading.vue'
import Reveal from '@/components/Reveal.vue'
import Accordion from '@/components/Accordion.vue'
import CtaBand from '@/components/CtaBand.vue'
import { applicationSteps, criteria, admissionsFacts, faqs } from '@/data/admissions'
import { events } from '@/data/news'
import { formatDayMonth } from '@/utils/format'
import { images } from '@/data/images'

const chapters = [
  { id: 'process', label: 'How to apply' },
  { id: 'events', label: 'Open days' },
  { id: 'criteria', label: 'Fees & requirements' },
  { id: 'faq', label: 'Questions' }
]

const headerMeta = admissionsFacts.map((fact) => ({ label: fact.label, value: fact.value }))

const openEvents = computed(() => events.filter((e) => e.type === 'Open Evening' || e.type === 'Deadline'))

const eventTypes = [
  {
    title: 'Open Day',
    when: 'Thursday 8 October, 10.00am – 2.00pm',
    body: 'Every department open, students staffing their own subject stands, and the Principal speaking twice so you can catch whichever slot suits.'
  },
  {
    title: 'Wednesday morning tours',
    when: 'Every Wednesday in term, 10.00am',
    body: 'Small groups of six families, walked around by SSS2 students during live lessons. Book by email or phone; usually available the same week.'
  },
  {
    title: 'Taster classes',
    when: 'Two days each July',
    body: 'For candidates holding an offer. Four lessons, lunch in the hall, and an introduction to their class buddy and form teacher.'
  }
]
</script>

<template>
  <PageHeader
    index="03"
    title="Admissions"
    lede="Joining in JSS1, transferring mid-session, or coming to us for SSS1 — here is every step, every date, and an honest account of how places are decided."
    :image="images.openDay"
    :meta="headerMeta"
  />
  <ChapterNav :chapters="chapters" />

  <section id="process" class="scroll-mt-32 bg-paper">
    <div class="mx-auto max-w-8xl px-5 py-16 sm:px-8 lg:py-24">
      <SectionHeading
        eyebrow="How to apply"
        title="Five steps between now and the first day of JSS1."
        lede="Admission is based on our own entrance examination and interview, not a catchment area. Applying directly and visiting both matter here."
      />
      <ol class="mt-16 space-y-px border-t border-forest-900/15">
        <Reveal
          v-for="(step, i) in applicationSteps"
          :key="step.step"
          :delay="i * 0.06"
          class-name="grid gap-4 border-b border-forest-900/15 py-8 lg:grid-cols-[auto_1fr_1.4fr] lg:items-start lg:gap-10"
        >
          <p class="font-display text-4xl leading-none text-brass-400 lg:w-20">{{ step.step }}</p>
          <div>
            <h3 class="font-display text-2xl leading-snug tracking-tight text-forest-900">
              {{ step.title }}
            </h3>
            <p class="eyebrow mt-2 text-brass-700">{{ step.when }}</p>
          </div>
          <p class="max-w-2xl text-base leading-relaxed text-forest-900/70">{{ step.body }}</p>
        </Reveal>
      </ol>

      <Reveal class-name="mt-12 flex flex-wrap items-center gap-4 border-l-2 border-clay-500 bg-cream p-7">
        <p class="max-w-2xl text-base text-forest-900/75">
          <span class="font-semibold text-forest-900">Deadline:</span> completed forms and the entrance exam fee
          are due by <strong>30 April 2027</strong>. Late applications are only considered if places remain after
          the exam, which is not guaranteed.
        </p>
        <RouterLink
          to="/contact#form"
          class="group inline-flex items-center gap-2.5 bg-forest-900 px-6 py-3.5 text-[11px] font-semibold uppercase tracking-widest2 text-cream transition-colors hover:bg-forest-950"
        >
          Ask an admissions question
          <ArrowRight class="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
        </RouterLink>
      </Reveal>
    </div>
  </section>

  <section id="events" class="scroll-mt-32 bg-forest-950 text-cream">
    <div class="mx-auto max-w-8xl px-5 py-16 sm:px-8 lg:py-24">
      <SectionHeading
        tone="light"
        eyebrow="Open days"
        title="Three ways to see the school before you decide."
        lede="Nothing is rehearsed for visitors. If a corridor is loud on a Wednesday morning, you should see that too."
      />
      <div class="mt-14 grid gap-px border-t border-white/15 lg:grid-cols-3">
        <Reveal
          v-for="(item, i) in eventTypes"
          :key="item.title"
          :delay="i * 0.08"
          class-name="border-b border-white/15 p-7 lg:border-r lg:last:border-r-0"
        >
          <h3 class="font-display text-2xl tracking-tight">{{ item.title }}</h3>
          <p class="eyebrow mt-3 text-brass-300">{{ item.when }}</p>
          <p class="mt-4 text-sm leading-relaxed text-cream/65">{{ item.body }}</p>
        </Reveal>
      </div>

      <Reveal class-name="mt-14">
        <p class="eyebrow text-brass-300">Key admissions dates</p>
        <ul class="mt-6 divide-y divide-white/10 border-y border-white/10">
          <li v-for="event in openEvents" :key="event.title" class="flex flex-wrap items-center gap-x-8 gap-y-2 py-5">
            <div class="flex w-24 shrink-0 items-baseline gap-2">
              <span class="font-display text-2xl text-brass-200">{{ formatDayMonth(event.date).day }}</span>
              <span class="text-[11px] font-semibold tracking-widest2 text-cream/50">
                {{ formatDayMonth(event.date).month }} · {{ formatDayMonth(event.date).weekday }}
              </span>
            </div>
            <p class="font-display text-lg">{{ event.title }}</p>
            <p class="flex items-center gap-2 text-sm text-cream/55">
              <MapPin class="h-3.5 w-3.5 text-brass-300" />
              {{ event.time }} · {{ event.location }}
            </p>
            <p class="ml-auto text-[11px] uppercase tracking-widest2 text-cream/40">{{ event.audience }}</p>
          </li>
        </ul>
      </Reveal>
    </div>
  </section>

  <section id="criteria" class="scroll-mt-32 bg-paper">
    <div class="mx-auto max-w-8xl px-5 py-16 sm:px-8 lg:py-24">
      <div class="grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
        <div>
          <SectionHeading
            eyebrow="Fees & requirements"
            title="How admission is actually decided."
            lede="There is an entrance exam and an interview for every candidate. In 2026 we received 410 applications for 175 JSS1 places, and admission was decided on exam performance first."
          />
          <ol class="mt-12 divide-y divide-forest-900/10 border-y border-forest-900/10">
            <li v-for="item in criteria" :key="item.rank" class="flex gap-6 py-5">
              <span class="font-display text-2xl leading-none text-brass-500">{{ item.rank }}</span>
              <div>
                <h3 class="font-display text-lg text-forest-900">{{ item.rule }}</h3>
                <p class="mt-1.5 text-sm text-forest-900/60">{{ item.detail }}</p>
              </div>
            </li>
          </ol>
        </div>

        <Reveal :delay="0.1" class-name="space-y-6">
          <div class="border border-forest-900/10 bg-cream p-7">
            <p class="eyebrow text-brass-700">SSS1 entry</p>
            <p class="mt-4 font-display text-2xl leading-snug text-forest-900">
              Entrance exam plus interview, same as JSS1.
            </p>
            <p class="mt-4 text-sm leading-relaxed text-forest-900/65">
              Candidates transferring from another school sit the same written exam and are asked for their most
              recent report card and Junior WAEC (BECE) result where available. Applications from students at
              other schools are very welcome and are assessed on the same basis as our own JSS3 leavers.
            </p>
          </div>
          <div class="border border-forest-900/10 p-7">
            <p class="eyebrow text-brass-700">Mid-session transfers</p>
            <p class="mt-4 text-sm leading-relaxed text-forest-900/65">
              Handled by our own admissions office through a shorter placement test rather than the full entrance
              exam. Email us and we will confirm within three working days whether there is space in the class,
              then arrange a visit before you commit.
            </p>
            <a
              href="mailto:admissions@fountainheightscollege.edu.ng"
              class="mt-4 inline-block break-all text-sm text-forest-800 underline decoration-brass-400 underline-offset-4"
            >
              admissions@fountainheightscollege.edu.ng
            </a>
          </div>
          <div class="border border-forest-900/10 p-7">
            <p class="eyebrow text-brass-700">If a place isn't offered</p>
            <p class="mt-4 text-sm leading-relaxed text-forest-900/65">
              Families may request written feedback on the exam and interview, and reapply the following session.
              We keep a short waiting list through the first half of First Term in case a confirmed place is
              declined.
            </p>
          </div>
        </Reveal>
      </div>
    </div>
  </section>

  <section id="faq" class="scroll-mt-32 bg-cream">
    <div class="mx-auto max-w-8xl px-5 py-16 sm:px-8 lg:py-24">
      <div class="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <SectionHeading
          eyebrow="Questions"
          title="The things families actually ask us."
          lede="If yours is not here, phone the office — someone who knows the answer will pick up."
        />
        <div>
          <Accordion :items="faqs" />
        </div>
      </div>
    </div>
  </section>

  <CtaBand
    eyebrow="Still deciding"
    title="Come on a Wednesday. Bring your list of awkward questions."
    body="Tours are small, honest and led by students. Email or phone the admissions office and we will usually fit you in the same week."
    :primary="{ label: 'Request a tour', to: '/contact#form' }"
    :secondary="{ label: 'See a day at Fountain Heights', to: '/student-life#day' }"
  />
</template>
