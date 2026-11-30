import type { NavItem } from '../types/school'
import { images } from './images'

export const navigation: NavItem[] = [
  {
    index: '01',
    label: 'Our School',
    to: '/our-school',
    blurb: 'Who we are, what we believe, and the people who run the place.',
    image: images.campus,
    children: [
      { label: 'Vision & values', to: '/our-school#values', blurb: 'The four commitments behind every decision' },
      { label: 'Leadership team', to: '/our-school#leadership', blurb: 'Meet the people accountable for the school' },
      { label: 'Our history', to: '/our-school#history', blurb: 'From 96 pupils on Freedom Way to 1,050 today' },
      { label: 'Results & recognition', to: '/our-school#results', blurb: 'Our WAEC and NECO record, in full' }
    ]
  },
  {
    index: '02',
    label: 'Academics',
    to: '/academics',
    blurb: 'The curriculum from JSS1 through to SSS3, department by department.',
    image: images.scienceLab,
    children: [
      { label: 'Junior Secondary', to: '/academics#jss', blurb: 'JSS1 to JSS3 — a broad foundation' },
      { label: 'Senior Secondary', to: '/academics#sss', blurb: 'SSS1 to SSS3 — Science, Arts or Commercial' },
      { label: 'WAEC, NECO & JAMB', to: '/academics#exams', blurb: 'How we prepare students for external exams' },
      { label: 'Departments', to: '/academics#departments', blurb: 'Nine departments and what they teach' }
    ]
  },
  {
    index: '03',
    label: 'Admissions',
    to: '/admissions',
    blurb: 'How to gain admission into JSS1, mid-session, or into SSS1.',
    image: images.openDay,
    children: [
      { label: 'How to apply', to: '/admissions#process', blurb: 'Entrance exam, interview and offer, step by step' },
      { label: 'Open days', to: '/admissions#events', blurb: 'Tours, open days and taster classes' },
      { label: 'Fees & requirements', to: '/admissions#criteria', blurb: 'Tuition, boarding and what we ask for' },
      { label: 'Questions', to: '/admissions#faq', blurb: 'Uniform, transport, bursaries and more' }
    ]
  },
  {
    index: '04',
    label: 'Student Life',
    to: '/student-life',
    blurb: 'Houses, clubs, sport, culture and the shape of an ordinary day.',
    image: images.drama,
    children: [
      { label: 'The four houses', to: '/student-life#houses', blurb: 'Niger, Benue, Kaduna, Cross River' },
      { label: 'Clubs & societies', to: '/student-life#clubs', blurb: 'JETS, Press, Debate, Red Cross and more' },
      { label: 'Sport', to: '/student-life#sport', blurb: 'Everyone plays, whatever the standard' },
      { label: 'A day at Brightwater Academy', to: '/student-life#day', blurb: 'Assembly to closing, 7.30am to 3.30pm' }
    ]
  },
  {
    index: '05',
    label: 'News & Events',
    to: '/news',
    blurb: 'What happened this term, and what is coming up next.',
    image: images.library,
    children: [
      { label: 'Latest stories', to: '/news#stories', blurb: 'Written by staff and the Press Club' },
      { label: 'Calendar', to: '/news#calendar', blurb: 'Fixtures, cultural day, exams and deadlines' },
      { label: 'Term dates', to: '/news#terms', blurb: 'First, Second and Third Term' }
    ]
  },
  {
    index: '06',
    label: 'Contact',
    to: '/contact',
    blurb: 'Reach the right person first time, or send us a message.',
    image: images.student,
    children: [
      { label: 'Message the office', to: '/contact#form', blurb: 'We reply within one working day' },
      { label: 'Who to ask', to: '/contact#directory', blurb: 'A directory of the right first contact' },
      { label: 'Finding us', to: '/contact#visit', blurb: 'Directions, parking and the school bus' }
    ]
  }
]

export const utilityLinks = [
  { label: 'Parent Portal', to: '/contact#directory' },
  { label: 'Term Dates', to: '/news#terms' },
  { label: 'Vacancies', to: '/contact#directory' }
]
