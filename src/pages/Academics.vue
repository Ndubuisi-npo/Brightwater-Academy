<script setup lang="ts">
import { ref } from 'vue'
import PageHeader from '@/components/PageHeader.vue'
import ChapterNav from '@/components/ChapterNav.vue'
import SectionHeading from '@/components/SectionHeading.vue'
import Reveal from '@/components/Reveal.vue'
import CtaBand from '@/components/CtaBand.vue'
import { keyStages, departments, results } from '@/data/academics'
import { images } from '@/data/images'
import { useAccordionTransition } from '@/composables/useAccordionTransition'

const chapters = [
  { id: 'approach', label: 'Our approach' },
  { id: 'jss', label: 'Junior Secondary' },
  { id: 'sss', label: 'Senior Secondary' },
  { id: 'exams', label: 'WAEC, NECO & JAMB' },
  { id: 'departments', label: 'Departments' }
]

const headerMeta = results.map((r) => ({ label: r.label, value: r.value }))

const approachPoints = [
  {
    title: 'Same-week correction',
    body: 'Maths and English run a short catch-up class within the same week a misconception appears, not at the next exam.'
  },
  {
    title: 'Continuous assessment',
    body: 'Every term includes two tests and a project per subject, published to parents alongside the exam score, not instead of it.'
  },
  {
    title: 'One elective beyond the core, always',
    body: 'No student drops every practical or vocational subject in Senior Secondary, whatever their stream.'
  },
  {
    title: 'No streaming before SSS1',
    body: 'Mixed-ability teaching throughout Junior Secondary; Science, Arts and Commercial streaming begins only at SSS1.'
  }
]

const openDept = ref<string>(departments[0].name)
function toggleDept(name: string) {
  openDept.value = openDept.value === name ? '' : name
}
const { onEnter, onAfterEnter, onLeave } = useAccordionTransition()
</script>

