import type { NewsItem, EventItem } from '../types/school'
import { images } from './images'

export const news: NewsItem[] = [
  {
    slug: 'jets-club-state-finalists',
    title: 'JETS Club reaches the Lagos State finals with a solar-powered water pump',
    date: '2026-07-14',
    category: 'Academic',
    excerpt:
      'A team of six JSS3 and SSS1 students built a working solar water pump for the state science competition, mentored by the Physics department after school for eight weeks.',
    image: images.scienceLab,
    readingTime: '4 min read'
  },
  {
    slug: 'kaduna-house-takes-shield',
    title: 'Kaduna House takes the Inter-House Sports shield by nineteen points',
    date: '2026-07-09',
    category: 'Community',
    excerpt:
      'The narrowest margin in six years, decided on the final relay after Benue House led from the opening ceremony through to the last event.',
    image: images.sport,
    readingTime: '3 min read'
  },
  {
    slug: 'cultural-day-2026',
    title: 'Cultural Day brings all thirty-six states to the school field',
    date: '2026-06-28',
    category: 'Arts',
    excerpt:
      'Each class represented a different state, with traditional dress, food stalls and a dance competition judged by the PTA executive.',
    image: images.drama,
    readingTime: '5 min read'
  },
  {
    slug: 'library-extended-hours',
    title: 'The library now stays open until six, four days a week',
    date: '2026-06-19',
    category: 'Academic',
    excerpt:
      'A student council proposal, approved by the Vice Principal in March and staffed by SSS volunteers preparing for their own WAEC and JAMB exams.',
    image: images.library,
    readingTime: '2 min read'
  },
  {
    slug: 'football-league-final',
    title: 'Senior football team reach the Lagos private schools league final',
    date: '2026-06-11',
    category: 'Sport',
    excerpt:
      'Unbeaten across the group stage, with a squad drawn from SSS1 to SSS3 and two players called up to a state development trial.',
    image: images.sport,
    readingTime: '3 min read'
  },
  {
    slug: 'open-day-record-turnout',
    title: 'Record turnout at October\u2019s Open Day',
    date: '2026-05-30',
    category: 'Community',
    excerpt:
      'Tours were led entirely by SSS2 students, who fielded questions on everything from the entrance exam to the tuck shop menu.',
    image: images.openDay,
    readingTime: '2 min read'
  }
]

export const events: EventItem[] = [
  { title: 'Open Day', date: '2026-10-08', time: '10.00am – 2.00pm', location: 'Main campus, Freedom Way', audience: 'Prospective families', type: 'Open Evening' },
  { title: 'Entrance Examination (JSS1 & SSS1)', date: '2026-11-14', time: '9.00am', location: 'Examination Hall', audience: 'Applicant families', type: 'Deadline' },
  { title: 'First Term Cultural Day', date: '2026-11-20', time: '9.00am – 3.00pm', location: 'School field', audience: 'All welcome', type: 'Performance' },
  { title: 'PTA General Meeting', date: '2026-11-28', time: '10.00am', location: 'Main Hall', audience: 'All parents', type: 'Meeting' },
  { title: 'Senior football vs Chrisland College', date: '2026-12-02', time: '3.00pm', location: 'School field', audience: 'Spectators welcome', type: 'Fixture' },
  { title: 'First Term ends', date: '2026-12-18', time: 'Midday', location: 'Whole school', audience: 'All students', type: 'Deadline' },
  { title: 'Speech & Prize-Giving Day', date: '2027-04-16', time: '10.00am', location: 'Main Hall', audience: 'All welcome', type: 'Performance' },
  { title: 'JAMB/UTME Registration Deadline', date: '2027-03-15', time: 'Midnight', location: 'Online portal', audience: 'SSS3 students', type: 'Deadline' }
]

export const termDates = [
  { term: 'First Term 2026/2027', start: 'Mon 7 September', end: 'Fri 18 December', half: 'Midterm break: 26 – 30 October' },
  { term: 'Second Term 2026/2027', start: 'Mon 11 January', end: 'Fri 26 March', half: 'Midterm break: 16 – 20 February' },
  { term: 'Third Term 2026/2027', start: 'Mon 12 April', end: 'Fri 16 July', half: 'Midterm break: 24 – 28 May' }
]
