const assert = require('node:assert/strict')
const { chromium } = require('./node_modules/playwright-core')

const origin = 'https://taxmate-exff.vercel.app'

;(async () => {
  const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe' })
  try {
    for (const [mode, width, height] of [['mobile', 414, 920]]) {
      const context = await browser.newContext({ viewport: { width, height }, locale: 'zh-CN', deviceScaleFactor: 1, isMobile: mode === 'mobile', hasTouch: mode === 'mobile' })
      await context.route('**/*', route => route.request().url().startsWith(origin + '/') ? route.continue() : route.abort())
      const page = await context.newPage()
      for (const [feature, hash, heading] of [
        ['capture', 'recognition', '识别体验'],
        ['trip', 'overview', '韩国小旅行'],
        ['status', 'receipts', '小票'],
        ['airport', 'airport', '离境核对']
      ]) {
        const response = await page.goto(origin + '/#' + hash)
        if (response) assert.equal(response.status(), 200)
        await page.getByRole('heading', { name: heading, exact: true }).waitFor()
        await page.getByText('公开演示版', { exact: true }).waitFor()
        if (feature === 'capture') await page.getByRole('button', { name: '查看预设识别结果' }).click()
        await page.evaluate(async () => {
          await document.fonts.ready
          await Promise.all(Array.from(document.images, img => img.decode().catch(() => {})))
        })
        await page.evaluate(() => scrollTo(0, 0))
        await page.screenshot({ path: `.npm-cache/browser-qa/taxmate-source-${feature}-${mode}.png`, animations: 'disabled' })
        console.log(`${mode} ${feature}`)
      }
      await context.close()
    }
  } finally {
    await browser.close()
  }
})().catch(error => { console.error(error); process.exitCode = 1 })



