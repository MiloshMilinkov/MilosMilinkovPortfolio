import { expect, test, type Page } from '@playwright/test'

const card = (page: Page, id: string) => page.locator(`#projects [data-project="${id}"]`)

test('groups twelve projects into client sites, concept sites and apps', async ({ page }) => {
  await page.goto('/')
  const group = (id: string) => page.locator(`#projects .group--${id} [data-project]`)
  await expect(page.locator('#projects [data-project]')).toHaveCount(12)
  await expect(group('client')).toHaveCount(2)
  await expect(group('concept')).toHaveCount(3)
  await expect(group('apps')).toHaveCount(7)
  await expect(page.locator('#projects .archive')).toHaveCount(0)
  await expect(page.locator('#projects').getByRole('heading', { level: 3 })).toHaveText([
    'Client websites',
    'Applications & systems',
    'Concept sites',
  ])
})

test('live sites sit in a browser frame that shows their address', async ({ page }) => {
  await page.goto('/')
  await expect(card(page, 'arizonalifts').locator('.browser-bar')).toContainText('arizonalifts.com')
  await expect(card(page, 'disksweep').locator('.browser-bar')).toHaveCount(0)
})

test('smaller cards fold their features behind a toggle', async ({ page }) => {
  await page.goto('/')
  const fern = card(page, 'little-fern-coffee')
  const toggle = fern.getByText('Key features')
  const list = fern.locator('details li').first()
  let opened = false
  page.on('popup', () => (opened = true))
  await expect(list).toBeHidden()
  await toggle.click()
  await expect(list).toBeVisible()
  // Opening the features must not follow the card's link.
  await page.waitForTimeout(300)
  expect(opened).toBe(false)
  // Client sites list their features openly.
  await expect(card(page, 'advokat-vladic').locator('details')).toHaveCount(0)
})

test('desktop apps link to their source with a desktop-app note', async ({ page }) => {
  await page.goto('/')
  for (const [id, repo] of [
    ['keepitincheck', 'KeepItInCheck'],
    ['disksweep', 'DiskSweep'],
    ['framedoctor', 'FrameDoctor'],
  ]) {
    const c = card(page, id!)
    await expect(c.locator('[data-status]')).toHaveText('Source only')
    await expect(c).toContainText('Personal Windows app')
    await expect(c.getByRole('link', { name: /View source on GitHub/ })).toHaveAttribute(
      'href',
      `https://github.com/MiloshMilinkov/${repo}`,
    )
    await expect(c.locator('picture source[type="image/avif"]')).toHaveCount(1)
  }
})

test('a live project links to the site, with the source as a second link', async ({ page }) => {
  await page.goto('/')
  const vladic = card(page, 'advokat-vladic')
  await expect(vladic.locator('[data-status]')).toHaveText('Live')
  const visit = vladic.getByRole('link', { name: /Visit live site/ })
  await expect(visit).toHaveAttribute('href', 'https://advokat-vladic.milos300399.workers.dev/')
  await expect(visit).toHaveAttribute('target', '_blank')
  await expect(visit).toHaveAttribute('rel', /noopener/)
  await expect(visit).toHaveAttribute('rel', /noreferrer/)
  await expect(vladic.getByRole('link', { name: /^Source/ })).toHaveAttribute(
    'href',
    'https://github.com/MiloshMilinkov/advokat-vladic',
  )
})

test('concept sites link to the live demo and say they are concepts', async ({ page }) => {
  await page.goto('/')
  for (const [id, url] of [
    ['little-fern-coffee', 'https://little-fern-coffee.milos300399.workers.dev/'],
    ['mabels-chair', 'https://mabels-chair.milos300399.workers.dev/'],
    ['lovely-layers', 'https://lovely-layers.milos300399.workers.dev/'],
  ]) {
    const c = card(page, id!)
    await expect(c.locator('[data-status]')).toHaveText('Live')
    await expect(c).toContainText('Concept site')
    await expect(c.getByRole('link', { name: /Visit live site/ })).toHaveAttribute('href', url!)
  }
})

test('my own live app sits with the apps, linking to the app and its source', async ({ page }) => {
  await page.goto('/')
  const prime = page.locator('#projects .group--apps [data-project="prime-mover"]')
  await expect(prime.locator('[data-status]')).toHaveText('Live')
  await expect(prime.locator('.browser-bar')).toContainText('prime-mover.milos300399.workers.dev')
  await expect(prime.getByRole('link', { name: /Visit live site/ })).toHaveAttribute(
    'href',
    'https://prime-mover.milos300399.workers.dev/',
  )
  await expect(prime.getByRole('link', { name: /^Source/ })).toHaveAttribute('href', 'https://github.com/MiloshMilinkov/PrimeMover')
})

