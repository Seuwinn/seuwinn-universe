const assert = require('node:assert/strict')
const { chromium } = require('./node_modules/playwright-core')

const base = 'http://127.0.0.1:5173/research/cidr-ddi/'
const notes = base + 'notes/'
const heading = 'My part of the story'
const values = ['0.792 ± 0.011', '0.693 ± 0.032', '0.567 ± 0.103']

async function checkNotes(page) {
  await page.getByRole('heading', { name: heading, exact: true }).waitFor()
  await page.evaluate(() => document.fonts.ready)
  const main = page.getByRole('main')
  for (const name of ['My Contribution', 'What We Found', 'A question I’m still curious about']) {
    assert.equal(await main.getByRole('heading', { name, exact: true }).isVisible(), true)
  }
  assert.equal(await main.getByText('Co-first author', { exact: true }).isVisible(), true)
  assert.deepEqual(await main.locator('.notes-auroc-value').allTextContents(), values)
  const words = await main.evaluate(el => {
    const copy = el.cloneNode(true)
    copy.querySelectorAll('figure, footer').forEach(node => node.remove())
    return copy.textContent.trim().split(/\s+/).length
  })
  assert.ok(words <= 150, 'Main copy length: ' + words)
  assert.equal(await page.locator('details#archive').evaluate(el => el.open), false)
  const size = await page.evaluate(() => ({
    width: innerWidth, height: innerHeight,
    scrollWidth: document.documentElement.scrollWidth,
    scrollHeight: document.documentElement.scrollHeight,
  }))
  assert.equal(size.width, size.scrollWidth)
  if (size.width >= 1056) assert.equal(size.height, size.scrollHeight)
  const ranges = await page.locator('.notes-auroc-range').evaluateAll(items => items.map(item => {
    const track = item.parentElement.getBoundingClientRect()
    const rect = item.getBoundingClientRect()
    return {
      start: (rect.left - track.left) / track.width * .6 + .4,
      end: (rect.right - track.left) / track.width * .6 + .4,
    }
  }))
  for (const [index, [mean, sd]] of [[.792,.011],[.693,.032],[.567,.103]].entries()) {
    assert.ok(Math.abs(ranges[index].start - (mean - sd)) < .001)
    assert.ok(Math.abs(ranges[index].end - (mean + sd)) < .001)
  }
  console.log(`${size.width}×${size.height} · document ${size.scrollHeight}px · ${words} words`)
}

;(async () => {
  const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true })
  const issues = []
  function track(page) {
    page.on('pageerror', error => issues.push(error.message))
    page.on('response', response => { if (response.status() >= 400) issues.push(response.url()) })
  }
  try {
    const desktop = await browser.newPage({ viewport: { width: 1440, height: 900 } })
    track(desktop)
    await desktop.goto(base + 'idea/')
    assert.equal(await desktop.getByRole('heading', { name: 'Two ways to look' }).isVisible(), true)
    await desktop.getByRole('link', { name: 'Continue to My Role' }).click()
    await desktop.waitForURL(notes)
    await checkNotes(desktop)
    await desktop.screenshot({ path: '.npm-cache/browser-qa/research-notes-desktop.png' })
    const archive = desktop.locator('details#archive')
    await archive.locator(':scope > summary').focus()
    await desktop.keyboard.press('Enter')
    assert.equal(await archive.evaluate(el => el.open), true)
    await archive.getByText('Target metric learning details', { exact: true }).click()
    await archive.getByText('2 shared ÷ 4 distinct = 0.50').waitFor()
    await archive.getByText('Where to look in the manuscript', { exact: true }).click()
    await archive.getByRole('link', { name: 'View the original model architecture' }).click()
    await desktop.getByRole('heading', { name: 'Inside CIDR-DDI' }).waitFor()
    await desktop.goto(base)
    assert.equal(await desktop.getByRole('heading', { name: 'A Tale of Two Molecules' }).isVisible(), true)
    await desktop.getByRole('link', { name: 'Research Archive' }).click()
    await desktop.waitForURL(notes + '#archive')
    assert.equal(await desktop.locator('details#archive').evaluate(el => el.open), true)
    await desktop.getByRole('link', { name: 'Back to Research' }).click()
    await desktop.waitForURL('http://127.0.0.1:5173/research/')
    for (const fragment of ['findings', 'next']) {
      await desktop.goto(base + '#' + fragment)
      await desktop.waitForURL(notes + '#' + fragment)
      assert.equal(await desktop.locator('#' + fragment).isVisible(), true)
    }

    for (const [width, height] of [[1366,768], [1056,652], [390,844], [320,700]]) {
      const page = await browser.newPage({ viewport: { width, height }, isMobile: width < 500, hasTouch: width < 500, deviceScaleFactor: 1 })
      track(page)
      await page.goto(notes)
      await checkNotes(page)
      if (width === 390 || width === 1056) await page.screenshot({
        path: `.npm-cache/browser-qa/research-notes-${width}.png`, fullPage: true,
      })
      if (width === 390) {
        await page.locator('details#archive > summary').tap()
        await page.getByText('Ruipu Wang*, Shiyun Wang*, and Qi Wang†', { exact: true }).waitFor()
        await page.getByText('Datasets and evaluation protocol', { exact: true }).tap()
        assert.equal(await page.getByText(/2,412 pairs covering 614 drugs/).isVisible(), true)
      }
      await page.close()
    }
    assert.deepEqual(issues, [])
    console.log('Navigation, legacy anchors, archive, source values and chart positions verified.')
  } finally {
    await browser.close()
  }
})().catch(error => { console.error(error); process.exitCode = 1 })
