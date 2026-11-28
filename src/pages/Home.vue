<script setup lang="ts">
import Hero from '@/components/home/Hero.vue'
import StatBand from '@/components/home/StatBand.vue'
import HeadWelcome from '@/components/home/HeadWelcome.vue'
import Pathways from '@/components/home/Pathways.vue'
import LifeMosaic from '@/components/home/LifeMosaic.vue'
import NewsPreview from '@/components/home/NewsPreview.vue'
import CtaBand from '@/components/CtaBand.vue'
</script>

<template>
  <Hero />
  <StatBand />
  <HeadWelcome />
  <Pathways />
  <LifeMosaic />
  <NewsPreview />
  <CtaBand
    title="JSS1 applications close on 30 April."
    body="Come to the Open Day on 8 October, or join a student-led tour on any Wednesday morning in term time. No appointment, no sales pitch — just an ordinary school day."
    :primary="{ label: 'How to apply', to: '/admissions#process' }"
    :secondary="{ label: 'Book a Wednesday tour', to: '/contact#form' }"
  />
</template>
