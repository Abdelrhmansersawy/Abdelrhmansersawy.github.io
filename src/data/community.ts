export type CommunityRole = {
  title: string
  logo?: string
  where: string
  period: string
  points: string[]
  link?: { label: string; href: string }
}

export const TEACHING: CommunityRole[] = [
  {
    title: 'Development Team Leader',
    logo: '/logos/icpc-menofia.webp',
    where: 'ACM ICPC Menofia Community',
    period: 'Aug 2023 – Aug 2024',
    points: [
      'Led training for 700+ ICPC trainees over 30+ sessions in algorithms and data structures, with structured coursework and monthly contests; trainee contest scores rose 30%.',
      'Led problem setting and testing for six ICPC regional contests.',
    ],
  },
  {
    title: 'Competitive programming on YouTube',
    logo: '/logos/youtube-channel.webp',
    where: 'Algorithms & Data Structures channel',
    period: 'Ongoing',
    points: ['32 lectures (42+ hours), 11,000+ views, 427 subscribers.'],
    link: { label: 'Browse the video catalog', href: '#videos-heading' },
  },
]

export const CONTEST_ROLES: { year: string; items: { contest: string; roles: string }[] }[] = [
  {
    year: '2025',
    items: [
      { contest: 'ECPC Qualifications 2025', roles: 'Judge; tester for all 8 days' },
      { contest: 'JCPC 2025', roles: 'Tester' },
      { contest: 'QCPC 2025', roles: 'Tester' },
      { contest: 'PCPC 2025', roles: 'Tester' },
      { contest: 'LCPC 2025', roles: 'Tester' },
      { contest: 'TCPC 2025', roles: 'Tester' },
    ],
  },
  {
    year: '2024',
    items: [
      { contest: 'ICPC Qatar Collegiate Programming Contest 2024', roles: 'Judge and problem setter' },
      { contest: 'ICPC Qatar Teens Programming Contest 2024', roles: 'Problem setter' },
    ],
  },
]

export const CONTEST_ROLES_SUMMARY =
  'In total I have judged and tested 9 ICPC Arab regional contests (2025–2026).'
