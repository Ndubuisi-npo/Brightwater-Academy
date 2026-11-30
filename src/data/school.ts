import type { Stat, House } from '../types/school'

export const school = {
  name: 'Brightwater Academy',
  fullName: 'Brightwater Academy',
  motto: 'Knowledge, Character, Excellence',
  founded: 1998,
  ages: 'JSS1 – SSS3 (Ages 10–17)',
  type: 'Private, co-educational, day & boarding',
  strapline:
    'A private secondary school in Lekki, Lagos, preparing students for WAEC, NECO and JAMB while building the character to make good use of the results.',
  address: {
    line1: 'Plot 14, Freedom Way, off Lekki-Epe Expressway',
    line2: 'Lekki, Lagos State',
    postcode: 'Nigeria'
  },
  email: 'info@brightwateracademy.edu.ng',
  hours: 'School office open Monday to Friday, 8.00am – 4.00pm',
  accreditation: 'Approved by the Lagos State Ministry of Education'
}

export const whatsappNumber = '+234 9110124673'
export const whatsappUrl = `https://wa.me/${whatsappNumber.replace(/\D/g, '')}`

export const stats: Stat[] = [
  { value: '1,050', label: 'Students', detail: 'JSS1 to SSS3, day and boarding' },
  { value: '32', label: 'Average class size', detail: 'Capped at 35 across all levels' },
  { value: '92%', label: '5 credits incl. Maths & English (WAEC)', detail: 'Three-year average, above the state average' },
  { value: '3', label: 'Streams at Senior Secondary', detail: 'Science, Arts and Commercial' }
]

export const values = [
  {
    title: 'Discipline with reason',
    body: 'Rules exist and are enforced, but every student is told why. We would rather explain a boundary than simply police it.'
  },
  {
    title: 'Every student known',
    body: 'Form teachers stay with the same class for the full three years of Junior or Senior Secondary. Nobody is a stranger by SSS1.'
  },
  {
    title: 'Results that open doors',
    body: 'WAEC and NECO matter because they decide what happens next. We take them seriously without letting them be the only thing that matters.'
  },
  {
    title: 'Service and character',
    body: 'From JSS1, every student takes part in a termly community service project through the Red Cross Club or the Literary & Debating Society.'
  }
]

export const houses: House[] = [
  { name: 'Niger House', colour: '#1F6144', motto: 'Steady as the river flows', points: 4820, founded: '1998' },
  { name: 'Benue House', colour: '#B4832A', motto: 'Strength in every stream', points: 4675, founded: '1998' },
  { name: 'Kaduna House', colour: '#B44B2F', motto: 'Sharp of mind, swift of step', points: 4911, founded: '2004' },
  { name: 'Cross River House', colour: '#2E5B7A', motto: 'Wide reach, deep roots', points: 4508, founded: '2004' }
]

export const timeline = [
  { year: '1998', title: 'Brightwater Academy opens', body: 'Founded with 96 pupils in a single block on Freedom Way, offering JSS1 to JSS3 only.' },
  { year: '2001', title: 'Senior Secondary begins', body: 'The first set of SSS1 students is admitted, and the school introduces the Science, Arts and Commercial streams.' },
  { year: '2004', title: 'Boarding house opens', body: 'A dedicated boarding facility for students travelling from outside Lagos, with resident matrons and housemasters.' },
  { year: '2012', title: 'Science & ICT block', body: 'Three new laboratories and a computer suite, funded jointly by the Trust and the Old Students Association.' },
  { year: '2019', title: 'Sports complex', body: 'A standard football field, basketball and table tennis courts, and an indoor hall used for inter-house sports.' },
  { year: '2024', title: 'State recognition', body: 'Recognised by the Lagos State Ministry of Education as one of the top-performing private schools in the Lekki zone for WAEC results.' }
]
