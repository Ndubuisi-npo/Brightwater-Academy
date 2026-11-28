import type { Person } from '../types/school'
import { images } from './images'

export const leadership: Person[] = [
  {
    name: 'Mrs Adaeze Okonkwo',
    role: 'Principal',
    image: images.head,
    bio: 'Principal since 2015, previously a chemistry teacher for sixteen years. Still teaches one SSS2 class every week because "you lose touch with the students if you only sit in the office".',
    email: 'principal@fountainheightscollege.edu.ng'
  },
  {
    name: 'Mr Chidi Umeh',
    role: 'Vice Principal, Academics',
    image: images.deputy,
    bio: 'Oversees the timetable, exam preparation and departmental planning. Tracks every WAEC and NECO entry personally, subject by subject.',
    email: 'academics@fountainheightscollege.edu.ng'
  },
  {
    name: 'Mrs Folake Adebayo',
    role: 'Vice Principal, Administration & Welfare',
    image: images.pastoral,
    bio: 'Leads discipline, boarding welfare and the guidance and counselling unit. The first call when something at home is affecting a student.',
    email: 'welfare@fountainheightscollege.edu.ng'
  }
]

export const governors: Person[] = [
  { name: 'Barr. Emeka Nwachukwu', role: 'Chairman, Board of Trustees', bio: 'Retired legal practitioner and founding trustee. Chairs the board and the finance committee.' },
  { name: 'Dr Ngozi Bello', role: 'Vice Chair, Academic Standards', bio: 'Consultant paediatrician and parent of two former students, class of 2016 and 2019.' },
  { name: 'Mr Tunde Fashola', role: 'Trustee, Parent Representative', bio: 'Parent of two current students, leads the Parent-Teacher Association liaison committee.' },
  { name: 'Mrs Bisi Ogundipe', role: 'Staff Trustee', bio: 'Head of the Science Department, elected by teaching staff.' }
]

export const directory = [
  { need: 'Absence, lateness or illness', contact: 'Attendance Office', detail: 'attendance@fountainheightscollege.edu.ng · 0803 456 7890', response: 'Report before 7.45am' },
  { need: 'Something affecting your child', contact: 'Mrs Folake Adebayo, Welfare', detail: 'welfare@fountainheightscollege.edu.ng', response: 'Same day where possible' },
  { need: 'Subject progress or homework', contact: 'Your child\u2019s subject teacher', detail: 'Through the class teacher or form master', response: 'Within two working days' },
  { need: 'Admissions and entrance exams', contact: 'Admissions Office', detail: 'admissions@fountainheightscollege.edu.ng · 0912 345 6789', response: 'Within one working day' },
  { need: 'School fees and payment plans', contact: 'Bursary', detail: 'bursary@fountainheightscollege.edu.ng', response: 'Within two working days' },
  { need: 'A complaint or a compliment', contact: 'Principal\u2019s Office', detail: 'principal@fountainheightscollege.edu.ng', response: 'Acknowledged within 24 hours' }
]
