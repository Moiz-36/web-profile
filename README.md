# Moiz Mansoor – personal website

Built with [Astro](https://astro.build). Static site, no backend needed.

## Run it locally

```bash
npm install
npm run dev        # opens http://localhost:4321
```

## Where to change things

| What | File |
| --- | --- |
| Projects (text, stack, links, status) | `src/data/projects.ts` |
| Email, GitHub, LinkedIn, Behance, CV path | `site` in `src/data/projects.ts` |
| Home page sections and "Also" text | `src/pages/index.astro` |
| Project page layout | `src/pages/projects/[slug].astro` |
| Gradr preview box | `src/components/Checker.astro` |
| Colours, fonts, shortcuts, easter egg | `src/layouts/Base.astro` |
| CV | replace `public/Moiz_Mansoor_CV.pdf` (keep the name) |
| Your domain | `site` in `astro.config.mjs` |

Adding a project: add one object to `projects` in `src/data/projects.ts`.
The home page card and its page at `/projects/<slug>` are created automatically.

## Deploy on Vercel

1. Create a new GitHub repository and push this folder to it.
2. Go to vercel.com, sign in with GitHub, click **Add New → Project** and pick the repository.
3. Vercel detects Astro. Leave the settings as they are and click **Deploy**.
4. To use your own domain: Project → Settings → Domains → add it, then follow the DNS steps Vercel shows.
5. Update `site` in `astro.config.mjs` to the domain and push.

Every push to `main` deploys again automatically.

## Still to do

- Replace the illustrative Erasure Proof terminal session with real CLI output (`src/data/projects.ts`, `terminal`).
- Connect the Gradr box to the real Gradr API (`src/components/Checker.astro`, the `run()` function).
- Move Erasure Proof from `building` to `shipped` after the January 2027 release.
