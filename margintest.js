const puppeteer = require('puppeteer-core');
const fs = require('fs');

function pageHtml(margin) {
  return `<!doctype html><html><head><meta charset="utf-8"><style>
  @page{size:A4;margin:${margin}}
  body{font:12pt sans-serif;margin:0}
  .box{padding:8mm;border:1px solid #333}
  p{margin:0 0 6mm}
  </style></head><body><div class="box">
  ${Array.from({length: 40}, (_, i) => `<p>Line ${i + 1} of the test document. The quick brown fox jumps over the lazy dog.</p>`).join('')}
  </div></body></html>`;
}

(async () => {
  const browser = await puppeteer.launch({
    executablePath: '/usr/bin/google-chrome',
    headless: 'new',
    args: ['--no-sandbox', '--disable-dev-shm-usage']
  });
  const out = [];
  for (const margin of ['0', '3mm', '5mm', '9mm 8mm']) {
    const page = await browser.newPage();
    await page.setContent(pageHtml(margin), { waitUntil: 'load' });
    const buf = await page.pdf({ format: 'A4', printBackground: true, displayHeaderFooter: true, preferCSSPageSize: true });
    const f = `/tmp/margin-${margin.replace(/\s/g, '_')}.pdf`;
    fs.writeFileSync(f, buf);
    out.push([margin, f]);
    await page.close();
  }
  await browser.close();
  console.log(JSON.stringify(out));
})();
