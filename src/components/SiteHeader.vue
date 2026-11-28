<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { Menu, Phone } from 'lucide-vue-next'
import { navigation, utilityLinks } from '@/data/navigation'
import { school } from '@/data/school'
import Crest from './Crest.vue'
import NavOverlay from './NavOverlay.vue'

const scrolled = ref(false)
const open = ref(false)
const route = useRoute()

function onScroll() {
  scrolled.value = window.scrollY > 24
}

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
})

watch(
  () => route.path,
  () => {
    open.value = false
  }
)

const primaryNav = navigation.slice(0, 5)
</script>

<template>
  <div class="hidden bg-forest-950 text-cream/70 lg:block">
    <div class="mx-auto flex max-w-8xl items-center justify-between px-8 py-2 text-[11px] tracking-wide">
      <p class="uppercase tracking-widest2 text-brass-300">{{ school.accreditation }}</p>
      <div class="flex items-center gap-6">
        <RouterLink v-for="link in utilityLinks" :key="link.label" :to="link.to" class="transition-colors hover:text-cream">
          {{ link.label }}
        </RouterLink>
        <a :href="`tel:${school.phone.replace(/\s/g, '')}`" class="flex items-center gap-2 transition-colors hover:text-cream">
          <Phone class="h-3 w-3" />
          {{ school.phone }}
        </a>
      </div>
    </div>
  </div>

  <header
    :class="[
      'sticky top-0 z-50 border-b transition-colors duration-300',
      scrolled ? 'border-forest-900/10 bg-paper/95 backdrop-blur' : 'border-transparent bg-paper'
    ]"
  >
    <div class="mx-auto flex max-w-8xl items-center gap-6 px-5 py-3.5 sm:px-8">
      <RouterLink to="/" class="flex shrink-0 items-center gap-3">
        <Crest class-name="h-9 w-9" />
        <span class="leading-none">
          <span class="block font-display text-[1.15rem] tracking-tight text-forest-900">
            {{ school.name }}
          </span>
          <span class="mt-0.5 block text-[10px] uppercase tracking-widest2 text-forest-700/60">
            Secondary School · Est. {{ school.founded }}
          </span>
        </span>
      </RouterLink>

      <nav aria-label="Primary" class="ml-auto hidden items-center gap-7 xl:flex">
        <RouterLink
          v-for="item in primaryNav"
          :key="item.to"
          :to="item.to"
          custom
          v-slot="{ isActive, href, navigate }"
        >
          <a :href="href" class="group flex items-baseline gap-1.5" @click="navigate">
            <span :class="['text-[10px] font-semibold', isActive ? 'text-brass-500' : 'text-forest-700/40']">
              {{ item.index }}
            </span>
            <span class="relative text-sm font-medium text-forest-900">
              {{ item.label }}
              <span
                :class="[
                  'absolute -bottom-1 left-0 h-px bg-brass-500 transition-all duration-300',
                  isActive ? 'w-full' : 'w-0 group-hover:w-full'
                ]"
              />
            </span>
          </a>
        </RouterLink>
      </nav>

      <div class="ml-auto flex items-center gap-2 xl:ml-0 xl:gap-3">
        <RouterLink
          to="/admissions"
          class="hidden rounded-full bg-forest-800 px-5 py-2.5 text-[11px] font-semibold uppercase tracking-widest2 text-cream transition-colors hover:bg-forest-950 sm:block"
        >
          Visit us
        </RouterLink>
        <button
          type="button"
          :aria-expanded="open"
          class="flex items-center gap-2.5 rounded-full border border-forest-900/20 px-4 py-2.5 text-[11px] font-semibold uppercase tracking-widest2 text-forest-900 transition-colors hover:border-forest-900 hover:bg-forest-900 hover:text-cream"
          @click="open = true"
        >
          <Menu class="h-3.5 w-3.5" />
          Menu
        </button>
      </div>
    </div>
  </header>

  <NavOverlay :open="open" @close="open = false" />
</template>
