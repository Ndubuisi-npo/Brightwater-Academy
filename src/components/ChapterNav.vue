<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'

type Chapter = { id: string; label: string }

const props = defineProps<{
  chapters: Chapter[]
}>()

const active = ref(props.chapters[0]?.id ?? '')
let observer: IntersectionObserver | null = null

onMounted(() => {
  observer = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0]
      if (visible) active.value = visible.target.id
    },
    { rootMargin: '-140px 0px -60% 0px', threshold: [0, 0.2] }
  )
  props.chapters.forEach((chapter) => {
    const el = document.getElementById(chapter.id)
    if (el) observer?.observe(el)
  })
})

onBeforeUnmount(() => {
  observer?.disconnect()
})
</script>

<template>
  <div class="sticky top-16 z-40 border-b border-forest-900/10 bg-cream/95 backdrop-blur">
    <nav aria-label="On this page" class="mx-auto flex max-w-8xl gap-1 overflow-x-auto px-5 py-2 sm:px-8">
      <a
        v-for="(chapter, i) in chapters"
        :key="chapter.id"
        :href="`#${chapter.id}`"
        :aria-current="active === chapter.id ? 'true' : undefined"
        :class="[
          'group flex shrink-0 items-baseline gap-2 rounded-full px-4 py-2 text-sm transition-colors',
          active === chapter.id ? 'bg-forest-900 text-cream' : 'text-forest-900/70 hover:bg-forest-900/[0.06]'
        ]"
      >
        <span :class="['text-[10px] font-semibold', active === chapter.id ? 'text-brass-300' : 'text-forest-900/35']">
          {{ String(i + 1).padStart(2, '0') }}
        </span>
        <span class="whitespace-nowrap font-medium">{{ chapter.label }}</span>
      </a>
    </nav>
  </div>
</template>
