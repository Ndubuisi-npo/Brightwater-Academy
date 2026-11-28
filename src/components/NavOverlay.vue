<script setup lang="ts">
import { watch } from 'vue'
import { RouterLink } from 'vue-router'
import { ArrowUpRight, X, Phone, Mail } from 'lucide-vue-next'
import { navigation } from '@/data/navigation'
import { school } from '@/data/school'
import Crest from './Crest.vue'
import { ref, computed } from 'vue'

const props = defineProps<{
  open: boolean
}>()

const emit = defineEmits<{
  close: []
}>()

const active = ref(0)
const current = computed(() => navigation[active.value])

function onKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape') emit('close')
}

watch(
  () => props.open,
  (isOpen) => {
    active.value = 0
    if (isOpen) {
      document.addEventListener('keydown', onKeydown)
      document.body.style.overflow = 'hidden'
    } else {
      document.removeEventListener('keydown', onKeydown)
      document.body.style.overflow = ''
    }
  }
)
</script>

<template>
  <Transition name="fade">
    <div
      v-if="open"
      class="fixed inset-0 z-[70] bg-forest-950 text-cream"
      role="dialog"
      aria-modal="true"
      aria-label="Site navigation"
    >
      <div class="flex h-full flex-col">
        <div class="flex items-center justify-between border-b border-white/10 px-5 py-4 sm:px-8">
          <RouterLink to="/" class="flex items-center gap-3" @click="emit('close')">
            <Crest tone="light" class-name="h-8 w-8" />
            <span class="font-display text-lg tracking-tight">{{ school.name }}</span>
          </RouterLink>
          <button
            type="button"
            class="group flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-[11px] font-semibold uppercase tracking-widest2 transition-colors hover:bg-cream hover:text-forest-950"
            @click="emit('close')"
          >
            Close
            <X class="h-3.5 w-3.5" />
          </button>
        </div>

        <div class="flex-1 overflow-y-auto">
          <div class="grid gap-0 lg:grid-cols-[1.15fr_1fr]">
            <nav aria-label="Main sections" class="divide-y divide-white/10 border-b border-white/10 lg:border-b-0 lg:border-r">
              <div
                v-for="(item, i) in navigation"
                :key="item.to"
                class="group relative px-5 transition-colors sm:px-8"
                :class="active === i ? 'bg-white/[0.04]' : ''"
                @mouseenter="active = i"
                @focusin="active = i"
              >
                <RouterLink :to="item.to" class="flex items-baseline gap-4 py-5 sm:gap-6 sm:py-6" @click="emit('close')">
                  <span class="eyebrow text-brass-300">{{ item.index }}</span>
                  <span class="font-display text-3xl leading-none tracking-tight sm:text-[2.6rem]">
                    {{ item.label }}
                  </span>
                  <ArrowUpRight
                    class="ml-auto h-5 w-5 shrink-0 translate-y-1 text-brass-300 opacity-0 transition-all group-hover:opacity-100"
                  />
                </RouterLink>
                <ul class="flex flex-wrap gap-x-5 gap-y-1 pb-5 pl-[2.6rem] sm:pl-[3.9rem]">
                  <li v-for="child in item.children" :key="child.label">
                    <RouterLink
                      :to="child.to"
                      class="text-sm text-cream/60 underline-offset-4 transition-colors hover:text-brass-200 hover:underline"
                      @click="emit('close')"
                    >
                      {{ child.label }}
                    </RouterLink>
                  </li>
                </ul>
              </div>
            </nav>

            <aside class="hidden flex-col justify-between p-8 lg:flex">
              <div class="relative aspect-[4/3] w-full overflow-hidden">
                <Transition name="imgfade" mode="out-in">
                  <img :key="current.image" :src="current.image" alt="" class="absolute inset-0 h-full w-full object-cover" />
                </Transition>
              </div>
              <div class="mt-8">
                <p class="eyebrow text-brass-300">{{ current.index }} — {{ current.label }}</p>
                <p class="mt-3 max-w-md font-display text-xl leading-snug text-cream/90">{{ current.blurb }}</p>
              </div>
              <div class="mt-10 grid gap-3 border-t border-white/10 pt-6 text-sm text-cream/70">
                <a :href="`tel:${school.phone.replace(/\s/g, '')}`" class="flex items-center gap-3 hover:text-brass-200">
                  <Phone class="h-4 w-4" /> {{ school.phone }}
                </a>
                <a :href="`mailto:${school.email}`" class="flex items-center gap-3 hover:text-brass-200">
                  <Mail class="h-4 w-4" /> {{ school.email }}
                </a>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </div>
  </Transition>
</template>
