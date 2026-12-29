// All project content lives here. Add a new project by adding one object;
// the home page card and its own page at /projects/<slug> are built from it.

export type Status = 'building' | 'demo' | 'shipped';

// `hit` marks personal data that is still there, `ok` marks where it was removed
export interface ExcerptLine {
  text: string;
  mark?: string;
  kind?: 'hit' | 'ok';
  after?: string;
}

export interface Project {
  slug: string;
  name: string;
  status: Status;
  when: string;
  summary: string; // one or two sentences for the home page card
  problem: string;
  built: string[];
  results: string[];
  stack: string[];
  demo?: string;
  github: string;
  video?: string; // screen recording in public/videos
  poster?: string; // still frame shown before the video plays, also the link preview image
  videoSize?: [number, number]; // width and height, so the page does not jump while loading
  excerpt?: { title: string; command: string; lines: ExcerptLine[] }[]; // terminal text shown on phones instead of the video
  videoCaption?: string;
}

export const projects: Project[] = [
  {
    slug: 'erasure-proof',
    name: 'Erasure Proof',
    status: 'shipped',
    when: 'November – December 2026',
    summary:
      "When a person asks a company to delete their data, it also has to leave the company's RAG system. Erasure Proof finds every trace, erases it and writes a tamper-evident deletion report that proves it.",
    problem:
      "Under GDPR Article 17, a person can ask a company to erase their data. In a RAG system that data is spread across the vector database, the source files, the query log and cached answers, and a delete by customer ID misses most of it.",
    built: [
      'An open-source Python library and command line tool that finds one person\'s data across a RAG system, erases it and proves the deletion.',
      'It recognises phone numbers and IBANs however they are written, even in German or English words, and asks a person when a hit could belong to somebody else.',
      'A tamper-evident deletion report that can be checked later with a verify command.',
      'Runs fully locally, so no personal data goes to third parties.',
    ],
    results: [
      "On 2,000 synthetic documents and 50 erasure requests, a delete by customer ID left 89% of a person's appearances stored. Erasure Proof left 17% on its own and 1% after a human review, assuming a perfect reviewer.",
      'A keyword delete removed 31 of 33 records of other people with the same name. Erasure Proof touched none outside the answer cache, where a dropped entry only costs a cache miss.',
      '818 automated tests, including end-to-end runs against a Qdrant server.',
      'Finished and open source on GitHub under the MIT licence.',
    ],
    stack: ['Python', 'Qdrant', 'sentence-transformers', 'Ollama', 'Typer', 'pytest', 'Docker'],
    github: 'https://github.com/Moiz-36/erasure-proof',
    video: '/videos/erasure-proof.mp4',
    poster: '/videos/erasure-proof.jpg',
    videoSize: [856, 508],
    excerpt: [
      {
        title: 'Before',
        command: 'erasure-proof ask "Whose parcel arrived broken?" --no-answer --k 4',
        lines: [
          { text: '', mark: 'Fred Hernandez, fred.hernandez@example.net', kind: 'hit', after: ': my parcel arrived broken.' },
          { text: 'Broken parcel, refund 40 EUR to ', mark: 'DE67/3562/0000/0012/3456/78', kind: 'hit', after: '.' },
        ],
      },
      {
        title: 'After erasing Fred',
        command: 'erasure-proof ask "Whose parcel arrived broken?" --no-answer --k 4',
        lines: [
          { text: 'Broken parcel: call ', mark: '[PHONE]', kind: 'ok', after: '.' },
          { text: 'Broken parcel, refund 40 EUR to ', mark: '[IBAN]', kind: 'ok', after: '.' },
        ],
      },
    ],
    videoCaption: 'Command-line output for an invented company, with only the waiting cut: ask about Fred, erase him, ask again, then check the deletion report.',
  },
  {
    slug: 'gradr',
    name: 'Gradr',
    status: 'shipped',
    when: 'July 2026',
    summary:
      "Scores a website's privacy policy against 47 GDPR requirements and shows the exact passage behind each verdict. There is a small preview of it further down the home page.",
    problem:
      'Privacy policies are long, and checking one by hand against every GDPR requirement takes hours. Most small companies never do it.',
    built: [
      'Turned 47 GDPR requirements across 7 categories into automated checks with an overall score.',
      'Finds the policy from a homepage, checks it sentence by sentence and shows the exact passage behind each verdict.',
      'Deletes each uploaded policy\'s index after the check.',
    ],
    results: [
      'Shipped as a Docker container on Google Cloud Run.',
      'Hardened after four review passes: the link reader only fetches public addresses, every upload has a size limit, and a lost check tells the user instead of spinning forever.',
      '51 automated tests, including browser tests of a full check.',
    ],
    stack: ['Python', 'Flask', 'ChromaDB', 'pytest', 'Docker', 'Google Cloud Run'],
    demo: 'https://gdpr-compliance-checker-618337916902.us-central1.run.app',
    video: '/videos/gradr.mp4',
    poster: '/videos/gradr.jpg',
    videoSize: [1280, 720],
    videoCaption: "Recorded on the live app: Gradr finds the privacy policy from Basecamp's homepage, checks it against 47 requirements and shows the evidence for one finding (waiting cut).",
    github: 'https://github.com/Moiz-36/compliance_scorer',
  },
  {
    slug: 'founders-radar',
    name: "Founder's Radar",
    status: 'shipped',
    when: 'April 2026',
    summary:
      "An AI pipeline that watches a startup's market (competitor changes, hiring signals and news) and turns it into a written report. A validator checks every model claim against the data before it is trusted.",
    problem:
      'Founders need to know what their competitors are doing, but tracking websites, job posts and news by hand does not scale.',
    built: [
      "An AI market-intelligence pipeline that tracks a startup's competitive landscape and delivers a written report with charts.",
      'A validator that checks every large language model claim against the actual data before it is trusted, and logs failures instead of dropping them.',
      'Market data next to the signals: plan prices, funding rounds and stock charts for public companies.',
      'A chat that answers questions about a company or a report from its collected data.',
      'A read-only demo account with invented companies, so anyone can look around without signing up.',
    ],
    results: [
      'Found and fixed an access-control gap (Supabase Row Level Security) that made customer reports world-readable.',
      '338 backend tests, plus frontend and browser tests, run on every push.',
    ],
    stack: ['Python', 'FastAPI', 'Supabase', 'Next.js', 'Google Cloud Run'],
    demo: 'https://founders-radar-mmoizmaredia-7856.vercel.app',
    video: '/videos/founders-radar.mp4',
    poster: '/videos/founders-radar.jpg',
    videoSize: [1280, 720],
    videoCaption: 'Recorded in the live demo with invented companies: the dashboard, plan prices and funding, a report with the raw change behind a signal, and the widget wall (loading cut).',
    github: 'https://github.com/Moiz-36/Founders-Radar',
  },
  {
    slug: 'wandersafe',
    name: 'WanderSafe',
    status: 'shipped',
    when: 'Personal project',
    summary:
      'A travel companion for solo trips: trip planning, live safety data from official travel advisories, an AI travel assistant and expense splitting.',
    problem:
      'Solo travellers check safety advisories, plan routes and split costs in different apps. WanderSafe puts them in one place.',
    built: [
      'Built it alone, from database to interface.',
      'Trip planning with live safety data and official government travel advisories.',
      'An AI travel assistant and expense splitting.',
    ],
    results: ['Deployed on Render with a PostgreSQL database on Supabase.'],
    stack: ['React', 'TypeScript', 'FastAPI', 'PostgreSQL'],
    demo: 'https://wandersafe-gf7l.onrender.com',
    github: 'https://github.com/Moiz-36/WanderSafe',
    video: '/videos/wandersafe.mp4',
    poster: '/videos/wandersafe.jpg',
    videoSize: [1280, 642],
    videoCaption: 'Recorded on the live app: the public landing page. Free hosting, so the first visit can take up to a minute to wake up.',
  },
];

export const more = [
  { name: 'World Cup 2026 predictions', url: 'https://github.com/Moiz-36/WorldCup_2026' },
  { name: 'F1 predictor', url: 'https://github.com/Moiz-36/F1-Predictor-Engine' },
  { name: '3D watch viewer', url: 'https://github.com/Moiz-36/3D-Watch' },
  { name: 'Expedia Looker dashboard', url: 'https://github.com/Moiz-36/expedia-data-dashboard-looker' },
];

export const site = {
  name: 'Moiz Mansoor',
  email: 'mmoizmaredia@gmail.com',
  github: 'https://github.com/Moiz-36',
  linkedin: 'https://www.linkedin.com/in/moiz-mansoor-489b232b7',
  behance: 'https://www.behance.net/moizmansoor7',
  cv: '/Moiz_Mansoor_CV.pdf',
  // Short bio at the top of the home page
  bio: 'I study Computer Science at SRH University Berlin and build AI tools that check their own work, mostly in Python. Before moving to Berlin I led a small media team in Karachi with two friends. Outside of code I do photography and video.',
};
