/* global console, process, URL, window, document, getComputedStyle, innerHeight, requestAnimationFrame, PerformanceObserver */
/**
 * Scroll test of the app cards. Run after `npm run build`:  npm run check:scroll
 *
 * Every card must be visible at any scroll speed. On the home and Projects pages (uk + en, phone + desktop) it checks:
 *  - a jump deep into the page and a fast fling never leave a blank card on screen
 *  - after a full scroll the number of visible cards with a loaded icon equals the number in src/data/apps.js
 *  - no layout shift; switching the language and going Back keep the scroll position; filters show the right count
 *  - cards are visible without IntersectionObserver and with prefers-reduced-motion
 *
 * Live site: SITE_URL=https://zorya-tech-studio.github.io npm run check:scroll (after a deploy).
 */
import { existsSync, readFileSync } from 'fs'
import { NO_CHROMIUM, launchChromium, serveDist } from './browser.mjs'
import { apps } from '../src/data/apps.js'

const LIVE = process.env.SITE_URL?.replace(/\/$/, '')
const DIST = process.env.DIST || 'dist'
if (!LIVE && !existsSync(`${DIST}/index.html`)) {
  console.error('check-scroll: dist/ not built — run `npm run build` first')
  process.exit(1)
}
const HOME_LIMIT = Number(
  readFileSync('src/components/AppsSection.vue', 'utf8').match(/HOMEPAGE_APPS_LIMIT = (\d+)/)[1],
)
const CARDS = '.card-grid .app-card--clickable'
const PHONE = { width: 390, height: 844 }
const DESKTOP = { width: 1440, height: 900 }

const server = LIVE ? null : await serveDist(DIST)
const BASE = LIVE || `http://127.0.0.1:${server.address().port}`
const browser = await launchChromium()
if (!browser) {
  console.error(`check-scroll: ${NO_CHROMIUM}`)
  server?.close()
  process.exit(1)
}

// Runs in the page before its scripts.
function probe(sel) {
  window.__cls = 0
  new PerformanceObserver((l) => {
    for (const e of l.getEntries()) if (!e.hadRecentInput) window.__cls += e.value
  }).observe({ type: 'layout-shift', buffered: true })
  const opacity = (el) => {
    let o = 1
    for (let e = el; e; e = e.parentElement) o *= Number(getComputedStyle(e).opacity)
    return o
  }
  const cards = () => [...document.querySelectorAll(sel)]
  // Cards with at least 30 % of their height on screen that are (almost) invisible.
  window.__blank = () =>
    cards().filter((c) => {
      const r = c.getBoundingClientRect()
      const seen = Math.min(r.bottom, innerHeight) - Math.max(r.top, 0)
      return seen > r.height * 0.3 && opacity(c) < 0.5
    }).length
  window.__state = () => ({
    total: cards().length,
    visible: cards().filter((c) => opacity(c) > 0.95).length,
    icons: cards().filter((c) => c.querySelector('img').naturalWidth > 0).length,
  })
  // Scrolls by `step` px per frame to the end; returns the largest number of blank cards seen in one frame.
  window.__scroll = async (step) => {
    let worst = 0
    const end = () => document.documentElement.scrollHeight - innerHeight - 2
    while (window.scrollY < end()) {
      window.scrollBy({ top: step, behavior: 'instant' })
      await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)))
      worst = Math.max(worst, window.__blank())
    }
    return worst
  }
}

const failures = []
const started = Date.now()
async function open(path, viewport, options = {}, before) {
  const ctx = await browser.newContext({ viewport, locale: 'en-US', ...options })
  await ctx.route(/googletagmanager|google-analytics|fonts\.(googleapis|gstatic)/, (r) => r.abort())
  await ctx.addInitScript(probe, CARDS)
  if (before) await ctx.addInitScript(before)
  const page = await ctx.newPage()
  const load = async () => {
    await page.goto(BASE + path)
    await page.locator(CARDS).first().waitFor({ state: 'attached' })
    await page.waitForTimeout(700)
  }
  await load()
  return { ctx, page, load }
}

