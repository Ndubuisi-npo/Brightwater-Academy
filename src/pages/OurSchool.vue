<script setup lang="ts">
import PageHeader from '@/components/PageHeader.vue'
import ChapterNav from '@/components/ChapterNav.vue'
import SectionHeading from '@/components/SectionHeading.vue'
import Reveal from '@/components/Reveal.vue'
import CtaBand from '@/components/CtaBand.vue'
import { school, values, timeline, stats } from '@/data/school'
import { leadership, governors } from '@/data/people'
import { results, destinations } from '@/data/academics'
import { images } from '@/data/images'

const chapters = [
  { id: 'values', label: 'Vision & values' },
  { id: 'leadership', label: 'Leadership' },
  { id: 'history', label: 'Our history' },
  { id: 'results', label: 'Results & recognition' },
  { id: 'governance', label: 'Governance' }
]

const headerMeta = [
  { label: 'Founded', value: String(school.founded) },
  { label: 'Students', value: stats[0].value },
  { label: 'Ages', value: 'JSS1 – SSS3' },
  { label: 'Status', value: 'Approved' }
]
</script>

<template>
  <PageHeader
    index="01"
    title="Our School"
    lede="A private, co-educational secondary school of 1,050 students in Lekki, Lagos, founded in 1998 and still built around the same idea: know every student, and prepare them properly for what comes after WAEC."
    :image="images.campus"
    :meta="headerMeta"
  />
  <ChapterNav :chapters="chapters" />

  <section id="values" class="scroll-mt-32 bg-paper">
    <div class="mx-auto max-w-8xl px-5 py-16 sm:px-8 lg:py-24">
      <SectionHeading
        eyebrow="Vision & values"
        title="Four commitments, and we are happy to be held to them."
        lede="These are not posters in a corridor. Each one shows up in the timetable, the budget, or the way a decision gets made."
      />
      <div class="mt-14 grid gap-px border-t border-forest-900/15 sm:grid-cols-2">
        <Reveal
          v-for="(value, i) in values"
          :key="value.title"
          :delay="i * 0.08"
          class-name="border-b border-forest-900/15 p-7 sm:odd:border-r"
        >
          <p class="eyebrow text-brass-600">{{ String(i + 1).padStart(2, '0') }}</p>
          <h3 class="mt-4 font-display text-2xl leading-snug tracking-tight text-forest-900">
            {{ value.title }}
          </h3>
          <p class="mt-3 text-base leading-relaxed text-forest-900/65">{{ value.body }}</p>
        </Reveal>
      </div>
    </div>
  </section>

  <section id="leadership" class="scroll-mt-32 bg-cream">
    <div class="mx-auto max-w-8xl px-5 py-16 sm:px-8 lg:py-24">
      <SectionHeading
        eyebrow="Leadership"
        title="The people accountable for the school."
        lede="Every member of the senior team teaches. If you email one of them, you will get a reply from them."
      />
      <div class="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        <Reveal v-for="(person, i) in leadership" :key="person.name" :delay="i * 0.08" class-name="group">
          <div class="overflow-hidden">
            <img
              :src="person.image"
              :alt="`${person.name}, ${person.role}`"
              class="aspect-[4/5] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
            />
          </div>
          <h3 class="mt-5 font-display text-xl text-forest-900">{{ person.name }}</h3>
          <p class="eyebrow mt-1.5 text-brass-600">{{ person.role }}</p>
          <p class="mt-3 text-sm leading-relaxed text-forest-900/65">{{ person.bio }}</p>
          <a
            v-if="person.email"
            :href="`mailto:${person.email}`"
            class="mt-3 inline-block break-all text-sm text-forest-800 underline decoration-brass-400 underline-offset-4"
          >
            {{ person.email }}
          </a>
        </Reveal>
      </div>
    </div>
  </section>

  <section id="history" class="scroll-mt-32 bg-forest-950 text-cream">
    <div class="mx-auto max-w-8xl px-5 py-16 sm:px-8 lg:py-24">
      <SectionHeading
        tone="light"
        eyebrow="Our history"
        title="Over a quarter of a century on Freedom Way."
        lede="The buildings have changed a great deal. The intake has changed more, and for the better."
      />
      <ol class="mt-16 grid gap-px border-t border-white/15 lg:grid-cols-3">
        <Reveal
          v-for="(entry, i) in timeline"
          :key="entry.year"
          :delay="(i % 3) * 0.08"
          class-name="border-b border-white/15 p-7 lg:border-r lg:[&:nth-child(3n)]:border-r-0"
        >
          <p class="font-display text-4xl leading-none text-brass-300">{{ entry.year }}</p>
          <h3 class="mt-4 font-display text-xl text-cream">{{ entry.title }}</h3>
          <p class="mt-2.5 text-sm leading-relaxed text-cream/60">{{ entry.body }}</p>
        </Reveal>
      </ol>
    </div>
  </section>

  <section id="results" class="scroll-mt-32 bg-paper">
    <div class="mx-auto max-w-8xl px-5 py-16 sm:px-8 lg:py-24">
      <SectionHeading
        eyebrow="Results & recognition"
        title="A strong WAEC record — and the numbers we would rather you judged us on."
        lede="Exam results matter, but so does what happens next. Both sets of figures are below, unpicked and in full."
      />
      <div class="mt-14 grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
        <div>
          <dl class="grid gap-y-8 sm:grid-cols-2">
            <Reveal
              v-for="(item, i) in results"
              :key="item.label"
              :delay="i * 0.06"
              class-name="border-t-2 border-forest-900 pt-4 pr-6"
            >
              <dd class="font-display text-4xl leading-none text-forest-900">{{ item.value }}</dd>
              <dt class="mt-3 text-sm font-semibold text-forest-900">{{ item.label }}</dt>
              <p class="mt-1 text-sm text-forest-900/55">{{ item.note }}</p>
            </Reveal>
          </dl>
          <Reveal class-name="mt-12 border-l-2 border-brass-400 bg-cream p-7">
            <p class="eyebrow text-brass-700">Lagos State Ministry of Education, 2024</p>
            <blockquote class="mt-4 font-display text-xl leading-snug text-forest-900">
              &ldquo;A well-organised school with a clear culture of academic discipline. Students are given room to
              ask questions, and teachers are confident enough to let them.&rdquo;
            </blockquote>
          </Reveal>
        </div>

        <Reveal :delay="0.1">
          <p class="eyebrow text-brass-600">Where our leavers go</p>
          <h3 class="mt-4 font-display text-2xl text-forest-900">Class of 2026 destinations</h3>
          <ul class="mt-8 space-y-6">
            <li v-for="dest in destinations" :key="dest.group">
              <div class="flex items-baseline justify-between gap-4">
                <p class="font-medium text-forest-900">{{ dest.group }}</p>
                <p class="font-display text-xl text-brass-600">{{ dest.share }}%</p>
              </div>
              <div class="mt-2 h-1.5 w-full bg-forest-900/10">
                <div class="h-full bg-forest-800" :style="{ width: `${dest.share}%` }" />
              </div>
              <p class="mt-2 text-sm text-forest-900/55">{{ dest.detail }}</p>
            </li>
          </ul>
        </Reveal>
      </div>
    </div>
  </section>

  <section id="governance" class="scroll-mt-32 bg-cream">
    <div class="mx-auto max-w-8xl px-5 py-16 sm:px-8 lg:py-24">
      <SectionHeading
        eyebrow="Governance"
        title="A Board of Trustees, meeting four times a year."
        lede="The board sets policy and holds the school accountable for both results and welfare. The PTA executive attends the open portion of every meeting."
      />
      <div class="mt-14 grid gap-px border-t border-forest-900/15 sm:grid-cols-2 lg:grid-cols-4">
        <Reveal
          v-for="(person, i) in governors"
          :key="person.name"
          :delay="i * 0.06"
          class-name="border-b border-forest-900/15 p-6 sm:odd:border-r lg:border-r lg:last:border-r-0"
        >
          <h3 class="font-display text-lg text-forest-900">{{ person.name }}</h3>
          <p class="eyebrow mt-1.5 text-brass-600">{{ person.role }}</p>
          <p class="mt-3 text-sm leading-relaxed text-forest-900/60">{{ person.bio }}</p>
        </Reveal>
      </div>
    </div>
  </section>

  <CtaBand
    eyebrow="See it on an ordinary day"
    title="Tours run every Wednesday at 10.00am, led by SSS2 students."
    body="Half an hour around the school while lessons are happening, with students who will tell you the truth about which subjects are hardest."
  />
</template>
