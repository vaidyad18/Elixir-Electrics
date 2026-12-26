// Browser checks against the production build. Run `npm run build` first, then `npm run test:e2e`.
import { spawn, spawnSync } from 'node:child_process';
import { cpSync, existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { chromium } from 'playwright-core';

const axeSource = readFileSync(createRequire(import.meta.url).resolve('axe-core/axe.min.js'), 'utf8');
const base = 'http://localhost:4300';
const withEndpoint = 'http://localhost:4301';
const viewports = [[3840, 2160], [2560, 1440], [1920, 1080], [1440, 900], [1280, 800], [1024, 768], [820, 1180], [844, 390], [667, 375], [390, 844], [320, 640], [280, 653]];

// A second build with an enquiry endpoint, to exercise real submission in the browser.
const endpointDist = mkdtempSync(join(tmpdir(), 'elixir-e2e-'));
const build = spawnSync('npx', ['vite', 'build', '--outDir', endpointDist, '--emptyOutDir'], {
  env: { ...process.env, VITE_ENQUIRY_ENDPOINT: '/api/enquiry' }, encoding: 'utf8',
});
if (build.status) throw new Error(build.stderr);
cpSync(join(endpointDist, 'index.html'), join(endpointDist, '404.html'));

const servers = [['4300', 'dist'], ['4301', endpointDist]].map(([PORT, DIST]) =>
  spawn(process.execPath, ['scripts/serve.mjs'], { env: { ...process.env, PORT, DIST }, stdio: 'ignore' }));
const executablePath = process.env.CHROMIUM_PATH || ['/opt/pw-browsers/chromium'].find((p) => existsSync(p));
const browser = await chromium.launch(executablePath ? { executablePath } : { channel: 'chrome' });

const problems = [];
let passed = 0;
const check = (ok, name) => { if (ok) passed += 1; else problems.push(name); };

async function open(path, { width = 1440, height = 900, origin = base, ...options } = {}) {
  options.reducedMotion ??= 'no-preference';
  const context = await browser.newContext({ viewport: { width, height }, ...options });
  const page = await context.newPage();
  await page.route(/google\.com|wa\.me|facebook\.com/, (r) => r.fulfill({ status: 200, contentType: 'text/html', body: 'external' }));
  page.on('pageerror', (e) => problems.push(`${path}: page error ${e.message}`));
  page.on('console', (m) => {
    if (m.type() === 'error' && !/status of (404|500)/.test(m.text())) problems.push(`${path}: console ${m.text().slice(0, 200)}`);
  });
  const response = await page.goto(origin + path, { waitUntil: 'load' });
  return { page, response, close: () => context.close() };
}

/** Overlays animate out, so wait for them instead of sampling once. */
const hidden = (locator) => locator.waitFor({ state: 'hidden', timeout: 3000 }).then(() => true, () => false);

const fillEnquiry = async (scope) => {
  await scope.getByLabel('Full name').fill('Test Buyer');
  await scope.getByLabel('Phone').fill('+91 98765 43210');
  await scope.getByLabel('Email').fill('buyer@example.com');
  await scope.locator('textarea').fill('Quote for 500 units');
};

const paths = [...readFileSync('dist/sitemap.xml', 'utf8').matchAll(/<loc>https?:\/\/[^/]+([^<]*)<\/loc>/g)].map((m) => m[1] || '/')
  .concat('/privacy-policy', '/terms-and-conditions');

const tests = {
  async 'pages, links, images, headings and accessibility'() {
    const internal = new Set();
    const queue = [...paths, '/missing-page'];
    const worker = async () => {
      for (let path = queue.shift(); path; path = queue.shift()) {
        const { page, response, close } = await open(path, { reducedMotion: 'reduce' });
        check(response.status() === (path === '/missing-page' ? 404 : 200), `${path} status ${response.status()}`);
        const info = await page.evaluate(async () => {
          document.querySelectorAll('img').forEach((i) => { i.loading = 'eager'; });
          await Promise.all([...document.images].map((i) => i.decode().catch(() => {})));
          return {
            h1: document.querySelectorAll('h1').length,
            titles: document.querySelectorAll('title').length,
            broken: [...document.images].filter((i) => !i.naturalWidth).map((i) => i.src),
            links: [...document.querySelectorAll('a')].map((a) => a.getAttribute('href')),
            json: [...document.querySelectorAll('script[type="application/ld+json"]')].every((s) => JSON.parse(s.textContent)),
          };
        });
        check(info.h1 === 1 && info.titles === 1, `${path} has ${info.h1} h1 and ${info.titles} title`);
        check(!info.broken.length, `${path} broken images ${info.broken}`);
        check(info.json, `${path} structured data`);
        for (const href of info.links) {
          check(href && href !== '#', `${path} has an empty link`);
          if (href?.startsWith('/')) internal.add(href);
        }
        await page.evaluate(axeSource);
        const violations = await page.evaluate(async () =>
          (await window.axe.run(document, { iframes: false })).violations.map((v) => `${v.id} (${v.nodes.length}): ${v.nodes[0].html.slice(0, 140)}`));
        check(!violations.length, `${path} axe: ${violations.join('; ')}`);
        await close();
      }
    };
    await Promise.all(Array.from({ length: 4 }, worker));
    for (const href of internal) check((await fetch(base + href)).status === 200, `dead link ${href}`);
  },

  async 'no overflow at any viewport'() {
    const queue = [...viewports];
    const worker = async () => {
      for (let size = queue.shift(); size; size = queue.shift()) {
        const [width, height] = size;
        const { page, close } = await open('/', { width, height });
        for (const path of ['/', '/about', '/categories', '/products', '/products/63a-automatic-four-pole-rccb', '/distributorship', '/price-list', '/contact']) {
          if (path !== '/') await page.goto(base + path);
          const over = await page.evaluate(() => {
            const w = document.documentElement.clientWidth;
            const clipped = [...document.querySelectorAll('h1,h2,h3,a,button,dd,label,li img,.device-row img')].filter((e) => {
              const r = e.getBoundingClientRect();
              return r.width > 1 && !e.closest('[data-scroller], [aria-hidden=true]') && e.checkVisibility() && (r.right > w + 1 || r.left < -1);
            }).map((e) => (e.textContent || e.alt).slice(0, 30));
            const squashed = [...document.querySelectorAll('.device-row img')].filter((e) => Math.abs(e.clientWidth / e.clientHeight - e.naturalWidth / e.naturalHeight) > 0.02);
            clipped.push(...squashed.map((e) => `distorted ${e.alt}`));
            return { scroll: document.documentElement.scrollWidth - w, clipped };
          });
          check(over.scroll <= 0 && !over.clipped.length, `${path} at ${width}px overflows ${over.scroll}px ${over.clipped}`);
        }
        await close();
      }
    };
    await Promise.all([worker(), worker(), worker(), worker()]);
  },

  async 'legacy redirects'() {
    for (const [from, to] of Object.entries(JSON.parse(readFileSync('src/routes/legacy.json', 'utf8')))) {
      const r = await fetch(base + from, { redirect: 'manual' });
      check(r.status === 301 && r.headers.get('location') === to, `redirect ${from}`);
    }
  },

  async 'desktop navigation, menu and search'() {
    const { page, close } = await open('/');
    const nav = page.getByRole('navigation', { name: 'Main' });
    const trigger = nav.getByRole('button', { name: 'Products' });
    await trigger.click();
    const panel = page.locator('#products-panel');
    check(await panel.isVisible(), 'products menu opens');
    check((await panel.getByRole('link').count()) === 17, 'products menu lists 8 products, 7 categories and 2 indexes');
    await page.keyboard.press('Escape');
    check(!(await panel.isVisible()) && (await trigger.evaluate((e) => e === document.activeElement)), 'Escape closes menu and returns focus');
    await trigger.click();
    await panel.getByRole('link', { name: 'Isolator Four Pole' }).click();
    await page.waitForURL('**/products/isolator-four-pole');
    await page.getByRole('heading', { level: 1, name: 'Isolator Four Pole' }).waitFor();
    check(await hidden(panel), 'menu closes on navigation');
    check((await page.title()).startsWith('Isolator Four Pole') && (await page.locator('link[rel=canonical]').getAttribute('href')).endsWith('/products/isolator-four-pole'), 'head updates on navigation');
    for (const [label, path] of [['Home', '/'], ['About us', '/about'], ['Price list', '/price-list'], ['Distributorship', '/distributorship'], ['Contact us', '/contact']]) {
      await nav.getByRole('link', { name: label }).click();
      await page.waitForURL(base + path);
      // The address changes just before React commits the new page, so wait for the state itself.
      const active = nav.locator('[aria-current=page]');
      const settled = await active.filter({ hasText: label }).waitFor({ timeout: 3000 }).then(() => true, () => false);
      check(settled && (await active.count()) === 1, `active state for ${label}`);
    }
    await page.getByRole('button', { name: 'Search products' }).click();
    await page.keyboard.type('rccb');
    await page.keyboard.press('Enter');
    await page.waitForURL('**/products?q=rccb');
    const found = await page.getByText('2 products matching').waitFor({ timeout: 3000 }).then(() => true, () => false);
    check(found, 'search finds two RCCBs');
    await close();
  },

  async 'mobile drawer and action bar'() {
    const { page, close } = await open('/', { width: 390, height: 844 });
    await page.getByRole('button', { name: 'Open menu' }).click();
    const drawer = page.getByRole('dialog', { name: 'Menu' });
    check(await drawer.isVisible(), 'drawer opens');
    await drawer.getByText('Products', { exact: true }).click();
    await drawer.getByRole('link', { name: 'Modular MCB' }).click();
    await page.waitForURL('**/categories/modular-mcb');
    check(await hidden(drawer), 'drawer closes on navigation');
    const bar = page.getByRole('group', { name: 'Quick contact' });
    check((await bar.getByRole('link', { name: 'Call' }).getAttribute('href')) === 'tel:+919891662570', 'call link');
    await bar.getByRole('button', { name: 'Enquire' }).click();
    check(await page.getByRole('dialog', { name: 'Send enquiry' }).isVisible(), 'enquire opens the form');
    await close();
  },

  async 'hero ranges'() {
    const { page, close } = await open('/');
    for (const [name, count] of [['Isolator', 2], ['Changeover', 2], ['RCCB', 2], ['MCB', 4]]) {
      await page.getByRole('tab', { name, exact: true }).click();
      check((await page.locator('#range-panel img').count()) === count, `${name} shows ${count} devices`);
    }
    await page.keyboard.press('ArrowRight');
    check((await page.getByRole('tab', { name: 'Isolator' }).getAttribute('aria-selected')) === 'true', 'arrow keys change range');
    await close();
  },

  async 'category filter and empty state'() {
    const { page, close } = await open('/products');
    const grid = page.locator('main ul h3');
    for (const [name, count] of [['Changeover', 1], ['DP C32A With Enclosure', 1], ['Modular MCB', 2], ['Isolator', 1], ['Double Pole Enclosure With MCB', 2], ['MCB Changeover Switch', 3], ['Electrical Circuit Breaker', 2], ['All products', 8]]) {
      await page.getByRole('group', { name: 'Filter by category' }).getByRole('button', { name, exact: true }).click();
      const settled = await page.waitForFunction((n) => document.querySelectorAll('main ul h3').length === n, count, { timeout: 3000 }).then(() => true, () => false);
      check(settled, `filter ${name} shows ${count}`);
    }
    await page.goto(`${base}/products?q=transformer`);
    check(await page.getByText('No products match').isVisible(), 'empty state');
    await page.getByRole('button', { name: 'Show all products' }).click();
    await grid.nth(7).waitFor();
    check((await grid.count()) === 8, 'empty state recovers');
    await close();
  },

  async 'product enquiry without an endpoint'() {
    for (const path of paths.filter((p) => /^\/products\//.test(p))) {
      const { page, close } = await open(path);
      const name = await page.locator('h1').textContent();
      await page.getByRole('button', { name: 'Send enquiry', exact: true }).click();
      const dialog = page.getByRole('dialog', { name: 'Send enquiry' });
      check((await dialog.getByLabel('Product').inputValue()) === name, `${path} product is filled in`);
      await fillEnquiry(dialog);
      await dialog.getByRole('button', { name: 'Submit enquiry' }).click();
      check(await dialog.getByText('not sent yet').isVisible(), `${path} is honest about sending`);
      const href = await dialog.getByRole('link', { name: 'Send on WhatsApp' }).getAttribute('href');
      check(new URL(href).searchParams.get('text').includes(`Product: ${name}`), `${path} WhatsApp message`);
      await page.keyboard.press('Escape');
      check(await hidden(dialog), `${path} dialog closes`);
      await close();
    }
    const { page, close } = await open('/products/electric-mcb-changeover');
    await page.getByRole('button', { name: /Show photograph.*two pole/ }).click();
    check((await page.locator('main dl').filter({ hasText: 'Marked rating' }).textContent()).includes('63 A'), 'gallery updates markings');
    await close();
  },

  async 'gallery, lightbox and price list picker'() {
    const { page, close } = await open('/products/electric-mcb-changeover');
    await page.getByRole('button', { name: 'Enlarge photograph' }).click();
    const box = page.getByRole('dialog', { name: /Enlarged photograph/ });
    check(await box.isVisible(), 'lightbox opens');
    await page.keyboard.press('ArrowRight');
    check(await box.getByText('two pole').waitFor({ timeout: 3000 }).then(() => true, () => false), 'arrow key changes the enlarged photograph');
    await page.keyboard.press('Escape');
    check(await hidden(box), 'lightbox closes');
    await page.goto(`${base}/price-list`);
    const product = page.locator('main form').getByLabel('Product', { exact: true });
    await page.getByRole('button', { name: 'Isolator Four Pole' }).click();
    await page.getByRole('button', { name: 'MCB Single Modular Pole' }).click();
    check((await product.inputValue()) === 'Isolator Four Pole, MCB Single Modular Pole', 'picker fills in the product field');
    await page.getByRole('button', { name: 'Isolator Four Pole' }).click();
    check((await product.inputValue()) === 'MCB Single Modular Pole', 'picker removes a product');
    await close();
  },

  async 'product rail'() {
    const { page, close } = await open('/');
    const rail = page.locator('.product-rail');
    const next = page.getByRole('button', { name: 'Next products' });
    const previous = page.getByRole('button', { name: 'Previous products' });
    await next.scrollIntoViewIfNeeded();
    const box = await rail.boundingBox();
    check(box.x === 0 && box.width === 1440, 'rail runs edge to edge');
    check((await previous.boundingBox()).x < 100 && (await next.boundingBox()).x > 1300, 'one button on each side');
    const reaches = (test, arg) => page.waitForFunction(test, arg, { timeout: 4000 }).then(() => true, () => false);
    await next.click();
    check(await reaches(() => document.querySelector('.product-rail').scrollLeft === 360), 'next moves one product');
    await previous.click();
    check(await reaches(() => document.querySelector('.product-rail').scrollLeft === 0), 'previous moves back');
    await previous.click();
    check(await reaches(() => { const r = document.querySelector('.product-rail'); return r.scrollLeft >= r.scrollWidth - r.clientWidth - 1; }), 'previous wraps to the last product');
    await next.click();
    check(await reaches(() => document.querySelector('.product-rail').scrollLeft === 0), 'next wraps to the first product');
    await close();
  },

  async 'homepage sections fit one screen'() {
    for (const [width, height] of [[1024, 768], [1280, 720], [1366, 768], [1440, 900], [1920, 1080], [2560, 1440], [3440, 1440], [3840, 2160]]) {
      const { page, close } = await open('/', { width, height, reducedMotion: 'reduce' });
      const tall = await page.evaluate(() => [...document.querySelectorAll('main > section, footer > section, footer > div')]
        .map((e) => [e.querySelector('h1,h2,dt')?.textContent, Math.round(e.getBoundingClientRect().height)])
        .filter(([, h]) => h > window.innerHeight - 80));
      check(!tall.length, `sections taller than the screen at ${width}x${height}: ${tall}`);
      await close();
    }
  },

  async 'back to top'() {
    for (const [width, height] of [[1440, 900], [390, 844]]) {
      for (const selector of ['.to-top', 'footer a[href="#top"]']) {
        const { page, close } = await open('/about', { width, height });
        for (const attempt of ['first', 'second']) {
          await page.evaluate(() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'instant' }));
          await page.locator(selector).click();
          const arrived = await page.waitForFunction(() => window.scrollY === 0, null, { timeout: 4000 }).then(() => true, () => false);
          check(arrived, `${selector} returns to the top at ${width}px, ${attempt} click`);
        }
        await close();
      }
    }
  },

  async 'reveals finish, nothing stays hidden, no layout shift'() {
    for (const [width, height] of [[1440, 900], [390, 844]]) {
      const { page, close } = await open('/', { width, height });
      await page.evaluate(() => {
        window.shift = 0;
        new PerformanceObserver((l) => l.getEntries().forEach((e) => { if (!e.hadRecentInput) window.shift += e.value; })).observe({ type: 'layout-shift', buffered: true });
      });
      for (const path of ['/', '/about', '/categories', '/products', '/products/mcb-modular-double-pole', '/distributorship', '/price-list', '/contact']) {
        if (path !== '/') {
          await page.evaluate((p) => { history.pushState({}, '', p); dispatchEvent(new PopStateEvent('popstate')); }, path);
          await page.waitForTimeout(700);
        }
        const steps = await page.evaluate(() => Math.ceil(document.documentElement.scrollHeight / 500));
        const before = await page.evaluate(() => window.shift);
        for (let i = 0; i <= steps; i += 1) { await page.evaluate((y) => window.scrollTo({ top: y, behavior: 'instant' }), i * 500); await page.waitForTimeout(35); }
        await page.waitForTimeout(300);
        const state = await page.evaluate(() => ({
          waiting: [...document.querySelectorAll('[data-reveal=wait]')].filter((e) => e.checkVisibility()).map((e) => e.textContent.slice(0, 30)),
          shift: window.shift,
        }));
        check(!state.waiting.length, `${path} at ${width}px left hidden: ${state.waiting}`);
        check(state.shift - before < 0.05, `${path} at ${width}px shifts ${state.shift - before}`);
      }
      await close();
    }
  },

  async 'reduced motion and no JavaScript'() {
    const calm = await open('/', { reducedMotion: 'reduce' });
    check((await calm.page.locator('[data-reveal]').count()) === 0, 'reduced motion leaves reveals off');
    const quiet = await calm.page.waitForFunction(() => document.getAnimations().every((a) => a.playState !== 'running'), null, { timeout: 2000 }).then(() => true, () => false);
    check(quiet, 'reduced motion runs no animations');
    await calm.close();
    for (const path of ['/', '/about', '/products']) {
      const plain = await open(path, { javaScriptEnabled: false });
      const html = await plain.page.content();
      check(!html.includes('data-reveal'), `${path} hides nothing without JavaScript`);
      await plain.close();
    }
  },

  async 'every form posts to a configured endpoint'() {
    const posts = [];
    let status = 200;
    const visit = async (path) => {
      const opened = await open(path, { origin: withEndpoint });
      await opened.page.route('**/api/enquiry', async (r) => { posts.push(r.request().postDataBuffer().toString('latin1')); await r.fulfill({ status, json: {} }); });
      return opened;
    };
    const contact = await visit('/contact');
    const form = contact.page.locator('main form');
    await fillEnquiry(form);
    await form.getByLabel('Subject').fill('Bulk order');
    status = 500;
    await form.getByRole('button', { name: 'Submit' }).click();
    check(await contact.page.getByText('Your enquiry was not sent').waitFor().then(() => true), 'server error is reported');
    status = 200;
    await form.getByRole('button', { name: 'Submit' }).click();
    check(await contact.page.getByText('Enquiry sent').waitFor().then(() => true), 'retry succeeds');
    check(posts.length === 2 && posts[1].includes('Bulk order'), 'contact payload');
    await contact.close();

    const join_ = await visit('/distributorship');
    const f = join_.page.locator('main form');
    await fillEnquiry(f);
    for (const [label, value] of [['City', 'Jaipur'], ['State', 'Rajasthan'], ['Years in trade', '12']]) await f.getByLabel(label).fill(value);
    await f.getByRole('button', { name: 'Join us' }).click();
    check(await f.getByText('Choose a file to attach.').isVisible(), 'brochure is required');
    await f.getByLabel('Category').selectOption('Electronics');
    await f.getByLabel('Brochure').setInputFiles({ name: 'brochure.pdf', mimeType: 'application/pdf', buffer: Buffer.from('%PDF-1.4 test') });
    await f.getByRole('button', { name: 'Join us' }).click();
    await join_.page.getByText('Enquiry sent').waitFor();
    check(posts[2].includes('brochure.pdf') && posts[2].includes('Rajasthan'), 'distributor payload with file');
    await join_.close();

    const home = await visit('/');
    const quick = home.page.locator('footer form');
    await fillEnquiry(quick);
    await quick.getByRole('button', { name: 'Get a free quote' }).click();
    await home.page.getByText('Enquiry sent').waitFor();
    check(posts.length === 4, 'quick enquiry posts');
    await home.close();
  },
};

const watchdog = setTimeout(() => { console.error('Timed out'); process.exit(1); }, 120_000);
try {
  for (let i = 0; i < 50; i += 1) {
    try { await Promise.all([fetch(base), fetch(withEndpoint)]); break; } catch { await new Promise((r) => setTimeout(r, 100)); }
  }
  await Promise.all(Object.entries(tests).map(async ([name, run]) => {
    try { await run(); } catch (e) { problems.push(`${name}: ${e.message.split('\n').slice(0, 3).join(' ')}`); }
  }));
} finally {
  clearTimeout(watchdog);
  await browser.close();
  servers.forEach((s) => s.kill());
  rmSync(endpointDist, { recursive: true });
}
console.log(`${passed} checks passed, ${problems.length} failed`);
[...new Set(problems)].forEach((p) => console.log(`  ${p}`));
process.exit(problems.length ? 1 : 0);
