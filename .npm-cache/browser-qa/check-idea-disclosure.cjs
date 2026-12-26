const assert = require('node:assert/strict')
const { chromium } = require('./node_modules/playwright-core')

const story = 'http://127.0.0.1:5173/research/cidr-ddi/'
const workshop = story + 'idea/'
const instruments = [
  ['Microscope', 'Read the shape'],
  ['Index cards', 'Read the context'],
  ['Light Table', 'Align the clues'],
  ['Mixer', 'Bring it all together'],
]
const technicalPages = [
  ['pretraining', 'Pretraining', 'Learn each kind of evidence'],
  ['refinement', 'Refinement', 'Refine within each system'],
  ['alignment', 'Alignment', 'Align across systems'],
  ['architecture', 'Architecture', 'Inside CIDR-DDI'],
]

function technicalNav(page) {
  return page.getByRole('navigation', { name: 'Technical Deep Dive pages' })
}
function paths(page) {
  return page.getByRole('navigation', { name: 'Continue the research story' })
}
function trackErrors(page, errors) {
  page.on('pageerror', error => errors.push(error.message))
  page.on('response', response => { if (response.status() >= 400) errors.push(response.url()) })
}
async function assertFits(page) {
  assert.deepEqual(await page.evaluate(() => ({
    vertical: document.documentElement.scrollHeight - innerHeight,
    horizontal: document.documentElement.scrollWidth - innerWidth,
  })), { vertical: 0, horizontal: 0 })
}

