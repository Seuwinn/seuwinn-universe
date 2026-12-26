const { chromium } = require('./node_modules/playwright-core')
;(async()=>{
 const browser = await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe'})
 const page = await browser.newPage({viewport:{width:390,height:844}})
 await page.goto('http://127.0.0.1:5173/research/cidr-ddi/#question')
 console.log(await page.locator('.molecule-file figcaption a').evaluateAll(nodes=>nodes.map(el=>{ const b=el.getBoundingClientRect(); const c=getComputedStyle(el); return [el.textContent,b.x,b.y,b.width,b.height,c.color,document.elementFromPoint(b.x+b.width/2,b.y+b.height/2)?.outerHTML.slice(0,150)]; })))
 await page.screenshot({path:'.npm-cache/browser-qa/cidr15-mobile-diagnostic.png'})
 await browser.close()
})()
