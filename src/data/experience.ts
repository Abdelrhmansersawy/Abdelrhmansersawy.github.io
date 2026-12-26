import type { Folder, Role } from '@terrazzo/portfolio'

export const ROLES: Role[] = [
  {
    company: 'Sahl',
    companyUrl: 'https://sahlpay.app',
    logo: '/logos/sahl.webp',
    title: 'Software Engineering Intern',
    start: '2026-07',
    end: '2026-09',
    type: 'Full-time',
    summary:
      'Bill and utility payment platform serving 30M+ homes; 1B+ transactions processed.',
    sections: [
      {
        title: 'What I did',
        items: [
          'Standardized the Docker build process across the entire org, 9 teams and ~30 microservices, by replacing a manual setup runbook with a single Docker Compose command, so every service is built and shipped the same way.',
          'Designed an idempotent C#/.NET seeder that loads realistic B2B and B2C balance data, so engineers test balance changes the moment the service starts instead of hand-building data first.',
          "Mocked AWS DynamoDB locally so balance features are built and tested offline with no cloud access or cost, and engineers can change tables and config freely instead of being locked to the staging environment's fixed schema.",
        ],
      },
    ],
    skills: ['Docker', 'Docker Compose', 'Multi-stage builds', 'C#/.NET', 'AWS DynamoDB'],
  },
  {
    company: 'Fawry',
    companyUrl: 'https://www.fawry.com',
    logo: '/logos/fawry.webp',
    title: 'Software Engineering Intern',
    start: '2024-11',
    end: '2025-04',
    summary:
      'Fintech payment platform processing 6M+ transactions/day for 50M+ monthly active users; EGP 900B+ throughput.',
    sections: [
      {
        title: 'What I did',
        items: [
          'Delivered a payment-to-delivery commerce platform in a 5-engineer team: 10 Spring Boot services on Java 21 with 96 endpoints, each owning its PostgreSQL database, covering catalog, orders, payments, and shipping.',
          'Designed checkout as an orchestrated saga driven by the order service, with compensating actions that undo already-committed steps when a later one fails, so a failed checkout never leaves a customer charged without an order.',
          'Decoupled services over Kafka events with Eureka discovery and Resilience4j circuit breakers, and verified JWTs once at the gateway, so a failing service no longer cascades and no service has to re-check authentication.',
        ],
      },
    ],
    skills: ['Java 21', 'Spring Boot', 'Spring Cloud (Gateway, Eureka)', 'Kafka', 'PostgreSQL', 'Redis'],
  },
]

export const EDUCATION = {
  degree: 'B.S. in Computer Science and Engineering',
  school: 'Menoufia University, Faculty of Electronic Engineering',
  place: 'Egypt',
  period: 'Oct 2021 – Jul 2026',
  gpa: '3.1/4.0',
  url: 'https://www.menofia.edu.eg',
}

export const SKILLS: Folder[] = [
  { id: '01', category: 'languages', tools: ['Java', 'Python', 'SQL', 'C', 'C++', 'C#', 'TypeScript'] },
  { id: '02', category: 'backend', tools: ['Spring Boot', '.NET', 'REST', 'Distributed Systems'] },
  { id: '03', category: 'data', tools: ['PostgreSQL', 'MySQL', 'DynamoDB', 'Redis', 'Kafka'] },
  { id: '04', category: 'devops', tools: ['Docker', 'Docker Compose', 'GitHub Actions', 'Linux', 'Git', 'Maven'] },
  { id: '05', category: 'testing', tools: ['JUnit', 'Mockito', 'Prometheus', 'Grafana'] },
]
