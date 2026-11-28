<script setup lang="ts">
import { computed } from 'vue'
import Reveal from './Reveal.vue'

const props = withDefaults(
  defineProps<{
    eyebrow: string
    title: string
    lede?: string
    tone?: 'dark' | 'light'
    align?: 'left' | 'center'
  }>(),
  {
    tone: 'dark',
    align: 'left'
  }
)

const isLight = computed(() => props.tone === 'light')
</script>

<template>
  <Reveal
    :class-name="[
      'flex flex-col gap-6',
      $slots.aside ? 'lg:flex-row lg:items-end lg:justify-between' : '',
      align === 'center' ? 'items-center text-center' : ''
    ].join(' ')"
  >
    <div class="max-w-2xl">
      <p :class="['eyebrow', isLight ? 'text-brass-300' : 'text-brass-600']">{{ eyebrow }}</p>
      <h2
        :class="[
          'mt-4 font-display text-3xl leading-[1.08] tracking-tight sm:text-[2.6rem]',
          isLight ? 'text-cream' : 'text-forest-900'
        ]"
      >
        {{ title }}
      </h2>
      <p
        v-if="lede"
        :class="['mt-5 text-base leading-relaxed sm:text-lg', isLight ? 'text-cream/70' : 'text-forest-900/70']"
      >
        {{ lede }}
      </p>
    </div>
    <div v-if="$slots.aside" class="shrink-0">
      <slot name="aside" />
    </div>
  </Reveal>
</template>
