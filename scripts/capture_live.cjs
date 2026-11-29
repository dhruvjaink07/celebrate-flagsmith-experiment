const puppeteer = require('/Users/phodeco/.npm/_npx/702923228c2ce1e6/node_modules/puppeteer-core');
const fs = require('fs');

async function capture() {
  const browser = await puppeteer.launch({
    executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
    defaultViewport: { width: 1920, height: 1080, deviceScaleFactor: 1 }
  });

  const page = await browser.newPage();
  console.log('Navigating to live Celebrate production page...');
  await page.goto('https://dhruvjaink07.github.io/celebrate-flagsmith-experiment/', {
    waitUntil: 'networkidle2'
  });
  await new Promise(r => setTimeout(r, 2000));

  fs.mkdirSync('brag-output/captures', { recursive: true });

  // 1. Initial State: Control Variant
  await page.screenshot({ path: 'brag-output/captures/01_hero_control.png' });
  console.log('✓ Captured 01_hero_control.png');

  // 2. Click 'Test Benefit' to switch variant
  const buttons = await page.$$('button');
  for (const btn of buttons) {
    const text = await page.evaluate(el => el.textContent, btn);
    if (text.includes('Test Benefit')) {
      await btn.click();
      console.log('✓ Clicked Test Benefit');
      break;
    }
  }
  await new Promise(r => setTimeout(r, 1200));
  await page.screenshot({ path: 'brag-output/captures/02_hero_benefit.png' });
  console.log('✓ Captured 02_hero_benefit.png');

  // 3. Click Hero CTA ("Plan my celebration in 2 minutes")
  const ctaBtn = await page.$('#hero-cta-button');
  if (ctaBtn) {
    await ctaBtn.click();
    console.log('✓ Clicked hero CTA');
    await new Promise(r => setTimeout(r, 1500));
    await page.screenshot({ path: 'brag-output/captures/03_cta_clicked.png' });
    console.log('✓ Captured 03_cta_clicked.png');
  }

  // 4. Fill Waitlist form & submit
  const emailInput = await page.$('input[type="email"]');
  if (emailInput) {
    await emailInput.type('celebrate.vip@example.com', { delay: 40 });
    const waitlistBtn = await page.$('.waitlist-btn');
    if (waitlistBtn) {
      await waitlistBtn.click();
      console.log('✓ Submitted waitlist');
      await new Promise(r => setTimeout(r, 1500));
      await page.screenshot({ path: 'brag-output/captures/04_waitlist_and_telemetry.png' });
      console.log('✓ Captured 04_waitlist_and_telemetry.png');
    }
  }

  // 5. Navigate to A/B Results Dashboard
  await page.goto('https://dhruvjaink07.github.io/celebrate-flagsmith-experiment/#results', {
    waitUntil: 'networkidle2'
  });
  await new Promise(r => setTimeout(r, 2000));
  await page.screenshot({ path: 'brag-output/captures/05_results_dashboard.png' });
  console.log('✓ Captured 05_results_dashboard.png');

  await browser.close();
  console.log('All real live page captures completed successfully!');
}

capture().catch(err => {
  console.error('Capture error:', err);
  process.exit(1);
});
