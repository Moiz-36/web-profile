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
| Bio, email, GitHub, LinkedIn, Behance, CV path | `site` in `src/data/projects.ts` |
| Home page sections and "Also" text | `src/pages/index.astro` |
| Project page layout | `src/pages/projects/[slug].astro` |
| Gradr preview box | `src/components/Checker.astro` |
| Video player and the terminal text phones see | `src/components/Recording.astro`, `excerpt` in `src/data/projects.ts` |
| Colours, fonts, spacing | `src/styles/tokens.css` |
| Shortcuts, theme switch, link previews | `src/layouts/Base.astro` |
| Penalty game | `src/components/Penalty.astro` |
| CV | replace `public/Moiz_Mansoor_CV.pdf` (keep the name) |
| Your domain | `site` in `astro.config.mjs` |

Adding a project: add one object to `projects` in `src/data/projects.ts`.
The home page card and its page at `/projects/<slug>` are created automatically.

## Check it before it goes live

```bash
npm run build
npm test           # needs Google Chrome
```

The test opens every page at phone and desktop size, in light and dark mode. It checks side margins, sideways
scrolling, contrast and other accessibility rules, internal links, and that no page loads anything from another
server. GitHub runs it on every push (`.github/workflows/check.yml`).

## Deploy on Vercel

1. Create a new GitHub repository and push this folder to it.
2. Go to vercel.com, sign in with GitHub, click **Add New → Project** and pick the repository.
3. Vercel detects Astro. Leave the settings as they are and click **Deploy**.
4. To use your own domain: Project → Settings → Domains → add it, then follow the DNS steps Vercel shows.
5. Update `site` in `astro.config.mjs` to the domain and push.

Every push to `main` deploys again automatically.

## Still to do

- Connect the Gradr box to the real Gradr API (`src/components/Checker.astro`, the `run()` function).

