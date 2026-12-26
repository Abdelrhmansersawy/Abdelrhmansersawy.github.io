export const ICPC_PROFILE = 'https://icpc.global/ICPCID/8E71R8OCE30K'

export const FEATURED_PHOTO = {
  image: '/images/acpc-medals.webp',
  alt: 'Three ACPC medals with their ribbons on a wooden table',
  caption: 'My ACPC medals.',
}

export type Achievement = {
  title: string
  logo?: string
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
        logo: '/logos/icpc.webp',
        year: '2026, 2027',
        detail: 'One of the top 140 teams out of 35,000+ worldwide.',
        link: ICPC_PROFILE,
      },
      {
        title: 'Gold Medalist, ICPC Egyptian Collegiate Programming Contest (ECPC)',
        logo: '/logos/icpc.webp',
        year: '2025',
        detail: 'Ranked 6th out of 270 teams.',
        link: ICPC_PROFILE,
        image: '/images/ECPC2025.jpeg',
      },
      {
        title: 'Bronze Medalist, ICPC Africa & Arab Collegiate Programming Championship (ACPC)',
        logo: '/logos/acpc.webp',
        year: '2026',
        detail: 'Ranked 12th out of 130 teams.',
        link: ICPC_PROFILE,
        image: '/images/ACPC2026.jpeg',
      },
      {
        title: 'Bronze Medalist, ICPC Africa & Arab Collegiate Programming Championship (ACPC)',
        logo: '/logos/acpc.webp',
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
        logo: '/logos/noon.webp',
        year: '2026',
        detail: 'Top 30 in the final round.',
        link: 'https://codeforces.com/blog/entry/148113',
      },
      {
        title: 'IEEExtreme 17.0',
        logo: '/logos/ieeextreme.webp',
        year: '2023',
        detail: 'Ranked 26th out of 7,000+ teams worldwide in the 24-hour programming contest.',
      },
    ],
  },
  {
    label: 'Codeforces',
    items: [
      {
        title: 'Codeforces Master',
        logo: '/logos/codeforces.webp',
        year: '2025',
        detail: 'Reached Master in December 2025 after 213th place in Codeforces Round 1069 (Div. 1). Current and peak rating 2121.',
        link: 'https://codeforces.com/profile/Sersawy',
        image: '/images/Master.jpeg',
      },
      {
        title: 'Rating journey',
        logo: '/logos/codeforces.webp',
        year: '2022-2025',
        detail: 'Specialist (Sep 2022), Expert (May 2023), Candidate Master (Sep 2023), Master (Dec 2025), across 114 rated contests.',
        link: 'https://codeforces.com/profile/Sersawy',
      },
      {
        title: 'Best contest finishes',
        logo: '/logos/codeforces.webp',
        year: '2023-2025',
        detail: '132nd in Educational Round 151, 150th in Educational Round 185 and 151st in Round 976 (Div. 2).',
        link: 'https://codeforces.com/contests/with/Sersawy',
      },
      {
        title: 'Problems and community',
        logo: '/logos/codeforces.webp',
        year: 'ongoing',
        detail: '2,450+ Codeforces problems solved (5,000+ across all judges), contribution +46, and 860+ followers.',
        link: 'https://codeforces.com/profile/Sersawy',
      },
    ],
  },
]
