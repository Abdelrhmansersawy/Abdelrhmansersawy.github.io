export type Project = {
  title: string
  context: string
  period: string
  repoUrl?: string
  points: string[]
  tags: string[]
}

export const PROJECTS: Project[] = [
  {
    title: 'Virtual Office',
    context: 'Graduation project',
    period: '2026',
    repoUrl: 'https://github.com/My-Virtual-Office/virtual-office',
    points: [
      'Built an all-in-one Slack, Jira and Google Calendar alternative in a 6-engineer team, on 9 Spring Boot microservices.',
      'Owned the calendar and tasks services: stored every time in UTC so meetings and deadlines line up across time zones, sent one-time meeting and task reminders, and auto-set "In a meeting" status during events.',
      'Built an AI assistant using function calling that answers from live workspace data, so its answers stay current.',
    ],
    tags: ['Spring Boot', 'Microservices', 'AI assistant'],
  },
  {
    title: 'Fawry E-Commerce Platform',
    context: 'Internship team project at Fawry',
    period: '2024 – 2025',
    repoUrl: 'https://github.com/Fawry-Intern',
    points: [
      'A payment-to-delivery commerce platform built by a 5-engineer team: 10 Spring Boot services on Java 21 with 96 endpoints, each owning its PostgreSQL database.',
      'Checkout runs as an orchestrated saga with compensating actions; services talk over Kafka with Eureka discovery and Resilience4j circuit breakers behind one JWT-checking gateway.',
    ],
    tags: ['Java 21', 'Spring Boot', 'Kafka', 'PostgreSQL', 'API Gateway'],
  },
  {
    title: 'Gitlet',
    context: 'Personal project',
    period: '2024',
    repoUrl: 'https://github.com/Abdelrhmansersawy/gitlet',
    points: [
      "Java-based version control system emulating Git's 3-stage architecture (working, staging, remote) with add, commit, log, checkout and merge.",
      'Branching and merging with conflict resolution.',
    ],
    tags: ['Java', 'Git Internals', 'Data Structures'],
  },
  {
    title: 'Advanced Text Editor',
    context: 'Personal project',
    period: '2024',
    repoUrl: 'https://github.com/Abdelrhmansersawy/TextEditor',
    points: [
      'Java Swing text editor using a Rope (Treap) for O(log n) edits; handles text files up to 50MB.',
      'Undo/redo with the Command pattern and KMP-based search; find/replace 40% faster.',
      'Trie-backed spell-checker (100k+ words) with DP edit distance; typo detection 30% faster.',
    ],
    tags: ['Java', 'Swing', 'Rope / Treap', 'KMP', 'Trie'],
  },
]
