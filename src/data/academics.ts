import type { Department } from '../types/school'

export const keyStages = [
  {
    id: 'jss',
    label: 'Junior Secondary',
    years: 'JSS1 – JSS3',
    headline: 'A broad foundation before any subject is dropped.',
    body: 'Every student studies the full national Junior Secondary curriculum across all three years, including Basic Science, Basic Technology, French, and Computer Studies from JSS1. Streaming into Science, Arts or Commercial does not begin until Senior Secondary.',
    points: [
      'Full national curriculum, no early subject-dropping',
      'French and Computer Studies from JSS1',
      'Junior WAEC (BECE) preparation from JSS3',
      'Continuous assessment every term, published to parents'
    ]
  },
  {
    id: 'sss',
    label: 'Senior Secondary',
    years: 'SSS1 – SSS3',
    headline: 'Three streams — Science, Arts or Commercial — chosen with real guidance.',
    body: 'Streaming happens at the end of JSS3, after a subject-interest assessment and a meeting with the guidance counsellor and parents. Each stream carries core subjects (English, Mathematics, Civic Education) plus stream-specific electives, with nine subjects registered for WAEC and NECO.',
    points: [
      'Three streams: Science, Arts, Commercial',
      'Nine subjects registered for WAEC and NECO',
      'Weekly study skills and exam-technique classes',
      'Mock WAEC conducted twice in SSS3'
    ]
  },
  {
    id: 'exams',
    label: 'External Examinations',
    years: 'WAEC, NECO & JAMB',
    headline: 'Preparation that starts long before the exam year.',
    body: 'SSS3 students sit WAEC and NECO, and every student is registered for JAMB/UTME with dedicated after-school lesson blocks from the second term of SSS2. Past questions, timed mock exams, and one-on-one subject clinics run throughout SSS3.',
    points: [
      'WAEC and NECO registration handled by the school',
      'JAMB/UTME lessons from SSS2, Second Term',
      'Weekly past-questions practice in all core subjects',
      'Post-UTME and university application guidance'
    ]
  }
]

export const departments: Department[] = [
  {
    name: 'English & Literature',
    lead: 'Mrs C. Eze',
    summary: 'Oral English, comprehension and literature taught with WAEC and NECO set texts, plus a Press Club for students who want to write beyond the syllabus.',
    subjects: ['English Language', 'Literature in English', 'Oral English (SSCE)']
  },
  {
    name: 'Mathematics',
    lead: 'Mr O. Balogun',
    summary: 'Mastery-based teaching with weekly quizzes and same-week correction of common errors before they compound.',
    subjects: ['Mathematics', 'Further Mathematics', 'JETS Club (Mathematics team)']
  },
  {
    name: 'Sciences',
    lead: 'Mrs B. Ogundipe',
    summary: 'Three fully equipped laboratories, with practical sessions run weekly rather than saved for exam terms.',
    subjects: ['Biology', 'Chemistry', 'Physics', 'Basic Science (JSS)', 'Agricultural Science']
  },
  {
    name: 'Social Sciences & Humanities',
    lead: 'Mr I. Adeyemi',
    summary: 'History returned to the curriculum in 2022 and is now one of the most subscribed Arts electives.',
    subjects: ['Government', 'Economics', 'Geography', 'History', 'Civic Education', 'CRS/IRS']
  },
  {
    name: 'Commercial Studies',
    lead: 'Mrs T. Adisa',
    summary: 'Taught with real business case studies from Lagos SMEs, including a JSS3 mini-enterprise project.',
    subjects: ['Accounting', 'Commerce', 'Business Studies (JSS)', 'Marketing']
  },
  {
    name: 'Languages',
    lead: 'Mme F. Diallo',
    summary: 'French from JSS1, with Yoruba compulsory for indigenous-language credit and Hausa or Igbo available as electives.',
    subjects: ['French', 'Yoruba', 'Igbo', 'Hausa (elective)']
  },
  {
    name: 'Technology & Vocational Studies',
    lead: 'Mr K. Nwosu',
    summary: 'Basic Technology in Junior Secondary feeds into Technical Drawing and Food & Nutrition options at Senior level.',
    subjects: ['Basic Technology (JSS)', 'Technical Drawing', 'Food & Nutrition', 'Home Economics']
  },
  {
    name: 'Computer Studies & ICT',
    lead: 'Miss R. Okafor',
    summary: 'Computer Studies from JSS1, with a Senior Secondary elective in Data Processing and a student-run robotics team.',
    subjects: ['Computer Studies', 'Data Processing', 'Robotics Club']
  },
  {
    name: 'Physical & Health Education',
    lead: 'Mr A. Yusuf',
    summary: 'Compulsory PHE for all students, alongside competitive teams that train after school four days a week.',
    subjects: ['Physical & Health Education', 'Football', 'Athletics', 'Table Tennis']
  }
]

export const results = [
  { label: '5 credits incl. English & Maths (WAEC)', value: '92%', note: 'Three-year average' },
  { label: 'NECO credit pass rate', value: '89%', note: 'Three-year average' },
  { label: 'Average JAMB/UTME score', value: '241', note: 'SSS3 leavers, 2026' },
  { label: 'Direct university admission rate', value: '81%', note: 'Same academic session' }
]

export const destinations = [
  { group: 'University (JAMB/Direct Entry)', share: 74, detail: 'Including federal and state universities across Nigeria' },
  { group: 'Polytechnic / College of Education', share: 12, detail: 'HND and NCE programmes' },
  { group: 'Study abroad', share: 8, detail: 'UK, Canada and Ghana most common' },
  { group: 'Gap year / repeat SSS3', share: 6, detail: 'Usually to improve WAEC or JAMB scores' }
]
