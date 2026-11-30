<script setup lang="ts">
import { reactive, ref } from 'vue'
import {
  MapPin,
  Mail,
  Clock,
  Bus,
  Car,
  Landmark,
  MessageCircle,
  Check,
  Loader2,
  AlertCircle
} from 'lucide-vue-next'
import PageHeader from '@/components/PageHeader.vue'
import ChapterNav from '@/components/ChapterNav.vue'
import SectionHeading from '@/components/SectionHeading.vue'
import Reveal from '@/components/Reveal.vue'
import { school, whatsappNumber, whatsappUrl } from '@/data/school'
import { directory } from '@/data/people'
import { images } from '@/data/images'

const chapters = [
  { id: 'form', label: 'Message the office' },
  { id: 'directory', label: 'Who to ask' },
  { id: 'visit', label: 'Finding us' }
]

const reasons = [
  'Admissions or a tour',
  'Something about my child',
  'Attendance or absence',
  'Trips, payments or catering',
  'A complaint or compliment',
  'Something else'
]

const headerMeta = [
  { label: 'Location', value: 'Lekki, Lagos' },
  { label: 'Office hours', value: '8.00 – 4.00' },
  { label: 'Reply time', value: '1 working day' }
]

type Status = 'idle' | 'submitting' | 'sent'
type Errors = { name?: string; email?: string; message?: string }

const form = reactive({ name: '', email: '', phone: '', reason: reasons[0], message: '' })
const errors = reactive<Errors>({})
const status = ref<Status>('idle')

function clearError(field: keyof Errors) {
  errors[field] = undefined
}

function handleSubmit() {
  const next: Errors = {}
  if (!form.name.trim()) next.name = 'Please tell us your name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = 'Please enter a valid email address.'
  if (form.message.trim().length < 12) next.message = 'A little more detail helps us route your message.'

  errors.name = next.name
  errors.email = next.email
  errors.message = next.message

  if (Object.values(next).some(Boolean)) return

  status.value = 'submitting'
  window.setTimeout(() => {
    status.value = 'sent'
  }, 900)
}

function resetForm() {
  form.name = ''
  form.email = ''
  form.phone = ''
  form.reason = reasons[0]
  form.message = ''
  status.value = 'idle'
}

function fieldClass(invalid?: string) {
  return [
    'w-full border bg-paper px-4 py-3 text-base text-forest-900 placeholder:text-forest-900/35',
    invalid ? 'border-clay-500' : 'border-forest-900/20 focus:border-forest-800'
  ].join(' ')
}

const visitPoints = [
  {
    icon: Car,
    title: 'By car',
    body: 'Turn off the Lekki-Epe Expressway at the Freedom Way roundabout and follow signs to the school gate. Visitor parking is available just inside the main gate, supervised by the security post.'
  },
  {
    icon: Bus,
    title: 'By bus / school transport',
    body: 'The school bus covers Lekki, Ajah, VGC and Sangotedo on a termly subscription. For public transport, BRT and danfo buses along the Expressway stop at the Freedom Way junction, a five-minute walk from the gate.'
  },
  {
    icon: Landmark,
    title: 'Landmark',
    body: 'We are directly opposite the Freedom Way filling station, two buildings after the Chevron roundabout if you are coming from the Lekki toll gate.'
  }
]
</script>