for (const [viewport, locale] of [
  [PHONE, 'uk'],
  [DESKTOP, 'en'],
])
  for (const seg of ['', '/projects']) {
    const path = `/${locale}${seg}/`
    const expected = seg ? apps.length : HOME_LIMIT
    const fail = (msg) => failures.push(`${path} ${viewport.width}px: ${msg}`)
    const { ctx, page, load } = await open(path, viewport)
    const scrollY = () => page.evaluate(() => window.scrollY)

    // Jump to a card in the middle.
    await page.evaluate((sel) => {
      const all = document.querySelectorAll(sel)
      all[all.length >> 1].scrollIntoView({ block: 'center', behavior: 'instant' })
    }, CARDS)
    await page.evaluate(
      () => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))),
    )
    const blank = await page.evaluate(() => window.__blank())
    if (blank) fail(`${blank} blank cards right after a jump`)

    if (seg) {
      // The language switch and Back keep the place. (/projects only: the home page has the same router code.)
      const before = await scrollY()
      await page.evaluate(() => document.querySelector('.lang-toggle').click())
      await page.waitForURL((u) => !u.pathname.startsWith(`/${locale}/`))
      await page.waitForTimeout(700)
      const switched = await scrollY()
      if (Math.abs(switched - before) > viewport.height)
        fail(`language switch moved the page ${before} -> ${switched}`)
      await page.evaluate((sel) => document.querySelectorAll(sel)[40].click(), CARDS)
      await page.waitForURL(/privacy-policy/)
      await page.waitForTimeout(700)
      await page.goBack()
      await page.waitForTimeout(900)
      const back = await scrollY()
      if (Math.abs(back - switched) > 50) fail(`Back lost the position ${switched} -> ${back}`)
      const blankBack = await page.evaluate(() => window.__blank())
      if (blankBack) fail(`${blankBack} blank cards after Back`)
    }

    await load()
    const worst = await page.evaluate(() => window.__scroll(400))
    if (worst) fail(`up to ${worst} blank cards on screen during a fast scroll`)

    await load()
    await page.evaluate(() => window.__scroll(120))
    await page.waitForTimeout(800)
    const s = await page.evaluate(() => window.__state())
    if (s.total !== expected || s.visible !== expected || s.icons !== expected)
      fail(`expected ${expected} cards after a full scroll, got ${JSON.stringify(s)}`)
    const cls = await page.evaluate(() => window.__cls)
    if (cls > 0.05) fail(`layout shift ${cls.toFixed(3)}`)

    if (seg) {
      const tab = page.locator('.filter-tab').nth(1)
      await tab.click()
      await page.waitForTimeout(800)
      const f = await page.evaluate(() => window.__state())
      const games = apps.filter((a) => a.category === 'games').length
      if (f.total !== games) fail(`games filter shows ${f.total} cards, expected ${games}`)
      if (await page.evaluate(() => window.__blank())) fail('blank cards after a filter change')
    }
    await ctx.close()
  }

for (const [name, options, before] of [
  ['reduced motion', { reducedMotion: 'reduce' }],
  ['no IntersectionObserver', {}, () => delete window.IntersectionObserver],
]) {
  const { ctx, page } = await open('/en/projects/', PHONE, options, before)
  const s = await page.evaluate(() => window.__state())
  if (s.visible !== apps.length) failures.push(`${name}: ${s.visible} of ${apps.length} visible`)
  await ctx.close()
}

await browser.close()
server?.close()
if (failures.length) {
  console.error(`\ncheck-scroll: ${failures.length} problems\n  ${failures.join('\n  ')}`)
  process.exit(1)
}
console.log(
  `check-scroll: OK — ${apps.length} app cards appear at any scroll speed (${Math.round((Date.now() - started) / 1000)} s)`,
)
