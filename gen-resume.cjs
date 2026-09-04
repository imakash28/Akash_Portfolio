const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('file://' + path.resolve(__dirname, 'resume-template.html'));
  const tmpPath = path.resolve(__dirname, 'public', 'Akash_Maurya_Resume.tmp.pdf');
  const finalPath = path.resolve(__dirname, 'public', 'Akash_Maurya_Resume.pdf');
  await page.pdf({
    path: tmpPath,
    format: 'Letter',
    printBackground: true,
    margin: { top: '0in', bottom: '0in', left: '0in', right: '0in' },
  });
  await browser.close();
  try {
    fs.renameSync(tmpPath, finalPath);
    console.log('PDF generated at', finalPath);
  } catch (err) {
    console.log('Generated tmp PDF but could not replace the locked target:', finalPath);
    console.log('Reason:', err.message);
    console.log('Temp file left at:', tmpPath);
  }
})();
