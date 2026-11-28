<script setup lang="ts">
import { ref } from 'vue'
import { Plus, Minus } from 'lucide-vue-next'
import type { Faq } from '@/types/school'
import { useAccordionTransition } from '@/composables/useAccordionTransition'

defineProps<{
  items: Faq[]
}>()

const open = ref<number | null>(0)
const { onEnter, onAfterEnter, onLeave } = useAccordionTransition()

function toggle(i: number) {
  open.value = open.value === i ? null : i
}
</script>

<template>
  <div class="divide-y divide-forest-900/10 border-y border-forest-900/10">
    <div v-for="(item, i) in items" :key="item.question">
      <h3>
        <button
          type="button"
          :aria-expanded="open === i"
          class="flex w-full items-start justify-between gap-6 py-5 text-left"
          @click="toggle(i)"
        >
          <span class="font-display text-lg leading-snug text-forest-900 sm:text-xl">
            {{ item.question }}
          </span>
          <span class="mt-1 shrink-0 rounded-full border border-forest-900/20 p-1.5 text-forest-800">
            <Minus v-if="open === i" class="h-3.5 w-3.5" />
            <Plus v-else class="h-3.5 w-3.5" />
          </span>
        </button>
      </h3>
      <Transition name="accordion" @enter="onEnter" @after-enter="onAfterEnter" @leave="onLeave">
        <div v-if="open === i" class="overflow-hidden">
          <p class="max-w-2xl pb-6 pr-10 text-sm leading-relaxed text-forest-900/70">
            {{ item.answer }}
          </p>
        </div>
      </Transition>
    </div>
  </div>
</template>
