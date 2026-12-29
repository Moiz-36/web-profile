// Opens every built page at phone and desktop size, in light and dark mode, and fails on layout,
// accessibility and link problems. Run `npm run build` first.
import { createServer } from 'node:http';
import { readFile, readdir } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { extname, join } from 'node:path';
import { chromium } from 'playwright-core';

const dist = new URL('../dist/', import.meta.url).pathname;
const axe = await readFile(createRequire(import.meta.url).resolve('axe-core/axe.min.js'), 'utf8');
const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.xml': 'application/xml' };

const files = (await readdir(dist, { recursive: true })).map((f) => f.replaceAll('\\', '/'));
const has = (path) => files.includes(path.slice(1)) || files.includes(join(path.slice(1), 'index.html'));
const pages = files.filter((f) => f.endsWith('.html')).map((f) => '/' + f.replace(/\/?index\.html$/, ''));

const server = createServer(async (req, res) => {
  const path = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  const file = files.includes(path.slice(1)) && extname(path) ? path : join(path, 'index.html');
  try {
    const body = await readFile(join(dist, file));
    res.writeHead(200, { 'Content-Type': types[extname(file)] ?? 'application/octet-stream' }).end(body);
  } catch {
    res.writeHead(404).end();
  }
});
await new Promise((done) => server.listen(0, '127.0.0.1', done));
const origin = `http://127.0.0.1:${server.address().port}`;

const problems = [];
const browser = await chromium.launch({ channel: 'chrome' });

const check = async (size, colorScheme) => {
  const phone = size.width < 600;
  const context = await browser.newContext({ viewport: size, colorScheme, isMobile: phone, hasTouch: phone });
  await context.route('**/*', (route) => {
    const url = route.request().url();
    if (url.startsWith(origin) || url.startsWith('data:')) return route.continue();
    problems.push(`loads from another server: ${url}`);
    return route.abort();
  });
  for (const path of pages) {
    const page = await context.newPage();
    const where = `${path} (${size.width}px, ${colorScheme})`;
    page.on('pageerror', (e) => problems.push(`${where}: script error: ${e.message}`));
    await page.goto(origin + path);
    await page.evaluate(() => document.fonts.ready);
    await page.evaluate(axe);
    const found = await page.evaluate(async () => {
      const out = [];
      if (document.documentElement.scrollWidth > innerWidth) out.push('page scrolls sideways');
      const left = document.querySelector('h1').getBoundingClientRect().left;
      if (left < 16) out.push(`heading is ${left}px from the screen edge`);
      const result = await window.axe.run(document, { runOnly: ['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa', 'best-practice'] });
      for (const v of result.violations) out.push(`${v.id}: ${v.nodes.slice(0, 3).map((n) => n.target).join(', ')}`);
      return { out, links: [...document.querySelectorAll('a[href]')].map((a) => a.href) };
    });
    found.out.forEach((p) => problems.push(`${where}: ${p}`));
    for (const link of found.links) {
      const url = new URL(link);
      if (url.origin === origin && !has(url.pathname)) problems.push(`${where}: broken link ${url.pathname}`);
    }
    await page.close();
  }
  await context.close();
};

try {
  const sizes = [{ width: 375, height: 812 }, { width: 1280, height: 800 }];
  await Promise.all(sizes.flatMap((s) => ['light', 'dark'].map((c) => check(s, c))));
} finally {
  await browser.close();
  server.close();
}

if (problems.length) {
  console.error([...new Set(problems)].join('\n'));
  process.exit(1);
}
console.log(`${pages.length} pages passed at 2 sizes in light and dark mode.`);
