import type { Faq } from '../types/school'

export const applicationSteps = [
  {
    step: '01',
    title: 'Come and look',
    when: 'Open Day dates announced here, or any Wednesday',
    body: 'The next Open Day date will be announced here. Small tours also run every Wednesday at 10.00am during term, led by students who can answer the questions you feel awkward asking staff.'
  },
  {
    step: '02',
    title: 'Collect and submit the form',
    when: 'By 30 April 2027',
    body: 'Forms are available at the school office or on request by email for a non-refundable fee of ₦10,000. Submit with two passport photographs, birth certificate and the most recent school report.'
  },
  {
    step: '03',
    title: 'Entrance examination',
    when: 'Second Saturday of May 2027',
    body: 'A written exam in English, Mathematics, and Verbal & Quantitative Reasoning, roughly 90 minutes in total. Results are released within two weeks, by letter and SMS.'
  },
  {
    step: '04',
    title: 'Interview and offer',
    when: 'Late May 2027',
    body: 'Successful candidates and a parent/guardian meet the admissions panel. Offers are issued within five working days, with a two-week window to accept and pay the acceptance deposit.'
  },
  {
    step: '05',
    title: 'Resumption',
    when: 'First week of September 2027',
    body: 'New students resume a day earlier than returning students for orientation. Uniforms can be measured and ordered from the school tailor from July, and every new student is paired with a class buddy.'
  }
]

export const criteria = [
  { rank: '1', rule: 'Entrance examination score', detail: 'The primary basis for admission at JSS1 and SSS1 entry points.' },
  { rank: '2', rule: 'Interview outcome', detail: 'Assesses readiness, communication and fit with the school\u2019s expectations.' },
  { rank: '3', rule: 'Siblings currently enrolled', detail: 'Given priority where exam performance meets the minimum benchmark.' },
  { rank: '4', rule: 'Availability of space', detail: 'Class sizes are capped at 35; places are offered in order of the waiting list once full.' },
  { rank: '5', rule: 'Age requirement', detail: 'JSS1 candidates must be between 10 and 12 years old by 1 September of the admission year.' }
]

export const admissionsFacts = [
  { label: 'Places in JSS1', value: '175' },
  { label: 'Applications received, 2026', value: '410' },
  { label: 'Tuition per term (day student)', value: 'from ₦185,000' },
  { label: 'Tuition per term (boarding)', value: 'from ₦310,000' }
]

export const faqs: Faq[] = [
  {
    question: 'Is there really an entrance exam?',
    answer: 'Yes. Admission into JSS1 and SSS1 is based on a written entrance examination in English, Mathematics, and Verbal & Quantitative Reasoning, followed by an interview. There is no automatic admission, including for siblings, though siblings are given priority where the exam benchmark is met.'
  },
  {
    question: 'What do the fees cover, and are there payment plans?',
    answer: 'Tuition covers instruction, continuous assessment, and the school\u2019s core textbooks. It does not cover uniform, WAEC/NECO/JAMB registration, or extracurricular trips. Fees can be paid in full at resumption or in two instalments per term, arranged with the Bursary before the term begins.'
  },
  {
    question: 'Do you offer boarding, and what does it include?',
    answer: 'Yes, boarding is available from JSS1. It includes accommodation, three meals a day, supervised evening prep, and weekend activities. Boarding students go home at the end of each term and on designated exeat weekends, published in the term calendar.'
  },
  {
    question: 'How do students get to school if they are day students?',
    answer: 'The school runs bus routes covering Lekki, Ajah, VGC and Sangotedo, at an additional termly fee. Many day students also use the school\u2019s drop-off and pick-up bay, supervised by staff from 6.45am and until 4.15pm.'
  },
  {
    question: 'Can we apply mid-session?',
    answer: 'Yes, subject to space. Mid-session applicants sit a placement test in the relevant subjects rather than the full entrance exam, and are placed into the class that matches their level. Contact the Admissions Office directly rather than waiting for the next intake.'
  },
  {
    question: 'Is there support for students who need extra help?',
    answer: 'Our learning support unit works alongside class teachers for students with mild learning difficulties. We are not currently resourced for students with significant physical or developmental disabilities, and we say so honestly at the interview stage so families can make the right choice.'
  },
  {
    question: 'What happens if a student fails to meet the WAEC benchmark?',
    answer: 'Students who do not achieve the required credits are supported through supplementary lessons and, where necessary, a repeat of SSS3 the following session at a reduced fee. We would rather a student repeat a year than move on without the results they need.'
  }
]