test('category links count client sites separately from demos and apps', async ({ page }) => {
  await page.goto('/')
  const index = page.getByRole('navigation', { name: 'Project categories' })
  await expect(index.locator('span')).toHaveText(['2', '7', '3'])
  await index.getByRole('link', { name: /Apps/ }).click()
  await expect(card(page, 'prime-mover')).toBeInViewport()
})

test('screenshot preview opens by keyboard, closes with Escape and restores focus', async ({ page }) => {
  await page.goto('/')
  const open = card(page, 'prime-mover').getByRole('button', { name: /Enlarge screenshot/ })
  await open.focus()
  await page.keyboard.press('Enter')
  const dialog = page.getByRole('dialog', { name: 'Prime Mover' })
  await expect(dialog).toBeVisible()
  await expect(dialog.getByRole('img')).toHaveAttribute('src', /prime-mover-1280.webp/)
  await page.keyboard.press('Escape')
  await expect(dialog).toBeHidden()
  await expect(open).toBeFocused()
})

test('a project that is not hosted links to its repo and says so', async ({ page }) => {
  await page.goto('/')
  const anvil = card(page, 'projectanvil')
  await expect(anvil.locator('[data-status]')).toHaveText('Source only')
  await expect(anvil.getByRole('link', { name: /View source on GitHub/ })).toHaveAttribute(
    'href',
    'https://github.com/MiloshMilinkov/ProjectAnvil',
  )
  await expect(anvil).toContainText('No hosted demo')
})

test('the classified project has no link and explains why', async ({ page }) => {
  await page.goto('/')
  const euronet = card(page, 'euronet')
  await expect(euronet.locator('[data-status]')).toHaveText('Internal')
  await expect(euronet.locator('a')).toHaveCount(0)
  await expect(euronet).toContainText('Covered by a confidentiality agreement.')
})

test('clicking anywhere on a live card opens the site', async ({ page, context }) => {
  await page.goto('/')
  const arizona = card(page, 'arizonalifts')
  await arizona.scrollIntoViewIfNeeded()
  const box = (await arizona.locator('h4').boundingBox())!
  // Do not actually leave for the live site: capture the popup's URL and close it.
  await context.route('https://arizonalifts.com/**', (route) => route.fulfill({ body: 'ok' }))
  const [popup] = await Promise.all([page.waitForEvent('popup'), page.mouse.click(box.x + 5, box.y + box.height / 2)])
  expect(popup.url()).toContain('arizonalifts.com')
  await popup.close()
})

test('every new-tab link announces that it opens a new tab', async ({ page }) => {
  await page.goto('/')
  const links = page.locator('#projects a[target="_blank"]')
  expect(await links.count()).toBeGreaterThanOrEqual(10)
  for (const text of await links.allTextContents()) expect(text).toContain('(opens in a new tab)')
})

test('live projects show screenshots, others show schematic art', async ({ page }) => {
  await page.goto('/')
  const live = card(page, 'arizonalifts')
  await expect(live.locator('picture source[type="image/avif"]')).toHaveCount(1)
  await expect(live.locator('picture source[type="image/webp"]')).toHaveCount(1)
  await expect(live.locator('img')).toHaveAttribute('loading', 'lazy')
  await expect(card(page, 'silicon-lottery').locator('svg.schematic')).toHaveCount(1)
})

test('technology names appear only in the workflow and hosting sections', async ({ page }) => {
  await page.goto('/')
  const tools =
    /\b(Vue|React|Angular|ASP\.NET|SQL Server|SQLite|MongoDB|Cloudflare|Vite|TypeScript|Playwright|Docker|SSIS|Codex|Claude Code|Node\.js)\b|\.NET\b/
  // Exceptions by design: the workflow section lists tools; Hosting explains Cloudflare.
  const sections = page.locator('main > section:not(#skills):not(#hosting)')
  expect(await sections.count()).toBeGreaterThan(5)
  for (const section of await sections.all()) {
    const text = await section.innerText()
    expect(text.match(tools)?.[0] ?? null, (await section.getAttribute('id')) ?? '').toBeNull()
  }
  await expect(page.locator('#skills')).toContainText('Claude Code')
})

test('a phone can inspect full-resolution detail and dismiss the preview', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 740 })
  await page.goto('/')
  await card(page, 'advokat-vladic').getByRole('button', { name: /Enlarge/ }).click()
  const preview = page.getByRole('dialog')
  const shot = preview.getByRole('img')
  await expect(shot).toBeVisible()
  expect((await shot.boundingBox())!.width).toBeLessThanOrEqual(375)
  await preview.getByRole('button', { name: 'Actual size' }).click()
  await expect(shot).toHaveCSS('width', '1280px')
  await expect(preview.getByRole('button', { name: 'Close preview' })).toBeInViewport()
  await preview.getByRole('button', { name: 'Close preview' }).click()
  await expect(preview).toBeHidden()
})
