const assert = require('node:assert/strict')
const { chromium } = require('./node_modules/playwright-core')

;(async () => {
  const browser = await chromium.launch({
    executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
    headless: true,
  })
  try {
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce', hasTouch: true })
    const errors = []
    page.on('pageerror', (error) => errors.push(error.message))
    page.on('response', (response) => {
      if (response.status() >= 400) errors.push(response.status() + ' ' + response.url())
    })
    const response = await page.goto('http://127.0.0.1:5173/', { waitUntil: 'networkidle' })
    assert.equal(response.status(), 200)
    await page.evaluate(() => document.fonts.ready)
    assert.equal(await page.getByRole('heading', { level: 1 }).textContent(), "Seuwinn's Little Universe")
    const map = page.getByRole('navigation', { name: 'Explore the five planets' })
    const siteNav = page.getByRole('navigation', { name: 'Site navigation' })
    const dialog = page.getByRole('dialog')
    const planetNames = ['About', 'Research', 'Projects', 'Interests', 'Life']
    assert.equal(await map.getByRole('button').count(), planetNames.length)
    await page.screenshot({ path: '.npm-cache/browser-qa/desktop.png' })
    for (const name of planetNames) {
      const planet = map.getByRole('button', { name, exact: true })
      await planet.click()
      assert.equal(await dialog.getByRole('heading').textContent(), name)
      await page.keyboard.press('Escape')
      assert.equal(await dialog.isVisible(), false)
      await page.waitForFunction((label) => document.activeElement?.textContent === label, name)
    }
    await siteNav.getByRole('button', { name: 'Projects' }).focus()
    await page.keyboard.press('Enter')
    await dialog.getByRole('button', { name: 'Back to the universe' }).click()
    assert.equal(await dialog.isVisible(), false)
    assert.equal(await siteNav.getByRole('button', { name: 'Projects' }).evaluate((el) => document.activeElement === el), true)
    await page.getByRole('link', { name: 'Find your orbit' }).click()
    assert.equal(new URL(page.url()).hash, '#explore')
    await page.setViewportSize({ width: 390, height: 844 })
    await page.goto('http://127.0.0.1:5173/', { waitUntil: 'networkidle' })
    await page.screenshot({ path: '.npm-cache/browser-qa/mobile.png', fullPage: true })
    await page.getByRole('link', { name: 'Find your orbit' }).click()
    assert.ok(await page.evaluate(() => window.scrollY > 0))

    await map.getByRole('button', { name: 'Life' }).tap()
    assert.equal(await dialog.getByRole('heading').textContent(), 'Life')
    await page.keyboard.press('Escape')
    for (const width of [320, 390, 768, 1024, 1050, 1280, 1440, 1920]) {
      await page.setViewportSize({ width, height: 900 })
      const layout = await page.evaluate(() => ({
        viewport: window.innerWidth,
        contents: document.documentElement.scrollWidth,
        buttons: [...document.querySelectorAll('.planet')].map((button) => {
          const { left, right } = button.getBoundingClientRect()
          const label = button.querySelector('.planet-label').getBoundingClientRect()
          return [left, right, label.left, label.right]
        }),
      }))
      assert.equal(layout.contents, layout.viewport, 'Horizontal page overflow at ' + width)
      assert.ok(layout.buttons.every(([left, right, labelLeft, labelRight]) => left >= 0 && right <= width && labelLeft >= 0 && labelRight <= width), 'Planet or label clipped at ' + width)
    }
    await page.setViewportSize({ width: 1440, height: 900 })
    const art = map.getByRole('button', { name: 'Research' }).locator('.planet-art')
    assert.equal(await art.evaluate((el) => getComputedStyle(el).animationName), 'none')
    await page.emulateMedia({ reducedMotion: 'no-preference' })
    assert.equal(await art.evaluate((el) => getComputedStyle(el).animationName), 'drift')
    await map.getByRole('button', { name: 'Research' }).hover()
    await page.waitForFunction(() => Number(getComputedStyle(document.querySelector('.planet--research .planet-art')).scale) > 1.03)
    assert.deepEqual(errors, [])
    console.log('HTTP 200, all five planets, dialog focus and keyboard, explore link, mobile interaction, responsive bounds, zero page/HTTP errors.')
  } finally {
    await browser.close()
  }
})().catch((error) => { console.error(error); process.exitCode = 1 })


