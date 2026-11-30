<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { MapPin, Mail, Clock, MessageCircle } from 'lucide-vue-next'
import { navigation } from '@/data/navigation'
import { school, whatsappNumber, whatsappUrl } from '@/data/school'
import Crest from './Crest.vue'

const footerNav = navigation.slice(0, 6)
const year = new Date().getFullYear()
</script>

<template>
  <footer class="bg-forest-950 text-cream">
    <div class="mx-auto max-w-8xl px-5 py-16 sm:px-8 lg:py-20">
      <div class="grid gap-12 lg:grid-cols-[1.2fr_2fr]">
        <div>
          <div class="flex items-center gap-3">
            <Crest tone="light" class-name="h-11 w-11" />
            <div>
              <p class="font-display text-xl tracking-tight">{{ school.fullName }}</p>
              <p class="text-xs uppercase tracking-widest2 text-brass-300">{{ school.motto }}</p>
            </div>
          </div>
          <p class="mt-6 max-w-sm text-sm leading-relaxed text-cream/60">{{ school.strapline }}</p>
          <dl class="mt-8 grid gap-3 text-sm text-cream/70">
            <div class="flex items-start gap-3">
              <MapPin class="mt-0.5 h-4 w-4 shrink-0 text-brass-300" />
              <span> {{ school.address.line1 }}, {{ school.address.line2 }}, {{ school.address.postcode }} </span>
            </div>
            <a :href="`mailto:${school.email}`" class="flex items-center gap-3 hover:text-brass-200">
              <Mail class="h-4 w-4 shrink-0 text-brass-300" />
              {{ school.email }}
            </a>
            <a
              :href="whatsappUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="flex items-center gap-3 hover:text-brass-200"
            >
              <MessageCircle class="h-4 w-4 shrink-0 text-brass-300" />
              WhatsApp {{ whatsappNumber }}
            </a>
            <div class="flex items-start gap-3">
              <Clock class="mt-0.5 h-4 w-4 shrink-0 text-brass-300" />
              <span>{{ school.hours }}</span>
            </div>
          </dl>
        </div>

        <div class="grid gap-8 sm:grid-cols-3">
          <div v-for="item in footerNav" :key="item.to">
            <RouterLink :to="item.to" class="eyebrow text-brass-300 hover:text-brass-200">
              {{ item.index }} {{ item.label }}
            </RouterLink>
            <ul class="mt-4 space-y-2.5">
              <li v-for="child in item.children" :key="child.label">
                <RouterLink :to="child.to" class="text-sm text-cream/60 transition-colors hover:text-cream">
                  {{ child.label }}
                </RouterLink>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>

    <div class="border-t border-white/10">
      <div class="mx-auto flex max-w-8xl flex-col gap-3 px-5 py-6 text-xs text-cream/45 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p>© {{ year }} {{ school.fullName }}. A company limited by guarantee, registered in Wales.</p>
        <p class="flex flex-wrap gap-x-5 gap-y-1">
          <span>Safeguarding policy</span>
          <span>Accessibility</span>
          <span>Privacy</span>
          <span>{{ school.accreditation }}</span>
        </p>
      </div>
    </div>
  </footer>
</template>
