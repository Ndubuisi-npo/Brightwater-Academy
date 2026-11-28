<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(
  defineProps<{
    className?: string
    tone?: 'light' | 'dark'
  }>(),
  {
    className: 'h-9 w-9',
    tone: 'dark'
  }
)

const stroke = computed(() => (props.tone === 'light' ? '#F4EEE1' : '#123526'))
const accent = computed(() => (props.tone === 'light' ? '#DFB65F' : '#B4832A'))
const stemStroke = computed(() => (props.tone === 'light' ? '#071510' : '#FCFAF4'))
</script>

<template>
  <svg viewBox="0 0 40 44" :class="className" role="img" aria-label="Fountain Heights College crest">
    <path
      d="M2 2h36v24c0 8.5-7.4 13.2-18 16C9.4 39.2 2 34.5 2 26V2Z"
      fill="none"
      :stroke="stroke"
      stroke-width="2"
    />
    <path d="M2 12h36" :stroke="stroke" stroke-width="1" opacity="0.45" />
    <path
      d="M20 16c-4.6 0-7.6 3-7.6 7 0 3.6 3 6.4 7.6 8.6 4.6-2.2 7.6-5 7.6-8.6 0-4-3-7-7.6-7Z"
      :fill="accent"
    />
    <path d="M20 16v15.6" :stroke="stemStroke" stroke-width="1.4" />
    <text
      x="20"
      y="10"
      text-anchor="middle"
      font-size="7.5"
      letter-spacing="1.4"
      :fill="stroke"
      font-family="Fraunces, Georgia, serif"
    >
      AG
    </text>
  </svg>
</template>
