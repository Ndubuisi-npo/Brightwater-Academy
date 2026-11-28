export type NavChild = {
  label: string
  to: string
  blurb: string
}

export type NavItem = {
  index: string
  label: string
  to: string
  blurb: string
  image: string
  children: NavChild[]
}

export type Stat = {
  value: string
  label: string
  detail?: string
}

export type Person = {
  name: string
  role: string
  image?: string
  bio: string
  email?: string
}

export type Department = {
  name: string
  lead: string
  summary: string
  subjects: string[]
}

export type NewsItem = {
  slug: string
  title: string
  date: string
  category: 'Academic' | 'Sport' | 'Arts' | 'Community'
  excerpt: string
  image: string
  readingTime: string
}

export type EventItem = {
  title: string
  date: string
  time: string
  location: string
  audience: string
  type: 'Open Evening' | 'Performance' | 'Fixture' | 'Meeting' | 'Deadline'
}

export type Club = {
  name: string
  category: 'Sport' | 'Arts' | 'Academic' | 'Service' | 'Outdoors'
  when: string
  description: string
}

export type House = {
  name: string
  colour: string
  motto: string
  points: number
  founded: string
}

export type Faq = {
  question: string
  answer: string
}
