import { expect, test } from '@playwright/test'

const TABS = ['Backend', 'Frontend', 'Data', 'AI', 'Tools']
const VUE_PROJECTS = ['Advokatska kancelarija Vladić', 'ARIZONALIFTS']

test('every skill group is in the prerendered HTML', async ({ request }) => {
  const html = await (await request.get('/')).text()
  const skills = html.slice(html.indexOf('id="skills"'), html.indexOf('id="services"'))
  for (const label of ['C#', 'Vue.js', 'Microsoft SQL Server', 'Claude Code', 'Playwright']) {
    expect(skills).toContain(label)
  }
})

test('tabs show one group at a time', async ({ page }) => {
  await page.goto('/')
  const skills = page.locator('#skills')
  const tabs = skills.getByRole('tab')
  await expect(tabs).toHaveText(TABS)
  await expect(tabs.first()).toHaveAttribute('aria-selected', 'true')
  await expect(skills.getByRole('tabpanel')).toHaveCount(1) // hidden panels are not exposed
  await expect(skills.getByRole('tabpanel')).toContainText('C#')

  await tabs.nth(2).click()
  await expect(tabs.nth(2)).toHaveAttribute('aria-selected', 'true')
  await expect(skills.getByRole('tabpanel')).toContainText('Microsoft SQL Server')
})

test('arrow keys, Home and End move between tabs', async ({ page }) => {
  await page.goto('/')
  const tabs = page.locator('#skills').getByRole('tab')
  await tabs.first().focus()
  await page.keyboard.press('ArrowRight')
  await expect(tabs.nth(1)).toBeFocused()
  await expect(tabs.nth(1)).toHaveAttribute('aria-selected', 'true')
  await page.keyboard.press('End')
  await expect(tabs.nth(4)).toBeFocused()
  await page.keyboard.press('Home')
  await expect(tabs.nth(0)).toBeFocused()
  await page.keyboard.press('ArrowLeft')
  await expect(tabs.nth(4)).toBeFocused()
  await expect(tabs.nth(4)).toHaveAttribute('aria-selected', 'true')
})

test('skills show their level and how many projects use them', async ({ page }) => {
  await page.goto('/')
  const skills = page.locator('#skills')
  await skills.getByRole('tab', { name: 'Frontend' }).click()
  const vue = skills.getByRole('button', { name: /Vue\.js/ })
  await expect(vue).toContainText('Core')
  await expect(vue).toContainText('Used in 2 projects')
  await expect(skills.getByRole('button', { name: /React/ })).toContainText('Used in 3 projects')
  await expect(skills.getByRole('button', { name: /Tailwind/ })).toContainText('Used in 2 projects')
})

test('selecting a skill lists the projects that use it', async ({ page }) => {
  await page.goto('/')
  const skills = page.locator('#skills')
  await skills.getByRole('tab', { name: 'Frontend' }).click()
  const vue = skills.getByRole('button', { name: /Vue\.js/ })
  await vue.click()
  await expect(vue).toHaveAttribute('aria-pressed', 'true')
  const readout = skills.locator('.readout')
  await expect(readout.getByRole('listitem')).toHaveText(VUE_PROJECTS)
})

test('links to the public rules and process behind the AI workflow', async ({ page }) => {
  await page.goto('/')
  const link = page.locator('#skills').getByRole('link', { name: /claude-workflow on GitHub/ })
  await expect(link).toHaveAttribute('href', 'https://github.com/MiloshMilinkov/claude-workflow')
  await expect(link).toHaveAttribute('target', '_blank')
})

test('changing groups clears the previous selection and project links reach the correct card', async ({ page }) => {
  await page.goto('/')
  const skills = page.locator('#skills')
  await skills.getByRole('button', { name: /C#/ }).click()
  await expect(skills.locator('.readout a')).toHaveCount(3)
  await skills.getByRole('tab', { name: 'Frontend' }).click()
  await expect(skills.locator('.readout')).toHaveCount(0)
  await skills.getByRole('button', { name: /Vue\.js/ }).click()
  await skills.getByRole('link', { name: 'ARIZONALIFTS' }).click()
  await expect(page).toHaveURL(/#project-arizonalifts$/)
  await expect(page.locator('#project-arizonalifts')).toBeInViewport()
})
