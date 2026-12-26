const { chromium } = require('./node_modules/playwright-core')

;(async () => {
  const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true })
  try {
    const page = await browser.newPage({ viewport: { width: 1366, height: 768 } })
    const response = await page.goto('https://www.xiaohongshu.com/explore/6aa3c51f000000002601b1e1?xsec_token=ABosna5eizZFXJuslsioXKubeV0N91bxUp2VuX3ufQmIU=&xsec_source=pc_search&source=web_explore_feed', { waitUntil: 'domcontentloaded', timeout: 12000 })
    console.log(response?.status(), new URL(page.url()).pathname, await page.title())
    await page.locator('video').first().waitFor({ state: 'visible', timeout: 7000 }).catch(() => {})
    await page.screenshot({ path: '.npm-cache/browser-qa/reference-view.png' })
    console.log(await page.locator('video').evaluateAll((videos) => videos.map((v) => [v.videoWidth, v.videoHeight, v.duration, v.readyState])))
    const text = ''
    console.log(text.slice(0, 650))
  } finally {
    await browser.close()
  }
})().catch((error) => { console.log(String(error).split('\n')[0].split('?')[0]); process.exitCode = 1 })

