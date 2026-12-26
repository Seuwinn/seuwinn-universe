const assert = require('node:assert/strict')
const { chromium } = require('./node_modules/playwright-core')

const viewports = [
  [1920, 1080], [1920, 600], [1440, 900], [1366, 650], [1024, 600],
  [932, 430], [844, 390], [667, 375], [568, 320], [640, 280],
  [390, 844], [320, 568], [320, 480], [768, 1024],
]
const expected = { About: 'China Agricultural University', Research: 'CIDR-DDI', Projects: 'From scribbles to spreadsheets', Interests: 'What survives when you shrink the dimensions?', Life: 'A few math contests' }
const names = Object.keys(expected)

;(async () => {
  const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true })
  try {
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce', hasTouch: true })
    const errors = []
    page.on('pageerror', (error) => errors.push(error.message))
    page.on('response', (response) => {
      if (response.status() >= 400) errors.push(response.status() + ' ' + response.url())
    })
    assert.equal((await page.goto('http://127.0.0.1:5173/', { waitUntil: 'networkidle' })).status(), 200)
    await page.evaluate(() => document.fonts.ready)
    const map = page.getByRole('navigation', { name: 'Explore the five planets' })
    const dialog = page.getByRole('dialog')
    for (const [width, height] of viewports) {
      await page.setViewportSize({ width, height })
      const layout = await page.evaluate(() => {
        const selectors = '.title, .introduction, .planet-map, .planet, .planet-label, .explorer'
        return {
          width: document.documentElement.scrollWidth,
          height: document.documentElement.scrollHeight,
          maxScroll: (() => { window.scrollTo(10000, 10000); return [scrollX, scrollY] })(),
          content: [...document.querySelectorAll(selectors)].filter((el) => el.getClientRects().length > 0).map((el) => {
            const { left, top, right, bottom } = el.getBoundingClientRect()
            return [el.className, left, top, right, bottom]
          }),
        }
      })
      assert.deepEqual([layout.width, layout.height, ...layout.maxScroll], [width, height, 0, 0], 'Scroll available at ' + width + 'x' + height)
      for (const [name, left, top, right, bottom] of layout.content) {
        assert.ok(left >= -1 && top >= -1 && right <= width + 1 && bottom <= height + 1, name + ' clipped at ' + width + 'x' + height + ': ' + [left, top, right, bottom].join(', '))
      }
      assert.equal(await page.evaluate(() => window.scrollY), 0)
      for (const name of names) {
        const planet = map.getByRole('button', { name, exact: true })
        await planet.locator('.planet-label').tap({ timeout: 2500 })
        assert.equal(await dialog.getByRole('heading', { level: 2 }).textContent(), name)
        assert.ok(await dialog.getByRole('heading', { level: 3, name: expected[name], exact: true }).isVisible())
        const notes = dialog.getByRole('region', { name: name + ' notes' })
        assert.ok(await notes.evaluate(el => el.scrollWidth === el.clientWidth), 'Horizontal dialog overflow at ' + width)
        assert.equal(await notes.evaluate(el => el.scrollTop), 0)
        const close = await dialog.getByRole('button', { name: 'Back to the universe' }).boundingBox()
        assert.ok(close.y >= 0 && close.y + close.height <= height)
        if (name === 'Research' && height <= 430) {
          assert.ok(await notes.evaluate((el) => el.scrollHeight > el.clientHeight))
          await notes.focus()
          await page.keyboard.press('End')
          await page.waitForFunction(() => document.querySelector('.planet-notes').scrollTop > 0)
          assert.equal(await page.evaluate(() => scrollY), 0)
          if (width === 844 || width === 568) {
            await notes.evaluate((el) => { el.scrollTop = 0 })
            await page.screenshot({ path: '.npm-cache/browser-qa/research-' + width + 'x' + height + '.png' })
          }
        }
        const text = await dialog.innerText()
        assert.ok(!/[\w.+-]+@[\w.-]+\.[A-Za-z]{2,}|\b1\d{10}\b/.test(text), 'Contact details leaked into ' + name)
        await dialog.getByRole('button', { name: 'Back to the universe' }).tap({ timeout: 2500 })
        assert.equal(await dialog.isVisible(), false)
      }
      console.log('PASS', width + 'x' + height)
    }
    for (const [width, height] of [[1440, 900], [844, 390], [568, 320], [390, 844], [320, 568]]) {
      await page.setViewportSize({ width, height })
      await page.getByRole('heading', { level: 1 }).evaluate(() => document.activeElement?.blur())
      await page.screenshot({ path: '.npm-cache/browser-qa/resume-home-' + width + 'x' + height + '.png' })
    }
    await page.setViewportSize({ width: 844, height: 390 })
    const research = map.getByRole('button', { name: 'Research' })
    await research.focus()
    await page.keyboard.press('Enter')
    assert.equal(await dialog.getByRole('heading', { level: 2 }).textContent(), 'Research')
    await page.keyboard.press('Escape')
    await page.waitForFunction(() => document.activeElement?.textContent === 'Research')
    const marker = research.locator('.planet-marker')
    assert.equal(await marker.evaluate((el) => getComputedStyle(el).animationName), 'none')
    await page.emulateMedia({ reducedMotion: 'no-preference' })
    assert.equal(await marker.evaluate((el) => getComputedStyle(el).animationName), 'drift')
    await research.hover()
    await page.waitForFunction(() => Number(getComputedStyle(document.querySelector('.planet--research .planet-marker')).scale) > 1.1)
    assert.deepEqual(errors, [])
  } finally {
    await browser.close()
  }
})().catch((error) => { console.error(error); process.exitCode = 1 })


