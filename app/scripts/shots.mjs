// Screenshot proof for the Astryx redesign: node scripts/shots.mjs <url> [outDir]
import { chromium } from 'playwright';
import { mkdir } from 'node:fs/promises';

const url = process.argv[2] ?? 'http://127.0.0.1:4173';
const outDir = process.argv[3] ?? 'shots';
const tabs = ['orders', 'expenses', 'roi', 'settings'];
const viewports = [
  { name: 'phone', width: 390, height: 844, theme: 'light' },
  { name: 'phone-dark', width: 390, height: 844, theme: 'dark' },
  { name: 'phone-xlarge', width: 390, height: 844, theme: 'light', textSize: 'xlarge' },
  { name: 'desktop', width: 1280, height: 900, theme: 'light' },
];

const labels = {
  BM: { orders: 'Pesanan', expenses: 'Belanja', roi: 'Untung', settings: 'Tetapan' },
};

await mkdir(outDir, { recursive: true });
const browser = await chromium.launch();

for (const vp of viewports) {
  const context = await browser.newContext({ viewport: { width: vp.width, height: vp.height } });
  const store = JSON.stringify({
    version: 1,
    language: 'BM',
    orders: [],
    expenses: [],
    settings: { theme: vp.theme, textSize: vp.textSize ?? 'standard', font: 'sans', reduceMotion: false, highContrast: false },
  });
  await context.addInitScript((payload) => {
    window.localStorage.setItem('bukuos_v1', payload);
    window.localStorage.setItem('bukuos_addtohome_dismissed', '1');
  }, store);

  const page = await context.newPage();
  await page.goto(url, { waitUntil: 'networkidle' });
  for (const tab of tabs) {
    await page.getByRole('button', { name: labels.BM[tab] }).filter({ visible: true }).first().click();
    await page.waitForTimeout(250);
    await page.screenshot({ path: `${outDir}/${vp.name}-${tab}.png`, fullPage: true });
  }
  await context.close();
}

await browser.close();
console.log(`shots written to ${outDir}`);