<template>
  <PageHeader
    index="02"
    title="Academics"
    lede="A full curriculum from JSS1 to JSS3, three streams at Senior Secondary, and preparation for WAEC, NECO and JAMB that starts long before the exam year."
    :image="images.scienceLab"
    :meta="headerMeta"
  />
  <ChapterNav :chapters="chapters" />

  <section id="approach" class="scroll-mt-32 bg-paper">
    <div class="mx-auto max-w-8xl px-5 py-16 sm:px-8 lg:py-24">
      <div class="grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
        <div>
          <SectionHeading
            eyebrow="Our approach"
            title="Knowledge first, then the argument about it."
            lede="Every scheme of work at Brightwater Academy is built the same way: a body of knowledge worth having, then a question about it that has no tidy answer."
          />
          <div class="mt-8 space-y-5 text-base leading-relaxed text-forest-900/70">
            <p>
              Departments plan across each other. When Year 8 meets the industrial revolution in history in
              October, they meet Victorian writing in English in November and the chemistry of iron in January.
              Students notice, and they start making connections we did not plan for.
            </p>
            <p>
              Assessment is deliberately unglamorous: low-stakes recall every lesson, one substantial piece of
              extended writing a fortnight, and formal mocks twice a year in the real hall so the room is never a
              surprise. We publish the homework timetable a term ahead so families can plan.
            </p>
          </div>
          <ul class="mt-10 grid gap-5 sm:grid-cols-2">
            <Reveal
              v-for="(item, i) in approachPoints"
              :key="item.title"
              :delay="i * 0.06"
              class-name="border-t border-forest-900/15 pt-4"
            >
              <h3 class="font-display text-lg text-forest-900">{{ item.title }}</h3>
              <p class="mt-2 text-sm leading-relaxed text-forest-900/60">{{ item.body }}</p>
            </Reveal>
          </ul>
        </div>
        <Reveal :delay="0.1" class-name="lg:sticky lg:top-32 lg:self-start">
          <img :src="images.library" alt="Students studying in the school library" class="aspect-[4/5] w-full object-cover" />
          <p class="mt-4 text-sm text-forest-900/55">
            The library, open until 6.00pm four days a week and staffed by SSS volunteers preparing for their own exams.
          </p>
        </Reveal>
      </div>
    </div>
  </section>

  <section
    v-for="(stage, index) in keyStages"
    :key="stage.id"
    :id="stage.id"
    :class="['scroll-mt-32 border-t border-forest-900/10', index % 2 === 0 ? 'bg-cream' : 'bg-paper']"
  >
    <div class="mx-auto max-w-8xl px-5 py-16 sm:px-8 lg:py-24">
      <div class="grid gap-10 lg:grid-cols-[0.6fr_1.4fr] lg:gap-16">
        <Reveal>
          <p class="font-display text-6xl leading-none text-brass-400">
            {{ String(index + 1).padStart(2, '0') }}
          </p>
          <p class="eyebrow mt-6 text-brass-700">{{ stage.label }}</p>
          <p class="mt-2 text-sm text-forest-900/55">{{ stage.years }}</p>
        </Reveal>
        <Reveal :delay="0.08">
          <h2 class="max-w-2xl font-display text-3xl leading-[1.1] tracking-tight text-forest-900 sm:text-[2.4rem]">
            {{ stage.headline }}
          </h2>
          <p class="mt-6 max-w-2xl text-base leading-relaxed text-forest-900/70 sm:text-lg">
            {{ stage.body }}
          </p>
          <ul class="mt-10 grid gap-px border-t border-forest-900/15 sm:grid-cols-2">
            <li
              v-for="point in stage.points"
              :key="point"
              class="border-b border-forest-900/15 py-4 pr-6 text-sm text-forest-900/75 sm:odd:border-r sm:odd:pr-6 sm:even:pl-6"
            >
              {{ point }}
            </li>
          </ul>
        </Reveal>
      </div>
    </div>
  </section>

  <section id="departments" class="scroll-mt-32 border-t border-forest-900/10 bg-paper">
    <div class="mx-auto max-w-8xl px-5 py-16 sm:px-8 lg:py-24">
      <SectionHeading
        eyebrow="Departments"
        title="Nine faculties, each with a head who still teaches a full timetable."
        lede="Select a department to see what it offers and who leads it."
      />
      <div class="mt-14 divide-y divide-forest-900/10 border-y border-forest-900/10">
        <div v-for="dept in departments" :key="dept.name">
          <button
            type="button"
            :aria-expanded="openDept === dept.name"
            class="group flex w-full items-center justify-between gap-6 py-6 text-left"
            @click="toggleDept(dept.name)"
          >
            <span class="flex flex-wrap items-baseline gap-x-5 gap-y-1">
              <span class="font-display text-2xl tracking-tight text-forest-900 sm:text-3xl">
                {{ dept.name }}
              </span>
              <span class="text-[11px] uppercase tracking-widest2 text-forest-900/45">
                Head of faculty · {{ dept.lead }}
              </span>
            </span>
            <span
              :class="[
                'shrink-0 text-[11px] font-semibold uppercase tracking-widest2 transition-colors',
                openDept === dept.name ? 'text-brass-600' : 'text-forest-900/40 group-hover:text-forest-900'
              ]"
            >
              {{ openDept === dept.name ? 'Close' : 'View' }}
            </span>
          </button>
          <Transition name="accordion" @enter="onEnter" @after-enter="onAfterEnter" @leave="onLeave">
            <div v-if="openDept === dept.name" class="overflow-hidden">
              <div class="grid gap-8 pb-8 lg:grid-cols-2">
                <p class="max-w-xl text-base leading-relaxed text-forest-900/70">{{ dept.summary }}</p>
                <ul class="flex flex-wrap gap-2">
                  <li
                    v-for="subject in dept.subjects"
                    :key="subject"
                    class="border border-forest-900/15 bg-cream px-3.5 py-1.5 text-sm text-forest-900/80"
                  >
                    {{ subject }}
                  </li>
                </ul>
              </div>
            </div>
          </Transition>
        </div>
      </div>
    </div>
  </section>

  <CtaBand
    eyebrow="Curriculum questions"
    title="Want the full curriculum map, subject by subject?"
    body="We publish every scheme of work and the fortnightly homework timetable. Ask the curriculum office and we will send the lot, including the reading lists."
    :primary="{ label: 'Email the curriculum office', to: '/contact#directory' }"
    :secondary="{ label: 'See fees & requirements', to: '/admissions#criteria' }"
  />
</template>
