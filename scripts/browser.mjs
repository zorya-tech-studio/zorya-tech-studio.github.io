/* global process, URL */
// Shared by the browser checks (check-urls.mjs, check-scroll.mjs): a GitHub Pages-like server for dist/ and the Chromium launcher.
import http from 'http'
import { existsSync, readFileSync, readdirSync, statSync } from 'fs'
import { extname, join } from 'path'
import { homedir } from 'os'
import { chromium } from 'playwright'

// --- GitHub Pages-like static server ---
const TYPES = {
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.json': 'application/json',
  '.xml': 'application/xml',
  '.woff2': 'font/woff2',
  '.ico': 'image/x-icon',
  '.txt': 'text/plain',
  '.jpg': 'image/jpeg',
}
export async function serveDist(dir = 'dist') {
  const server = http
    .createServer((req, res) => {
      const u = decodeURIComponent(new URL(req.url, 'http://x').pathname)
      let f = join(dir, u)
      if (existsSync(f) && statSync(f).isDirectory()) {
        if (!u.endsWith('/')) {
          res.writeHead(301, { Location: u + '/' })
          return res.end()
        }
        f = join(f, 'index.html')
      }
      if (existsSync(f) && statSync(f).isFile()) {
        res.writeHead(200, { 'Content-Type': TYPES[extname(f)] || 'application/octet-stream' })
        return res.end(readFileSync(f))
      }
      res.writeHead(404, { 'Content-Type': 'text/html' })
      res.end(readFileSync(join(dir, '404.html')))
    })
    .listen(0, '127.0.0.1')
  await new Promise((r) => server.once('listening', r))
  return server
}

// --- Browser ---
function findChrome() {
  if (process.env.CHROME) return process.env.CHROME
  const dir = join(homedir(), 'AppData/Local/ms-playwright')
  if (!existsSync(dir)) return undefined
  for (const d of readdirSync(dir)
    .filter((n) => n.startsWith('chromium-'))
    .sort()
    .reverse()) {
    for (const sub of ['chrome-win64/chrome.exe', 'chrome-win/chrome.exe']) {
      const p = join(dir, d, sub)
      if (existsSync(p)) return p
    }
  }
  return undefined
}
// Returns null when no Chromium is installed.
export async function launchChromium() {
  try {
    return await chromium.launch()
  } catch {
    const exe = findChrome()
    return exe ? chromium.launch({ executablePath: exe }) : null
  }
}
export const NO_CHROMIUM =
  'no Chromium found. Run `npx playwright install chromium` or set CHROME=<path>.'
