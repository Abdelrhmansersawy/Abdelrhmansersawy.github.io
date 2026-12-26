export const SITE = {
  title: 'Abdelrhman Sersawy',
  tagline: 'ICPC World Finalist · Open-Source Contributor · Software Engineer',
  description:
    'Software engineer from Cairo, Egypt. ICPC World Finalist, PostgreSQL ecosystem contributor, and backend engineer.',
  author: 'Abdelrhman Sersawy',
  jobTitle: 'Software Engineer',
  ogMonogram: 'AS',
  avatar: '/images/profile-512.jpg',
  avatarSmall: '/images/profile-256.jpg',
  avatarAlt: 'Photo of Abdelrhman Sersawy',
  location: 'Cairo, Egypt · Open to relocation',
  lang: 'en',
  sourceUrl: 'https://github.com/Abdelrhmansersawy/Abdelrhmansersawy.github.io',
  resume: '/AbdelrhmanSersawy.pdf',
}

export const LINKS = {
  email: 'mailto:abdelrhmansersawy@gmail.com',
  github: 'https://github.com/abdelrhmansersawy',
  linkedin: 'https://www.linkedin.com/in/sersawy',
  youtube: 'https://www.youtube.com/@AbdelrhmanSersawy',
  x: 'https://x.com/_sersawy',
  codeforces: 'https://codeforces.com/profile/sersawy',
}

export const SOCIALS = [
  { label: 'GitHub', icon: 'github', href: LINKS.github },
  { label: 'LinkedIn', icon: 'linkedin', href: LINKS.linkedin },
  { label: 'YouTube', icon: 'youtube', href: LINKS.youtube },
  { label: 'X (Twitter)', icon: 'x', href: LINKS.x },
] as const

export const NAV = [
  { label: 'Blog', href: '/', match: ['/blog/', '/page/'] },
  { label: 'Projects and Code', href: '/projects/' },
  { label: 'Achievements', href: '/achievements/' },
  { label: 'Community', href: '/community/' },
  { label: 'Stats and Activity', href: '/stats/' },
  { label: 'About me', href: '/about/' },
]

export const POSTS_PER_PAGE = 5

export const PAGES = {
  blog: {
    title: 'Blog',
    description:
      'Articles on PostgreSQL, open source, backend engineering and competitive programming.',
  },
  archive: {
    title: 'All articles',
    description: 'Every article on this blog, searchable by title and tag.',
  },
  projects: {
    title: 'Projects and Code',
    description:
      'Open-source contributions to the PostgreSQL ecosystem, Checkstyle and LLVM, plus personal and team projects.',
  },
  achievements: {
    title: 'Achievements',
    description:
      'ICPC World Finals, national and regional medals, and other programming contest results.',
  },
  community: {
    title: 'Community',
    description:
      'Training, teaching, judging and problem setting for the competitive programming community.',
  },
  stats: {
    title: 'Stats and Activity',
    description:
      'Raw numbers about this blog, my open-source work and contests.',
  },
  about: {
    title: 'About me',
    description:
      'Software engineer, ICPC World Finalist and open-source contributor from Cairo, Egypt.',
  },
}
