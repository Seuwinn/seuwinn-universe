const assert = require('node:assert/strict')
const { chromium } = require('./node_modules/playwright-core')

const base = 'http://127.0.0.1:5173/research/cidr-ddi/'
const widthHeight = [1440, 900]
const screenshot = (page, name) => page.screenshot({
  path: '.npm-cache/browser-qa/idea-scenes-' + name + '.png',
  fullPage: true,
})
function footer(page) { return page.getByRole('navigation', { name: 'Previous and next scenes' }) }
function tabs(page) { return page.getByRole('navigation', { name: 'The Idea scenes' }) }

async function checkPage(page, phase, heading, fit = false) {
  await page.getByRole('heading', { name: heading, exact: true }).waitFor()
  await page.evaluate(() => document.fonts.ready)
  assert.equal(await tabs(page).getByRole('link', { name: phase }).getAttribute('aria-current'), 'page')
  const dimensions = await page.evaluate(() => ({
    scrollY, viewport: innerHeight, height: document.documentElement.scrollHeight,
    width: document.documentElement.scrollWidth, viewportWidth: innerWidth,
  }))
  assert.equal(dimensions.scrollY, 0)
  assert.equal(dimensions.width, dimensions.viewportWidth)
  if (fit) assert.equal(dimensions.height, dimensions.viewport, phase + ' exceeds desktop height')
  console.log(phase, dimensions.viewportWidth, dimensions.height, '/', dimensions.viewport)
}

