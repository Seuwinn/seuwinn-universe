const assert = require('node:assert/strict')
const { chromium } = require('./node_modules/playwright-core')

const chapters = [
  ['About', 'about', 'Hi, I’m Seuwinn.', 'China Agricultural University'],
  ['Research', 'research', 'How models read molecules', 'CIDR-DDI'],
  ['Projects', 'projects', 'Things I’ve built', 'From scribbles to spreadsheets'],
  ['Interests', 'interests', 'The math inside', 'What’s in my toolbox'],
  ['Life', 'life', 'Little wins on Earth', 'CUMCM'],
]
const viewports = [[1440, 900], [1280, 720], [1366, 640], [844, 390], [568, 320], [390, 844], [320, 568]]
const origin = process.argv[2] ?? 'http://127.0.0.1:5173'

;(async () => {
  const browser = await chromium.launch({
    executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
    headless: true,
  })
  try {
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, hasTouch: true, reducedMotion: 'reduce' })
    const errors = []
    page.on('pageerror', (error) => errors.push(error.message))
    page.on('response', (response) => {
      if (response.status() >= 400) errors.push(response.status() + ' ' + response.url())
    })
    assert.equal((await page.goto(origin, { waitUntil: 'networkidle' })).status(), 200)
    const home = page.getByRole('navigation', { name: 'Explore the five planets' })
    for (const [label, id, heading] of chapters) {
      await home.getByRole('link', { name: label, exact: true }).click()
      await page.waitForURL(origin + '/' + id + '/')
      assert.equal(await page.getByRole('heading', { level: 1 }).textContent(), heading)
      assert.match(await page.title(), new RegExp('^' + label))
      assert.equal(await page.getByRole('navigation', { name: 'Planets' }).getByRole('link', { name: label }).getAttribute('aria-current'), 'page')
      assert.equal(await page.locator('dialog').count(), 0)
      await page.getByRole('link', { name: 'Back to universe' }).click()
      await page.waitForURL(origin + '/')
    }

    for (const [width, height] of viewports) {
      await page.setViewportSize({ width, height })
      assert.equal((await page.goto(origin, { waitUntil: 'domcontentloaded' })).status(), 200)
      assert.deepEqual(await page.evaluate(() => [document.documentElement.scrollWidth, document.documentElement.scrollHeight]), [width, height])
      for (const [label, id, heading, entry] of chapters) {
        const url = origin + '/' + id + '/'
        assert.equal((await page.goto(url, { waitUntil: 'domcontentloaded' })).status(), 200)
        await page.getByRole('heading', { name: heading, exact: true }).waitFor()
        assert.equal(await page.getByRole('heading', { level: 2, name: entry, exact: true }).count(), 1)
        await page.evaluate(() => document.fonts.ready)
        const layout = await page.evaluate(() => ({
          width: document.documentElement.scrollWidth,
          height: document.documentElement.scrollHeight,
          pageHeight: document.querySelector('.chapter').getBoundingClientRect().height,
          mainWidth: document.querySelector('main').scrollWidth,
          mainClientWidth: document.querySelector('main').clientWidth,
          detailsScroll: document.querySelector('main').scrollHeight > document.querySelector('main').clientHeight + 1,
          image: getComputedStyle(document.querySelector('main .artwork')).backgroundImage,
        }))
        assert.equal(layout.width, width, label + ' overflows horizontally at ' + width)
        assert.ok(layout.pageHeight >= height - 1, label + ' does not fill the view')
        assert.equal(layout.mainWidth, layout.mainClientWidth, label + ' has horizontal internal overflow')
        if (width > height) assert.equal(layout.height, height, label + ' document scroll at ' + width + 'x' + height)
        assert.ok(layout.image.includes('chapter-art.webp'), label + ' has no chapter illustration')
        if (width === 1440 || width === 844 || width === 390) {
          await page.waitForLoadState('networkidle')
          await page.screenshot({ path: '.npm-cache/browser-qa/chapter-' + id + '-' + width + 'x' + height + '.png' })
        }
        if (id === 'research') {
          const diff = page.getByRole('button', { name: 'DiffDDI', exact: true })
          await diff.focus()
          await page.keyboard.press('Enter')
          assert.equal(await diff.getAttribute('aria-pressed'), 'true')
          await page.getByRole('heading', { name: 'DiffDDI', exact: true }).waitFor()
          assert.equal(await page.getByText('Evaluation metrics', { exact: true }).count(), 1)
          await page.getByRole('button', { name: 'CIDR-DDI', exact: true }).click()
          assert.equal(await page.getByText('95.5%', { exact: true }).count(), 1)
        }
        if (id === 'projects') {
          const art = page.locator('.project-drawing .artwork')
          const before = await art.evaluate((el) => getComputedStyle(el).backgroundPosition)
          await page.getByRole('button', { name: 'Local chatbot' }).tap()
          await page.getByRole('heading', { name: 'A chatbot on my own machine', exact: true }).waitFor()
          assert.notEqual(await art.evaluate((el) => getComputedStyle(el).backgroundPosition), before)
        }
      }
      console.log('PASS all six pages at', width + 'x' + height)
    }

    await page.goto(origin + '/research/')
    await page.getByRole('navigation', { name: 'Planets' }).getByRole('link', { name: 'Projects' }).click()
    await page.waitForURL(origin + '/projects/')
    await page.goBack()
    await page.getByRole('heading', { name: 'How models read molecules' }).waitFor()
    await page.reload()
    await page.getByRole('heading', { name: 'How models read molecules' }).waitFor()
    assert.deepEqual(errors, [])
    console.log('PASS direct links, return home, reload, browser history and interactive study/project selection')
  } finally {
    await browser.close()
  }
})().catch((error) => { console.error(error); process.exitCode = 1 })
