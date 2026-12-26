const assert = require('node:assert/strict')
const { chromium } = require('./node_modules/playwright-core')

const chapters = [
  ['About', 'about', "Hey, I'm Shiyun!", 'My journey so far'],
  ['Research', 'research', 'How models read molecules', 'CIDR-DDI'],
  ['Projects', 'projects', 'Things I’ve built', 'From scribbles to spreadsheets'],
  ['Interests', 'interests', 'The math inside', 'What’s in my toolbox'],
  ['Life', 'life', 'Little wins on Earth', 'CUMCM'],
]
const viewports = [[1440, 900], [1280, 720], [1366, 640], [844, 390], [568, 320], [640, 280], [390, 844], [320, 568], [320, 480]]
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
      await page.evaluate(() => document.fonts.ready)
      assert.deepEqual(await page.evaluate(() => [document.documentElement.scrollWidth, document.documentElement.scrollHeight]), [width, height])
      assert.deepEqual(await page.locator('.introduction p').allTextContents(), [
        "Hey, I'm Shiyun!",
        'A math student with a curious mind and a soft spot for little adventures.',
      ])
      const typography = await page.evaluate(() => {
        function textStyle(selector) {
          const style = getComputedStyle(document.querySelector(selector))
          return [style.fontFamily, parseFloat(style.fontSize), parseFloat(style.lineHeight)]
        }
        return {
          title: textStyle('.title'),
          lead: textStyle('.introduction p:nth-child(2)'),
          label: textStyle('.planet'),
          components: [...document.querySelectorAll('.title, .introduction, .planet-map, .planet')].map(el => {
            const { left, right, top, bottom } = el.getBoundingClientRect()
            return [el.className, left, top, right, bottom]
          }),
        }
      })
      assert.match(typography.title[0], /Caveat Brush/)
      assert.match(typography.lead[0], /system-ui/)
      assert.match(typography.label[0], /system-ui/)
      assert.ok(typography.lead[2] / typography.lead[1] >= 1.41)
      for (const [name, left, top, right, bottom] of typography.components) {
        assert.ok(left >= -1 && top >= -1 && right <= width + 1 && bottom <= height + 1, name + ' clipped at ' + width + 'x' + height + ': ' + [left, top, right, bottom].join(', '))
      }
      if (width === 1440 || width === 844 || width === 390) {
        await page.waitForLoadState('networkidle')
        await page.screenshot({ path: '.npm-cache/browser-qa/type-home-' + width + 'x' + height + '.png' })
      }
      for (const [label, id, heading, entry] of chapters) {
        const url = origin + '/' + id + '/'
        assert.equal((await page.goto(url, { waitUntil: 'domcontentloaded' })).status(), 200)
        await page.getByRole('heading', { name: heading, exact: true }).waitFor()
        const compact = width <= 736 && width > height && height <= 512
        if (!compact) assert.equal(await page.getByRole('heading', { level: 2, name: entry, exact: true }).count(), 1)
        await page.evaluate(() => document.fonts.ready)
        const layout = await page.evaluate(() => ({
          width: document.documentElement.scrollWidth,
          height: document.documentElement.scrollHeight,
          pageHeight: document.querySelector('.chapter').getBoundingClientRect().height,
          mainWidth: document.querySelector('main').scrollWidth,
          mainClientWidth: document.querySelector('main').clientWidth,
          detailsScroll: document.querySelector('main').scrollHeight > document.querySelector('main').clientHeight + 1,
          image: document.querySelector('main .artwork') ? getComputedStyle(document.querySelector('main .artwork')).backgroundImage : '',
        }))
        assert.equal(layout.width, width, label + ' overflows horizontally at ' + width)
        assert.ok(layout.pageHeight >= height - 1, label + ' does not fill the view')
        assert.equal(layout.mainWidth, layout.mainClientWidth, label + ' has horizontal internal overflow')
        if (width > height) {
          assert.equal(layout.height, height)
          const fit = await page.evaluate(() => {
            const main = document.querySelector('main')
            const frame = main.parentElement
            const rect = main.getBoundingClientRect()
            const outer = frame.getBoundingClientRect()
            window.scrollTo(1000, 1000)
            main.scrollTop = 1000
            frame.scrollTop = 1000
            return { top: rect.top, bottom: rect.bottom, frameTop: outer.top, frameBottom: outer.bottom,
              scrolls: [scrollY, main.scrollTop, frame.scrollTop],
              scale: rect.height / main.offsetHeight }
          })
          assert.ok(fit.top >= fit.frameTop - 1 && fit.bottom <= fit.frameBottom + 1, label + ' cropped at ' + width + 'x' + height + ' ' + JSON.stringify(fit))
          assert.deepEqual(fit.scrolls, [0,0,0])
          console.log(width + 'x' + height, id, fit.scale.toFixed(2))
        }
        assert.ok((compact && id === 'about') || layout.image.includes('chapter-art.webp'), label + ' has no chapter illustration')
        if (compact) {
          const next = page.getByRole('button', { name: 'Next', exact: true });
          let count = 0;
          while (await next.isEnabled()) {
            await next.click();
            await page.evaluate(() => new Promise(requestAnimationFrame));
            const fit = await page.locator('main').evaluate(el => { const box = el.getBoundingClientRect(); return { top: box.top, bottom: box.bottom, height: innerHeight, scale: box.height / el.offsetHeight }; });
            assert.ok(fit.top >= 40 && fit.bottom <= fit.height + 1, JSON.stringify(fit));
            assert.ok(fit.scale >= .79, id + ' text too small: ' + JSON.stringify(fit));
            count++;
          }
          assert.equal(count, { about: 1, research: 2, projects: 2, interests: 2, life: 4 }[id]);
          await page.getByRole('button', {name: 'Previous', exact: true}).click();
          continue;
        }
        const styles = await page.evaluate(() => ['h1', 'h2', '.entry-copy p', '.chapter-nav a'].map((selector) => {
          const { fontFamily, fontSize, lineHeight } = getComputedStyle(document.querySelector(selector))
          return [fontFamily, parseFloat(fontSize), parseFloat(lineHeight)]
        }))
        assert.match(styles[0][0], /Caveat Brush/)
        for (const [family, size, lineHeight] of styles.slice(1)) {
          assert.match(family, /system-ui/)
          assert.ok(lineHeight / size >= 1.24)
        }
        if (width === 1440 || width === 844 || width === 390) {
          await page.waitForLoadState('networkidle')
          await page.screenshot({ path: '.npm-cache/browser-qa/fit-' + id + '-' + width + 'x' + height + '.png' })
        }
        if (id === 'about' && !compact) {
          const paragraphs = [
            'A math student with a curious mind and a soft spot for little adventures.',
            'I like figuring out why things work, turning equations into code, and occasionally breaking everything in the process.',
            "Beyond math, you'll probably find me reading a book, wandering around with my camera, practicing Chinese calligraphy, or dreaming about my next trip.",
            'This little universe is where I collect the things I make, the questions I explore, and the moments I want to remember.',
          ]
          assert.deepEqual(await page.locator('.chapter-intro p').allTextContents(), paragraphs)
          assert.deepEqual(await page.locator('.education-path h3').allTextContents(), [
            '2023–2027 · China Agricultural University',
            '2027 onwards · Beihang University',
          ])
          assert.deepEqual(await page.locator('.education-path .entry-copy p').allTextContents(), [
            'Studying Mathematics and Applied Mathematics, getting lost in equations, and discovering the joy of connecting mathematics with the real world.',
            "My next adventure awaits at the School of Artificial Intelligence, where I'll continue my journey in mathematics and explore the possibilities at the intersection of math and AI.",
          ])
          const ending = page.getByText('Still learning. Still exploring. Still curious.', { exact: true })
          if (width <= height) await ending.scrollIntoViewIfNeeded()
          assert.ok(await ending.isVisible())
        }
        if (id === 'research' && !compact) {
          const diff = page.getByRole('button', { name: 'DiffDDI', exact: true })
          await diff.focus()
          await page.keyboard.press('Enter')
          assert.equal(await diff.getAttribute('aria-pressed'), 'true')
          await page.getByRole('heading', { name: 'DiffDDI', exact: true }).waitFor()
          assert.equal(await page.getByText('Evaluation metrics', { exact: true }).count(), 1)
          await page.getByRole('button', { name: 'CIDR-DDI', exact: true }).click()
          assert.equal(await page.getByText('95.5%', { exact: true }).count(), 1)
        }
        if (id === 'projects' && !compact) {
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





