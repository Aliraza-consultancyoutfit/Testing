export const profile = {
  name: 'Ali Raza',
  title: 'Product Engineer',
  intro:
    'I design and build end-to-end web products — from the data model to the last pixel. I care about fast iteration, resilient systems, and interfaces that feel obvious.',
  email: 'ali.raza@example.com',
  location: 'Remote · GMT+5',
}

export const skills: { name: string; level: number }[] = [
  { name: 'TypeScript & React', level: 95 },
  { name: 'Next.js & Node.js', level: 90 },
  { name: 'System & API Design', level: 85 },
  { name: 'Databases (SQL / NoSQL)', level: 80 },
  { name: 'UI / UX & Design Systems', level: 82 },
  { name: 'DevOps & Docker', level: 75 },
]

export const projects: {
  title: string
  category: string
  description: string
  stack: string[]
}[] = [
  {
    title: 'Atlas Analytics',
    category: 'Data Platform',
    description:
      'A real-time analytics dashboard processing millions of events per day with sub-second query latency and shareable, embeddable reports.',
    stack: ['Next.js', 'ClickHouse', 'WebSockets'],
  },
  {
    title: 'Loop Commerce',
    category: 'E-commerce',
    description:
      'Headless storefront and checkout with a custom cart engine, driving a 24% lift in conversion through faster page loads and cleaner UX.',
    stack: ['React', 'Stripe', 'Edge Functions'],
  },
  {
    title: 'Signal Ops',
    category: 'Internal Tooling',
    description:
      'An incident-response console that unifies alerts, runbooks, and on-call schedules into one calm, keyboard-first interface.',
    stack: ['TypeScript', 'PostgreSQL', 'Docker'],
  },
]
