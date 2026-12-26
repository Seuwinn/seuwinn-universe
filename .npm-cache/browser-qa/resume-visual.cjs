const { chromium } = require('./node_modules/playwright-core')
;(async () => {
  const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe' })
  try {
    const page = await browser.newPage({ viewport: { width: 844, height: 390 }, hasTouch: true })
    await page.goto('http://127.0.0.1:5173/', { waitUntil: 'networkidle' })
    await page.getByRole('button', { name: 'Research', exact: true }).tap()
    await page.getByRole('dialog').waitFor({ state: 'visible' })
    await page.screenshot({ path: '.npm-cache/browser-qa/resume-research-initial.png' })
  } finally {
    await browser.close()
  }
})().catch((error) => { console.error(error); process.exitCode = 1 })
