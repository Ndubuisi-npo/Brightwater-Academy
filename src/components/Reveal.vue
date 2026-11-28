<script setup lang="ts">
import { computed } from 'vue'
import { useInView } from '@/composables/useInView'

const props = withDefaults(
  defineProps<{
    delay?: number
    className?: string
    y?: number
    tag?: string
  }>(),
  {
    delay: 0,
    className: '',
    y: 20,
    tag: 'div'
  }
)

const { target, isVisible } = useInView({ once: true, margin: '0px 0px -60px 0px' })

const style = computed(() => ({
  '--fiu-y': `${props.y}px`,
  '--fiu-delay': `${props.delay}s`
}))
</script>

<template>
  <component :is="tag" ref="target" :class="['reveal', { 'is-visible': isVisible }, className]" :style="style">
    <slot />
  </component>
</template>