;(async () => {
  const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true })
  const failures = []
  function track(page) {
    page.on('pageerror', error => failures.push(error.message))
    page.on('response', response => { if (response.status() >= 400) failures.push(response.url()) })
  }
  try {
    const desktop = await browser.newPage({ viewport: { width: widthHeight[0], height: widthHeight[1] } })
    track(desktop)
    await desktop.goto(base)
    assert.equal(await desktop.locator('.story-cover h1').textContent(), 'A Tale of Two Molecules')
    assert.equal(await desktop.locator('#question .desk-painting').count(), 1)
    await desktop.getByRole('link', { name: 'Continue to The Idea' }).click()
    await checkPage(desktop, 'Workshop', 'Two ways to look', true)
    await desktop.locator('.idea-backdrop').first().evaluate(img => img.decode())
    await desktop.getByRole('button', { name: 'Index cards, System 2' }).click()
    assert.equal(await desktop.getByRole('heading', { name: 'Read the context' }).count(), 1)
    await tabs(desktop).getByRole('link', { name: 'Architecture' }).click()
    await checkPage(desktop, 'Architecture', 'Inside CIDR-DDI', true)
    assert.match(await desktop.locator('.architecture-selection').textContent(), /System 2/)
    const originalHighlight = await desktop.locator('.architecture-highlight').first().getAttribute('style')
    await desktop.getByRole('button', { name: 'Alignment', exact: true }).click()
    assert.notEqual(await desktop.locator('.architecture-highlight').first().getAttribute('style'), originalHighlight)
    const preview = desktop.getByRole('button', { name: 'Enlarge original architecture diagram' })
    await preview.click()
    const dialog = desktop.getByRole('dialog')
    await dialog.waitFor()
    await dialog.getByRole('button', { name: 'Zoom in' }).click()
    assert.equal(await dialog.locator('output').textContent(), '150%')
    await dialog.getByRole('button', { name: 'Zoom out' }).click()
    await desktop.keyboard.press('Escape')
    assert.equal(await dialog.isVisible(), false)
    await desktop.goBack()
    await checkPage(desktop, 'Workshop', 'Two ways to look', true)
    const lightTable = desktop.getByRole('link', { name: 'Light Table, Hierarchical Cognitive Alignment' })
    await lightTable.focus()
    await desktop.keyboard.press('Enter')
    await checkPage(desktop, 'Pretraining', 'Learn each kind of evidence', true)
    assert.match(desktop.url(), /\?view=pretraining$/)
    assert.equal(await desktop.locator('.is-masked').count(), 1)
    await desktop.getByRole('button', { name: 'Drop a bond' }).click()
    assert.equal(await desktop.locator('.sample-edge.is-removed').count(), 1)
    assert.equal(await desktop.locator('.sample-node.is-removed').count(), 0)
    await desktop.getByRole('button', { name: 'Remove a subgraph' }).click()
    assert.equal(await desktop.locator('.sample-node.is-removed').count(), 2)
    await desktop.getByRole('button', { name: 'Mask an atom' }).click()
    await screenshot(desktop, 'pretraining-desktop')
    await footer(desktop).getByRole('link', { name: 'Refinement' }).click()
    await checkPage(desktop, 'Refinement', 'Refine within each system', true)
    assert.equal(await desktop.locator('.pairing-stage li').count(), 1)
    assert.equal(await desktop.locator('[data-evidence="Structure"]').count(), 0)
    await desktop.getByRole('button', { name: 'Different drugs' }).click()
    assert.match(await desktop.getByRole('status').textContent(), /non-matching/)
    await screenshot(desktop, 'refinement-desktop')
    await footer(desktop).getByRole('link', { name: 'Alignment' }).click()
    await checkPage(desktop, 'Alignment', 'Align across systems', true)
    assert.deepEqual(await desktop.locator('.pairing-stage li strong').allTextContents(), ['Structure', 'Targets', 'Structure', 'Text'])
    assert.equal(await desktop.locator('.training-page').count(), 1)
    await desktop.getByRole('button', { name: 'Different drugs' }).click()
    assert.equal(await desktop.locator('.pairing-evidence small').filter({ hasText: /Drug B/ }).count(), 2)
    await desktop.getByRole('button', { name: 'Same drug' }).click()
    await screenshot(desktop, 'alignment-desktop')
    await desktop.reload()
    await checkPage(desktop, 'Alignment', 'Align across systems', true)
    await desktop.goBack()
    await checkPage(desktop, 'Refinement', 'Refine within each system', true)

    const smallDesktop = await browser.newPage({ viewport: { width: 1366, height: 768 } })
    for (const [url, name, heading] of [
      ['', 'Workshop', 'Two ways to look'],
      ['?view=pretraining', 'Pretraining', 'Learn each kind of evidence'],
      ['?view=alignment', 'Alignment', 'Align across systems'],
    ]) {
      await smallDesktop.goto(base + 'idea/' + url)
      await checkPage(smallDesktop, name, heading, true)
    }

    const mobile = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 1 })
    track(mobile)
    await mobile.goto(base + 'idea/')
    await checkPage(mobile, 'Workshop', 'Two ways to look')
    await mobile.locator('.idea-backdrop').first().evaluate(img => img.decode())
    await screenshot(mobile, 'workshop-mobile')
    await mobile.getByRole('link', { name: 'Light Table, Hierarchical Cognitive Alignment' }).tap()
    await checkPage(mobile, 'Pretraining', 'Learn each kind of evidence', true)
    await mobile.getByRole('button', { name: 'Drop a bond' }).tap()
    assert.equal(await mobile.locator('.sample-edge.is-removed').count(), 1)
    await screenshot(mobile, 'pretraining-mobile')
    await mobile.getByRole('button', { name: 'System 2 · Context' }).tap()
    assert.equal(await mobile.getByRole('heading', { name: 'Two sources, two encoders' }).isVisible(), true)
    assert.equal(await mobile.getByRole('heading', { name: 'Change the view of a molecule' }).isVisible(), false)
    await mobile.getByRole('button', { name: 'System 1 · Structure' }).tap()
    assert.equal(await mobile.getByRole('button', { name: 'Drop a bond' }).getAttribute('aria-pressed'), 'true')
    await tabs(mobile).getByRole('link', { name: 'Refinement' }).tap()
    await checkPage(mobile, 'Refinement', 'Refine within each system')
    await footer(mobile).getByRole('link', { name: 'Alignment' }).tap()
    await checkPage(mobile, 'Alignment', 'Align across systems')
    await mobile.getByRole('button', { name: 'Different drugs' }).tap()
    assert.match(await mobile.getByRole('status').textContent(), /non-matching/)
    await screenshot(mobile, 'alignment-mobile')
    assert.deepEqual(failures, [])
  } finally {
    await browser.close()
  }
})().catch(error => { console.error(error); process.exitCode = 1 })


