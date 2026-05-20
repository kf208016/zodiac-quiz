const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch({
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });
  
  const pages = [
    { url: 'http://localhost:8080/quiz.html', name: 'quiz' },
    { url: 'http://localhost:8080/natal.html', name: 'natal' },
    { url: 'http://localhost:8080/compatibility.html', name: 'compatibility' },
    { url: 'http://localhost:8080/horoscope.html', name: 'horoscope' },
    { url: 'http://localhost:8080/knowledge.html', name: 'knowledge' }
  ];
  
  for (const p of pages) {
    const page = await browser.newPage();
    await page.setViewport({ width: 1280, height: 800 });
    
    console.log(`Capturing ${p.name}...`);
    await page.goto(p.url, { waitUntil: 'networkidle0' });
    await page.screenshot({ path: `/root/zodiac-quiz-enhanced/screenshot_${p.name}.png`, fullPage: false });
    await page.close();
  }
  
  await browser.close();
  console.log('All screenshots captured!');
})();