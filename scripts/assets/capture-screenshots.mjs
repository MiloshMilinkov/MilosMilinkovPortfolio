// Captures the live sites at 1280×800 and writes AVIF/WebP variants
// to public/images/projects/<id>-<width>.<ext>.
// Usage: node scripts/assets/capture-screenshots.mjs [<project id> ...]  (no ids: every live site)
import path from 'node:path'
import { chromium } from '@playwright/test'
import { projects } from '../../src/data/projects.ts'
import { publicDir, writeVariants } from './lib.mjs'

// Where the home page undersells a project, capture a deeper page (and give its 3D scene time to settle).
const PAGES = { 'prime-mover': { path: 'exercise/barbell-bench-press', wait: 4000 } }

const only = process.argv.slice(2)
const targets = projects.filter((p) => p.status === 'live' && p.liveUrl && p.image && (!only.length || only.includes(p.id)))

const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1280, height: 800 }, deviceScaleFactor: 1 })

for (const p of targets) {
  const target = PAGES[p.id]
  await page.goto(new URL(target?.path ?? '', p.liveUrl).href, { waitUntil: 'networkidle', timeout: 60_000 })
  await page.waitForTimeout(target?.wait ?? 1500) // let entrance animations settle
  const png = await page.screenshot({ type: 'png' })
  const written = await writeVariants(png, path.join(publicDir, 'images', 'projects', p.image), [640, 960, 1280])
  console.log(`${p.id}: ${written.join(', ')}`)
}

await browser.close()
