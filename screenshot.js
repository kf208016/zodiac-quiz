const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch({
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });
  
  const page = await browser.newPage();
  await page.setViewport({ width: 1280, height: 800 });
  
  console.log('Navigating to http://localhost:8080/index.html...');
  await page.goto('http://localhost:8080/index.html', { waitUntil: 'networkidle0' });
  
  await page.screenshot({ path: '/root/zodiac-quiz-enhanced/screenshot_index.png', fullPage: false });
  console.log('Screenshot saved to /root/zodiac-quiz-enhanced/screenshot_index.png');
  
  await browser.close();
})();