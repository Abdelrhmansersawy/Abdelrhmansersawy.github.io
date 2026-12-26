export const ICPC_PROFILE = 'https://icpc.global/ICPCID/8E71R8OCE30K'

export type Achievement = {
  title: string
  year: string
  detail: string
  image?: string
  link?: string
}

export const ACHIEVEMENT_GROUPS: { label: string; items: Achievement[] }[] = [
  {
    label: 'ICPC',
    items: [
      {
        title: '2x ICPC World Finalist',
        year: '2026, 2027',
        detail: 'One of the top 140 teams out of 35,000+ worldwide.',
        link: ICPC_PROFILE,
      },
      {
        title: 'Gold Medalist, ICPC Egyptian Collegiate Programming Contest (ECPC)',
        year: '2025',
        detail: 'Ranked 6th out of 270 teams.',
        link: ICPC_PROFILE,
        image: '/images/ECPC2025.jpeg',
      },
      {
        title: 'Bronze Medalist, ICPC Africa & Arab Collegiate Programming Championship (ACPC)',
        year: '2026',
        detail: 'Ranked 12th out of 130 teams.',
        link: ICPC_PROFILE,
      },
      {
        title: 'Bronze Medalist, ICPC Africa & Arab Collegiate Programming Championship (ACPC)',
        year: '2025',
        detail: 'Ranked 10th out of 152 teams.',
        link: ICPC_PROFILE,
        image: '/images/ACPC2025.jpeg',
      },
    ],
  },
  {
    label: 'Other contests',
    items: [
      {
        title: 'Noon Cake Programming Contest',
        year: '2026',
        detail: 'Top 30 in the final round.',
        link: 'https://codeforces.com/blog/entry/148113',
      },
      {
        title: 'IEEExtreme 17.0',
        year: '2023',
        detail: 'Ranked 26th out of 7,000+ teams worldwide in the 24-hour programming contest.',
      },
    ],
  },
  {
    label: 'Online judges',
    items: [
      {
        title: 'Codeforces Master',
        year: '2025',
        detail: '5,000+ algorithm and data-structure problems solved.',
        link: 'https://codeforces.com/profile/sersawy',
        image: '/images/Master.jpeg',
      },
    ],
  },
]
