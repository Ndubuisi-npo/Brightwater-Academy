import type { Club } from '../types/school'

export const clubs: Club[] = [
  { name: 'JETS Club', category: 'Academic', when: 'Tuesday, 4.00pm', description: 'Junior Engineers, Technicians & Scientists Club. Builds projects for the annual state science competition.' },
  { name: 'Press Club', category: 'Academic', when: 'Thursday, 4.00pm', description: 'Writes and edits the termly school bulletin, and covers every major school event.' },
  { name: 'Literary & Debating Society', category: 'Academic', when: 'Wednesday lunch', description: 'Weekly debates on current affairs, and represents the school at inter-school competitions.' },
  { name: 'Cultural & Dance Troupe', category: 'Arts', when: 'Monday & Friday, 4.00pm', description: 'Performs traditional and contemporary dance at Cultural Day, Speech & Prize-Giving Day and open events.' },
  { name: 'Drama Club', category: 'Arts', when: 'Tuesday, 4.00pm', description: 'Stages the end-of-term play and represents the school at inter-house drama competitions.' },
  { name: 'Choir', category: 'Arts', when: 'Wednesday & Sunday', description: 'Leads worship at assembly and performs at Speech & Prize-Giving Day.' },
  { name: 'Football Club', category: 'Sport', when: 'Mon, Wed & Fri, 4.00pm', description: 'Boys\u2019 and girls\u2019 teams train separately, with inter-house and inter-school fixtures each term.' },
  { name: 'Table Tennis & Basketball', category: 'Sport', when: 'Tue & Thu, 4.00pm', description: 'Open trials at the start of each session; competes in the Lagos private schools league.' },
  { name: 'Athletics', category: 'Sport', when: 'Daily, 4.00pm (season)', description: 'Trains ahead of Inter-House Sports and the state schools athletics championship.' },
  { name: 'Red Cross Society', category: 'Service', when: 'Friday lunch', description: 'First-aid training and community outreach, including the termly free health screening in the local community.' },
  { name: 'Peer Support Club', category: 'Service', when: 'Daily, by arrangement', description: 'SSS students mentor JSS1 students through their first term of settling in.' },
  { name: 'Robotics Club', category: 'Academic', when: 'Thursday, 4.00pm', description: 'Builds and programmes robots for the national robotics challenge, open to JSS2 and above.' }
]

export const dayShape = [
  { time: '6.45', label: 'Gates open', detail: 'Day students dropped off from 6.45am; boarders already on site for morning devotion.' },
  { time: '7.15', label: 'Assembly', detail: 'Whole-school assembly with devotion, the anthem, and notices, held in the main quadrangle.' },
  { time: '7.45', label: 'Periods one and two', detail: 'Two forty-minute periods, with subjects rotated so no class always gets the first slot.' },
  { time: '9.05', label: 'Short break', detail: 'Fifteen minutes. Tuck shop opens, and the library reading corner is staffed by a duty teacher.' },
  { time: '9.20', label: 'Periods three to five', detail: 'Core subjects are weighted towards the morning, when concentration is highest.' },
  { time: '12.00', label: 'Long break', detail: 'Fifty minutes for lunch. Clubs that meet at lunchtime, including the Literary & Debating Society, run during this slot.' },
  { time: '12.50', label: 'Periods six to eight', detail: 'Practical subjects, PHE and electives sit in the afternoon block.' },
  { time: '3.30', label: 'Closing & clubs', detail: 'Day students close at 3.30pm; clubs, sports training and boarding prep continue until 6.00pm.' }
]

export const support = [
  { title: 'One form teacher, three years', body: 'Form teachers stay with the same class from JSS1 to JSS3, and again from SSS1 to SSS3, so changes in a student are noticed quickly.' },
  { title: 'Guidance & counselling unit', body: 'A dedicated counsellor available every school day, for academic, social or personal concerns, with full confidentiality.' },
  { title: 'Boarding house matrons', body: 'Resident matrons and a housemaster on site every night, with a nurse on call for the boarding house.' },
  { title: 'Student council with real input', body: 'Elected prefects and class representatives meet the Vice Principal monthly, and proposed the current tuck shop menu and the extended library hours.' }
]
