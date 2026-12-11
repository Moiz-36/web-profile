// Writing: one entry per post. The post itself lives in src/pages/writing/<slug>.astro.
// `project` links the post to a project in projects.ts (its card and page show "How it works").

export interface Post {
  slug: string;
  title: string;
  summary: string; // one line for the index and link previews
  date: string; // shown as written, e.g. "December 2026"
  readMinutes: number;
  project?: string; // slug in projects.ts
  tags: string[];
}

export const posts: Post[] = [
  {
    slug: 'how-erasure-proof-works',
    title: 'How Erasure Proof works',
    summary: 'Erasing one person from a RAG system, checking they are really gone, and proving it.',
    date: 'December 2026',
    readMinutes: 10,
    project: 'erasure-proof',
    tags: ['RAG', 'Privacy engineering'],
  },
  {
    slug: 'how-gradr-works',
    title: 'How Gradr works',
    summary: 'Reading a privacy policy the way an auditor would, with a model that checks meaning, not keywords.',
    date: 'December 2026',
    readMinutes: 5,
    project: 'gradr',
    tags: ['NLP', 'Compliance'],
  },
  {
    slug: 'how-founders-radar-works',
    title: "How Founder's Radar works",
    summary: 'Turning competitor page changes into a report a founder can trust, and catching the model when it makes things up.',
    date: 'December 2026',
    readMinutes: 5,
    project: 'founders-radar',
    tags: ['LLM pipelines', 'B2B'],
  },
  {
    slug: 'how-wandersafe-works',
    title: 'How WanderSafe works',
    summary: 'A travel app that would rather say "no data" than guess about safety.',
    date: 'December 2026',
    readMinutes: 4,
    project: 'wandersafe',
    tags: ['Full stack', 'Product'],
  },
];

export const postFor = (projectSlug: string) => posts.find((p) => p.project === projectSlug);
