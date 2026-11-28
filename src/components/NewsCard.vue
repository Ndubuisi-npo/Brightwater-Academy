<script setup lang="ts">
import { ArrowRight } from 'lucide-vue-next'
import type { NewsItem } from '@/types/school'
import { formatDate } from '@/utils/format'

withDefaults(
  defineProps<{
    item: NewsItem
    featured?: boolean
  }>(),
  {
    featured: false
  }
)
</script>

<template>
  <article
    :class="[
      'group flex flex-col overflow-hidden border border-forest-900/10 bg-white transition-shadow hover:shadow-[0_18px_40px_-28px_rgba(12,36,25,0.45)]',
      featured ? 'lg:flex-row' : ''
    ]"
  >
    <div :class="['relative overflow-hidden', featured ? 'lg:w-[55%]' : '']">
      <img
        :src="item.image"
        alt=""
        :class="[
          'w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]',
          featured ? 'h-64 lg:h-full' : 'h-52'
        ]"
      />
      <span class="absolute left-4 top-4 bg-paper px-3 py-1 text-[10px] font-semibold uppercase tracking-widest2 text-forest-800">
        {{ item.category }}
      </span>
    </div>
    <div :class="['flex flex-1 flex-col p-6', featured ? 'lg:p-10' : '']">
      <p class="flex items-center gap-3 text-[11px] uppercase tracking-widest2 text-forest-900/45">
        <time :datetime="item.date">{{ formatDate(item.date) }}</time>
        <span class="h-px w-4 bg-forest-900/20" />
        {{ item.readingTime }}
      </p>
      <h3 :class="['mt-4 font-display leading-snug tracking-tight text-forest-900', featured ? 'text-2xl sm:text-3xl' : 'text-xl']">
        {{ item.title }}
      </h3>
      <p class="mt-3 flex-1 text-sm leading-relaxed text-forest-900/65">{{ item.excerpt }}</p>
      <span class="mt-6 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-widest2 text-brass-600">
        Read the story
        <ArrowRight class="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
      </span>
    </div>
  </article>
</template>
