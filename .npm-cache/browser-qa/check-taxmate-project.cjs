const assert = require('node:assert/strict')
const { chromium } = require('./node_modules/playwright-core')

const url = 'http://127.0.0.1:5173/projects/'
const demo = 'https://taxmate-exff.vercel.app/'
const features = [
  ['Receipt capture','capture'], ['Shared trip organization','trip'],
  ['Refund status tracking','status'], ['Airport checklist','airport']
]

async function verifyFeature(page, name, id, mode) {
  const radio = page.getByRole('radio', { name, exact: true })
  assert.equal(await radio.isChecked(), true)
  const img = page.locator('.taxmate-feature-shot img')
  await img.evaluate(el => el.decode())
  assert.match(await img.evaluate(el => el.currentSrc), new RegExp('/' + id + '-' + mode + '\\.webp$'))
  assert.ok(await page.locator('.taxmate-feature-caption').textContent())
}

;(async () => {
  const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe' })
  const issues = []
  try {
    for (const [width, height, mode] of [[1440,900,'desktop'], [1056,652,'desktop'], [390,844,'mobile'], [320,700,'mobile']]) {
      const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 1, isMobile: mode === 'mobile', hasTouch: mode === 'mobile' })
      page.on('pageerror', e => issues.push(e.message))
      page.on('response', res => { if (res.status() >= 400) issues.push(res.url()) })
      await page.goto(url)
      assert.equal(await page.getByRole('heading', { name: 'TaxMate', exact: true }).isVisible(), true)
      assert.equal(await page.getByText('Photo to Excel', { exact: true }).count(), 0)
      assert.equal(await page.getByText('Local chatbot', { exact: true }).count(), 0)
      await page.locator('.taxmate-hero-art').evaluate(img => img.decode())
      await page.evaluate(() => document.fonts.ready)
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width)
      assert.equal(await page.getByRole('link', { name: 'Open the public demo' }).getAttribute('href'), demo)
      if (width === 1440 || width === 390) await page.screenshot({ path: `.npm-cache/browser-qa/taxmate-cover-${width}.png` })

      await page.getByRole('link', { name: 'See how it works' }).click()
      assert.equal(new URL(page.url()).hash, '#meet-taxmate')
      await verifyFeature(page, ...features[0], mode)
      if (mode === 'desktop') {
        await page.getByRole('radio', { name: features[0][0] }).focus()
        for (const [name, id] of features.slice(1)) {
          await page.keyboard.press('ArrowDown')
          await verifyFeature(page, name, id, mode)
        }
      } else {
        for (const [name, id] of features.slice(1)) {
          await page.locator('.taxmate-feature-picker label').filter({ hasText: name }).tap()
          await verifyFeature(page, name, id, mode)
        }
      }
      await page.locator('.taxmate-feature-picker label').filter({ hasText: 'Shared trip organization' }).click()
      await verifyFeature(page, ...features[1], mode)
      if (width === 1440 || width === 390) await page.locator('.taxmate-gallery').screenshot({ path: `.npm-cache/browser-qa/taxmate-gallery-${width}.png` })

      await page.getByText('Build notes', { exact: true }).click()
      assert.equal(await page.getByText(/separate static build/).isVisible(), true)
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width)
      const words = await page.getByRole('main').evaluate(el => el.innerText.trim().split(/\s+/).length)
      console.log(width + 'x' + height + ' ' + mode + ' · ' + words + ' words with build notes expanded')
      await page.close()
    }
    assert.deepEqual(issues, [])
    const page = await browser.newPage()
    await page.goto(url)
    await page.getByRole('link', { name: 'Open the public demo' }).click()
    await page.waitForURL(demo)
    await page.getByText('公开演示版', { exact: true }).waitFor()
    await page.getByRole('heading', { name: '韩国小旅行' }).waitFor()
    assert.equal(await page.locator('input[type=email], input[type=password]').count(), 0)
    console.log('Public demo reachable from Projects, with the sample trip available without login.')
  } finally {
    await browser.close()
  }
})().catch(error => { console.error(error); process.exitCode = 1 })

