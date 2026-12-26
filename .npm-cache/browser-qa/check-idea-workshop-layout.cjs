const assert = require('node:assert/strict')
const { chromium } = require('./node_modules/playwright-core')

const url = 'http://127.0.0.1:5173/research/cidr-ddi/idea/'
const viewports = [[1440,900], [1366,768], [1056,652], [390,844], [320,700]]

;(async () => {
  const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true })
  try {
    for (const [width, height] of viewports) {
      const page = await browser.newPage({ viewport: { width, height }, isMobile: width < 500, hasTouch: width < 500, deviceScaleFactor: 1 })
      await page.goto(url)
      await page.locator('.idea-backdrop').first().evaluate(img => img.decode())
      await page.locator('.idea-specimen img').evaluate(img => img.decode())
      await page.evaluate(() => document.fonts.ready)
      for (const [instrument, state] of [['Microscope','shape'], ['Light Table','alignment']]) {
        await page.getByRole('button', { name: instrument, exact: true }).click()
        await page.waitForFunction(() => getComputedStyle(document.querySelector('[aria-pressed=true] .idea-sprite--active')).opacity === '1')
        const layout = await page.evaluate(() => {
          const scene = document.querySelector('.idea-scene').getBoundingClientRect()
          const note = document.querySelector('.idea-log').getBoundingClientRect()
          const links = document.querySelector('.idea-workshop-paths').getBoundingClientRect()
          const label = document.querySelector('.idea-instrument--workspace .idea-instrument-label').getBoundingClientRect()
          return {
            linkGap: Math.round(links.top - scene.bottom), labelGap: Math.round(links.top - label.bottom),
            linksBottom: Math.round(links.bottom), widthOverflow: document.documentElement.scrollWidth - innerWidth,
            heightOverflow: document.documentElement.scrollHeight - innerHeight,
            sceneWidth: Math.round(scene.width), noteWidth: Math.round(note.width),
          }
        })
        console.log(width + 'x' + height, state, layout)
        assert.equal(layout.widthOverflow, 0)
        if (width >= 1056) {
          assert.equal(layout.heightOverflow, 0)
          assert.ok(layout.linkGap >= 0 && layout.linkGap < 45, 'links are too far from illustration')
          assert.ok(layout.labelGap >= 0, 'lower illustration label overlaps links')
        }
        if (width === 1440 || width === 1056 || width === 390) {
          await page.screenshot({ path: `.npm-cache/browser-qa/idea-workshop-layout-${width}-${state}.png`, fullPage: true })
        }
      }
      await page.close()
    }
  } finally {
    await browser.close()
  }
})().catch(error => { console.error(error); process.exitCode = 1 })
