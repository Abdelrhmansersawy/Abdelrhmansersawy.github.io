export type PullRequest = { text: string; url: string }

export type Contribution = {
  title: string
  logo?: string
  role: string
  repoUrl: string
  skills: string[]
  position?: string
  highlight?: string
  sections?: { label: string; prs: PullRequest[] }[]
  prs?: PullRequest[]
}

export const OPEN_SOURCE_SUMMARY =
  'Since January 2026 I have been a major contributor to the PostgreSQL ecosystem tools pgexporter (Prometheus exporter), pgmoneta (backup and restore) and pgagroal (connection pool). Before that I contributed to Checkstyle and LLVM.'

export const CONTRIBUTIONS: Contribution[] = [
  {
    title: 'pgexporter',
    role: 'Prometheus exporter for PostgreSQL',
    repoUrl: 'https://github.com/pgexporter/pgexporter',
    skills: ['C', 'PostgreSQL', 'Prometheus', 'Grafana'],
    position: 'Triage Team Member',
    highlight:
      "Built pgexporter's YAML-defined connection and SQL-threshold alerts (postgresql_down, connections_high, replication_lag) as Prometheus metrics for Slack webhooks; cached checks cut overhead ~100x (1.1s to 0.01s).",
    sections: [
      {
        label: 'Infrastructure',
        prs: [
          { text: 'Implement time-based configuration generalization', url: 'https://github.com/pgexporter/pgexporter/pull/394' },
          { text: 'Implement shared cache module', url: 'https://github.com/pgexporter/pgexporter/pull/430' },
          { text: 'Implement exclude collectors', url: 'https://github.com/pgexporter/pgexporter/pull/470' },
        ],
      },
      {
        label: 'Metrics',
        prs: [
          { text: 'Implement metric for long-running transactions', url: 'https://github.com/pgexporter/pgexporter/pull/403' },
          { text: 'Add Multixact ID Age (datminmxid) metric', url: 'https://github.com/pgexporter/pgexporter/pull/407' },
          { text: 'Add missing metrics to pg_stat_walreceiver', url: 'https://github.com/pgexporter/pgexporter/pull/409' },
        ],
      },
      {
        label: 'Grafana',
        prs: [
          { text: 'Generate Version-Specific Grafana Dashboards', url: 'https://github.com/pgexporter/pgexporter/pull/443' },
        ],
      },
      {
        label: 'Prometheus',
        prs: [
          { text: 'Support storing PostgreSQL type OIDs for NULL values as default values', url: 'https://github.com/pgexporter/pgexporter/pull/492' },
          { text: 'Implement Prometheus support using ART', url: 'https://github.com/pgexporter/pgexporter/pull/388' },
        ],
      },
      {
        label: 'Alert System',
        prs: [
          { text: 'Add alerting section to Grafana manual', url: 'https://github.com/pgexporter/pgexporter/pull/413' },
          { text: 'Implement internal pgexporter_alert', url: 'https://github.com/pgexporter/pgexporter/pull/414' },
        ],
      },
    ],
  },
  {
    title: 'pgmoneta',
    logo: '/logos/pgmoneta.webp',
    role: 'Backup and restore for PostgreSQL',
    repoUrl: 'https://github.com/pgmoneta/pgmoneta',
    skills: ['C', 'PostgreSQL', 'Backup'],
    position: 'Triage Team Member',
    highlight:
      "Built real-time progress tracking for pgmoneta backup, restore, and S3 workflows using phase weights learned from the previous backup's timings, to give operators accurate percent-complete and ETA for long-running jobs.",
    sections: [
      {
        label: 'Progress Tracking',
        prs: [
          { text: 'Add support for PROGRESS in the BASE_BACKUP command', url: 'https://github.com/pgmoneta/pgmoneta/pull/957' },
          { text: 'Expand backup Progress to include other workflow progress', url: 'https://github.com/pgmoneta/pgmoneta/pull/1097' },
        ],
      },
      {
        label: 'Bug Fixes',
        prs: [
          { text: 'Fix WAL locking race and skip temporary files', url: 'https://github.com/pgmoneta/pgmoneta/pull/1104' },
          { text: 'Fix Docker image reference for Rocky Linux 10', url: 'https://github.com/pgmoneta/pgmoneta/pull/1079' },
        ],
      },
    ],
  },
  {
    title: 'pgagroal',
    role: 'High-performance connection pooler for PostgreSQL',
    repoUrl: 'https://github.com/pgagroal/pgagroal',
    skills: ['C', 'PostgreSQL', 'Networking'],
    position: 'Triage Team Member',
    highlight:
      'Made pgagroal reject misconfigured clusters at startup by detecting duplicate servers (via PostgreSQL system identifiers) and version mismatches, so bad configs fail fast instead of routing traffic to the wrong server.',
    prs: [
      { text: 'Detect duplicated and inconsistent servers', url: 'https://github.com/pgagroal/pgagroal/pull/826' },
      { text: 'Refactor pgagroal conf get output to decouple CLI and JSON', url: 'https://github.com/pgagroal/pgagroal/pull/847' },
      { text: 'Detect PostgreSQL version mismatches across servers', url: 'https://github.com/pgagroal/pgagroal/pull/855' },
    ],
  },
  {
    title: 'Checkstyle',
    logo: '/logos/checkstyle.webp',
    role: 'Static analysis for Java · 8k+ stars',
    repoUrl: 'https://github.com/checkstyle/checkstyle',
    skills: ['Java', 'Testing', 'Documentation'],
    prs: [
      { text: 'Designed and implemented new header validation check supporting multiple regex definitions', url: 'https://github.com/checkstyle/checkstyle/pull/16625' },
      { text: 'Enhanced documentation integrity by adding JUnit tests for parsing index.xml XDoc categories', url: 'https://github.com/checkstyle/checkstyle/pull/17132' },
      { text: 'Fixed PIT mutation suppression for JavadocTagInfo to improve mutation coverage accuracy', url: 'https://github.com/checkstyle/checkstyle/pull/16770' },
      { text: 'Killed surviving PIT mutations in CheckstyleAntTask (processFiles, processFile)', url: 'https://github.com/checkstyle/checkstyle/pull/16763' },
      { text: 'Refactored test utilities to use verifyWithInlineConfigParserAndLogger', url: 'https://github.com/checkstyle/checkstyle/pull/16698' },
    ],
  },
  {
    title: 'LLVM',
    logo: '/logos/llvm.webp',
    role: 'Compiler infrastructure · Clang, Swift, Rust',
    repoUrl: 'https://github.com/llvm/llvm-project',
    skills: ['C++', 'LLVM', 'libc'],
    prs: [
      { text: 'Refactored libc math functions (llogbf16, llogbf128) to header-only implementations', url: 'https://github.com/llvm/llvm-project/pull/178078' },
    ],
  },
]

export const MORE_PRS = {
  label: 'All my merged Checkstyle pull requests',
  url: 'https://github.com/checkstyle/checkstyle/pulls?q=author%3AAbdelrhmansersawy+is%3Amerged+',
}

export function allPullRequests(): PullRequest[] {
  return CONTRIBUTIONS.flatMap((c) => [
    ...(c.sections ?? []).flatMap((s) => s.prs),
    ...(c.prs ?? []),
  ])
}