<template>
  <PageHeader
    index="06"
    title="Contact"
    lede="The office is answered by a person, not a menu tree, between eight and half past four. Below is the quickest route to the right colleague."
    :image="images.student"
    :meta="headerMeta"
  />
  <ChapterNav :chapters="chapters" />

  <section id="form" class="scroll-mt-32 bg-paper">
    <div class="mx-auto grid max-w-8xl gap-12 px-5 py-16 sm:px-8 lg:grid-cols-[1.1fr_1fr] lg:gap-16 lg:py-24">
      <div>
        <SectionHeading
          eyebrow="Message the office"
          title="Send us a message and we will reply within one working day."
          lede="For urgent matters during office hours, email the school office so your message can be routed promptly. Email is checked hourly during the school day."
        />

        <Transition name="fade" mode="out-in">
          <div v-if="status === 'sent'" class="sent-panel mt-12 border border-forest-800/20 bg-cream p-8" role="status">
            <span class="inline-flex h-11 w-11 items-center justify-center rounded-full bg-forest-800 text-cream">
              <Check class="h-5 w-5" />
            </span>
            <h3 class="mt-5 font-display text-2xl text-forest-900">Thank you, {{ form.name.split(' ')[0] }}.</h3>
            <p class="mt-3 max-w-md text-base leading-relaxed text-forest-900/70">
              Your message about “{{ form.reason.toLowerCase() }}” has reached the school office. We will reply to
              <strong class="break-all">{{ form.email }}</strong> within one working day.
            </p>
            <button
              type="button"
              class="mt-7 border border-forest-900/25 px-5 py-3 text-[11px] font-semibold uppercase tracking-widest2 text-forest-900 transition-colors hover:bg-forest-900 hover:text-cream"
              @click="resetForm"
            >
              Send another message
            </button>
          </div>

          <form v-else novalidate class="mt-12 space-y-6" @submit.prevent="handleSubmit">
            <div class="grid gap-6 sm:grid-cols-2">
              <div>
                <label for="name" class="eyebrow block text-forest-900/60"> Your name </label>
                <input
                  id="name"
                  v-model="form.name"
                  :aria-invalid="Boolean(errors.name)"
                  :aria-describedby="errors.name ? 'name-error' : undefined"
                  :class="['mt-2.5', fieldClass(errors.name)]"
                  placeholder="Your name"
                  @input="clearError('name')"
                />
                <p v-if="errors.name" id="name-error" class="mt-2 flex items-center gap-2 text-sm text-clay-600">
                  <AlertCircle class="h-4 w-4" />
                  {{ errors.name }}
                </p>
              </div>
              <div>
                <label for="email" class="eyebrow block text-forest-900/60"> Email </label>
                <input
                  id="email"
                  v-model="form.email"
                  type="email"
                  :aria-invalid="Boolean(errors.email)"
                  :aria-describedby="errors.email ? 'email-error' : undefined"
                  :class="['mt-2.5', fieldClass(errors.email)]"
                  placeholder="you@example.com"
                  @input="clearError('email')"
                />
                <p v-if="errors.email" id="email-error" class="mt-2 flex items-center gap-2 text-sm text-clay-600">
                  <AlertCircle class="h-4 w-4" />
                  {{ errors.email }}
                </p>
              </div>
            </div>

            <div class="grid gap-6 sm:grid-cols-2">
              <div>
                <label for="phone" class="eyebrow block text-forest-900/60">
                  Phone <span class="normal-case tracking-normal text-forest-900/40">(optional)</span>
                </label>
                <input
                  id="phone"
                  v-model="form.phone"
                  :class="['mt-2.5', fieldClass()]"
                  placeholder="+234 80X XXX XXXX"
                />
              </div>
              <div>
                <label for="reason" class="eyebrow block text-forest-900/60"> What is it about? </label>
                <select id="reason" v-model="form.reason" :class="['mt-2.5', fieldClass()]">
                  <option v-for="reason in reasons" :key="reason" :value="reason">
                    {{ reason }}
                  </option>
                </select>
              </div>
            </div>

            <div>
              <label for="message" class="eyebrow block text-forest-900/60"> Your message </label>
              <textarea
                id="message"
                v-model="form.message"
                rows="6"
                :aria-invalid="Boolean(errors.message)"
                :aria-describedby="errors.message ? 'message-error' : undefined"
                :class="['mt-2.5', fieldClass(errors.message)]"
                placeholder="Tell us what you need. If it concerns a student, please include their name and year group."
                @input="clearError('message')"
              />
              <p v-if="errors.message" id="message-error" class="mt-2 flex items-center gap-2 text-sm text-clay-600">
                <AlertCircle class="h-4 w-4" />
                {{ errors.message }}
              </p>
            </div>

            <div class="flex flex-wrap items-center gap-5">
              <button
                type="submit"
                :disabled="status === 'submitting'"
                class="inline-flex items-center gap-2.5 bg-forest-900 px-7 py-4 text-[11px] font-semibold uppercase tracking-widest2 text-cream transition-colors hover:bg-forest-950 disabled:opacity-70"
              >
                <template v-if="status === 'submitting'">
                  <Loader2 class="h-4 w-4 animate-spin" />
                  Sending
                </template>
                <template v-else> Send message </template>
              </button>
              <p class="max-w-xs text-sm text-forest-900/50">
                We use your details only to answer this enquiry.
              </p>
            </div>
          </form>
        </Transition>
      </div>

      <Reveal :delay="0.1" class-name="lg:sticky lg:top-32 lg:self-start">
        <div class="bg-forest-950 p-8 text-cream">
          <p class="eyebrow text-brass-300">School office</p>
          <dl class="mt-6 space-y-5 text-sm">
            <div class="flex items-start gap-3.5">
              <MapPin class="mt-0.5 h-4 w-4 shrink-0 text-brass-300" />
              <span class="text-cream/75">
                {{ school.address.line1 }}
                <br />
                {{ school.address.line2 }}
                <br />
                {{ school.address.postcode }}
              </span>
            </div>
            <a :href="`mailto:${school.email}`" class="flex items-center gap-3.5 break-all text-cream/75 hover:text-brass-200">
              <Mail class="h-4 w-4 shrink-0 text-brass-300" />
              {{ school.email }}
            </a>
            <a
              :href="whatsappUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="flex items-center gap-3.5 text-cream/75 hover:text-brass-200"
            >
              <MessageCircle class="h-4 w-4 shrink-0 text-brass-300" />
              WhatsApp {{ whatsappNumber }}
            </a>
            <div class="flex items-start gap-3.5">
              <Clock class="mt-0.5 h-4 w-4 shrink-0 text-brass-300" />
              <span class="text-cream/75">{{ school.hours }}</span>
            </div>
          </dl>
          <p class="mt-8 border-t border-white/10 pt-6 text-sm leading-relaxed text-cream/55">
            For urgent out-of-hours boarding welfare concerns, contact the school office to confirm the duty matron's current number.
          </p>
        </div>
        <img :src="images.openDay" alt="Families visiting the school on an open day" class="mt-6 aspect-[16/9] w-full object-cover" />
      </Reveal>
    </div>
  </section>

  <section id="directory" class="scroll-mt-32 bg-cream">
    <div class="mx-auto max-w-8xl px-5 py-16 sm:px-8 lg:py-24">
      <SectionHeading
        eyebrow="Who to ask"
        title="Skip the switchboard — go straight to the person who can help."
        lede="Every one of these inboxes is monitored by a named member of staff, not a shared queue."
      />
      <div class="mt-14 overflow-x-auto">
        <table class="w-full min-w-[42rem] border-collapse text-left">
          <thead>
            <tr class="border-b-2 border-forest-900">
              <th scope="col" class="eyebrow pb-4 pr-6 text-forest-900/60">If you need</th>
              <th scope="col" class="eyebrow pb-4 pr-6 text-forest-900/60">Contact</th>
              <th scope="col" class="eyebrow pb-4 pr-6 text-forest-900/60">How</th>
              <th scope="col" class="eyebrow pb-4 text-forest-900/60">Response</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="row in directory" :key="row.need" class="border-b border-forest-900/10 align-top">
              <th scope="row" class="py-5 pr-6 font-display text-lg font-normal text-forest-900">
                {{ row.need }}
              </th>
              <td class="py-5 pr-6 text-sm font-medium text-forest-900">{{ row.contact }}</td>
              <td class="py-5 pr-6 text-sm text-forest-900/60">{{ row.detail }}</td>
              <td class="py-5 text-sm text-brass-700">{{ row.response }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </section>

  <section id="visit" class="scroll-mt-32 bg-paper">
    <div class="mx-auto max-w-8xl px-5 py-16 sm:px-8 lg:py-24">
      <SectionHeading
        eyebrow="Finding us"
        title="Freedom Way, three minutes from the Lekki-Epe Expressway."
        lede="Visitors report to reception at the main gate on Freedom Way, where there is a signing-in desk and short-stay parking."
      />
      <div class="mt-14 grid gap-px border-t border-forest-900/15 lg:grid-cols-3">
        <Reveal
          v-for="(item, i) in visitPoints"
          :key="item.title"
          :delay="i * 0.08"
          class-name="border-b border-forest-900/15 p-7 lg:border-r lg:last:border-r-0"
        >
          <component :is="item.icon" class="h-6 w-6 text-brass-600" />
          <h3 class="mt-5 font-display text-xl text-forest-900">{{ item.title }}</h3>
          <p class="mt-3 text-sm leading-relaxed text-forest-900/65">{{ item.body }}</p>
        </Reveal>
      </div>
    </div>
  </section>
</template>

<style scoped>
.sent-panel {
  animation: fade-in-up 0.4s ease both;
  --fiu-y: 12px;
}
</style>