;(async () => {
  const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true })
  try {
    const desktop = await browser.newPage({ viewport: { width: 1366, height: 768 } })
    const errors = []
    trackErrors(desktop, errors)
    await desktop.goto(story + '#question')
    await desktop.getByRole('link', { name: 'Continue to The Idea' }).click()
    await desktop.locator('.idea-backdrop').first().evaluate(img => img.decode())
    await desktop.evaluate(() => document.fonts.ready)

    assert.equal(desktop.url(), workshop)
    assert.equal(await technicalNav(desktop).count(), 0)
    assert.equal(await desktop.locator('.idea-flow, .idea-formula').count(), 0)
    for (const [instrument, title] of instruments) {
      const button = desktop.getByRole('button', { name: instrument, exact: true })
      await button.focus()
      await desktop.keyboard.press('Enter')
      assert.equal(await button.getAttribute('aria-pressed'), 'true')
      assert.equal(await desktop.getByRole('heading', { name: title, exact: true }).isVisible(), true)
      const note = await desktop.locator('.idea-log h2 + p').textContent()
      const words = note.trim().split(/\s+/).length
      assert.ok(words >= 20 && words <= 40, `${instrument} has ${words} words`)
      console.log(instrument + ': ' + words + ' words')
      assert.equal(desktop.url(), workshop)
      await assertFits(desktop)
    }
    assert.equal(await paths(desktop).getByRole('link').count(), 2)
    await desktop.waitForFunction(() => getComputedStyle(document.querySelector('[aria-pressed=true] .idea-sprite--active')).opacity === '1')
    await desktop.screenshot({ path: '.npm-cache/browser-qa/idea-disclosure-workshop-desktop.png' })
    await paths(desktop).getByRole('link', { name: 'Continue to My Role' }).click()
    await desktop.getByRole('heading', { name: 'From shared targets to testable clues' }).waitFor()
    assert.equal(desktop.url(), story + '#my-role')
    assert.equal(await desktop.locator('#my-role').evaluate(el => Math.abs(el.getBoundingClientRect().top) < 60), true)
    await desktop.goBack()
    await desktop.getByRole('button', { name: 'Mixer' }).click()
    await paths(desktop).getByRole('link', { name: 'Explore the technical details' }).click()
    await desktop.getByRole('heading', { name: 'Learn each kind of evidence' }).waitFor()
    assert.equal(await desktop.getByText('Technical Deep Dive', { exact: true }).isVisible(), true)
    await desktop.getByRole('button', { name: 'Drop a bond' }).click()
    assert.equal(await desktop.locator('.sample-edge.is-removed').count(), 1)
    await technicalNav(desktop).getByRole('link', { name: 'Refinement' }).click()
    await desktop.getByRole('button', { name: 'Different drugs' }).click()
    assert.match(await desktop.getByRole('status').textContent(), /non-matching/)
    await technicalNav(desktop).getByRole('link', { name: 'Alignment' }).click()
    await desktop.getByRole('heading', { name: 'Align across systems' }).waitFor()
    assert.equal(await desktop.locator('.pairing-stage li').count(), 2)
    await technicalNav(desktop).getByRole('link', { name: 'Architecture' }).click()
    assert.match(await desktop.locator('.architecture-selection').textContent(), /Global Cognitive Workspace/)
    const formula = desktop.locator('.idea-formula')
    assert.equal(await formula.isVisible(), false)
    await desktop.getByText('Model flow and fusion formula', { exact: true }).click()
    assert.equal(await formula.isVisible(), true)
    assert.equal(await desktop.getByRole('list', { name: 'CIDR-DDI model flow' }).isVisible(), true)
    await desktop.getByRole('button', { name: 'Enlarge original architecture diagram' }).click()
    const dialog = desktop.getByRole('dialog')
    await dialog.locator('img').evaluate(img => img.decode())
    assert.equal(await dialog.locator('img').evaluate(img => img.naturalWidth), 11929)
    await dialog.getByRole('button', { name: 'Zoom in' }).click()
    assert.equal(await dialog.locator('output').textContent(), '150%')
    await desktop.keyboard.press('Escape')
    assert.equal(await dialog.isVisible(), false)
    await desktop.getByRole('banner').getByRole('link', { name: '← Workshop' }).click()
    assert.equal(await desktop.getByRole('button', { name: 'Mixer' }).getAttribute('aria-pressed'), 'true')

    for (const [view, label, heading] of technicalPages) {
      await desktop.goto(workshop + '?view=' + view)
      await desktop.getByRole('heading', { name: heading, exact: true }).waitFor()
      assert.equal(await technicalNav(desktop).getByRole('link', { name: label }).getAttribute('aria-current'), 'page')
    }

    const mobile = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 1 })
    trackErrors(mobile, errors)
    await mobile.goto(workshop)
    await mobile.locator('.idea-backdrop').first().evaluate(img => img.decode())
    await mobile.evaluate(() => document.fonts.ready)
    for (const [instrument, title] of instruments) {
      await mobile.getByRole('button', { name: instrument, exact: true }).tap()
      assert.equal(await mobile.getByRole('heading', { name: title, exact: true }).isVisible(), true)
      await assertFits(mobile)
    }
    await mobile.getByRole('button', { name: 'Light Table' }).tap()
    await mobile.waitForFunction(() => getComputedStyle(document.querySelector('[aria-pressed=true] .idea-sprite--active')).opacity === '1')
    await mobile.screenshot({ path: '.npm-cache/browser-qa/idea-disclosure-workshop-mobile.png' })
    await paths(mobile).getByRole('link', { name: 'Explore the technical details' }).tap()
    await mobile.getByRole('button', { name: 'System 2 · Context' }).tap()
    assert.equal(await mobile.getByRole('heading', { name: 'Two sources, two encoders' }).isVisible(), true)
    await mobile.getByRole('banner').getByRole('link', { name: '← Workshop' }).tap()
    await paths(mobile).getByRole('link', { name: 'Continue to My Role' }).tap()
    await mobile.waitForURL(story + '#my-role')
    assert.deepEqual(errors, [])
    console.log('Desktop and mobile reading paths, direct links, and technical interactions verified.')
  } finally {
    await browser.close()
  }
})().catch(error => { console.error(error); process.exitCode = 1 })



