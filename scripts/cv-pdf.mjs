// Prints the CV page to assets/Zhongqi_Xiu_CV.pdf, so that the page and the PDF always say the same thing.
//   node scripts/cv-pdf.mjs [address of the page]      (default: the local studio, http://localhost:4100/cv/)
// Needs Edge or Chrome. The studio runs this by itself whenever _pages/cv.md is saved.
import { spawn } from 'node:child_process';
import { existsSync, statSync, mkdtempSync, renameSync, readFileSync, copyFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';

const url = process.argv[2] || 'http://localhost:4100/cv/';
const out = resolve(dirname(fileURLToPath(import.meta.url)), '../assets/Zhongqi_Xiu_CV.pdf');
const browser = [
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Google/Chrome/Application/chrome.exe', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/usr/bin/google-chrome', '/usr/bin/chromium',
].find(existsSync);
if (!browser) throw new Error('Edge or Chrome was not found.');

const page = await fetch(url);
if (!page.ok || !(await page.text()).includes('cv-print-head')) throw new Error(`${url} is not the CV page (${page.status}).`);

const dir = mkdtempSync(join(tmpdir(), 'cv-pdf-')), made = join(dir, 'cv.pdf');
await new Promise((done, fail) => {
  const p = spawn(browser, ['--headless=new', '--disable-gpu', '--no-first-run', `--user-data-dir=${join(dir, 'profile')}`, '--no-pdf-header-footer', '--virtual-time-budget=8000', `--print-to-pdf=${made}`, url], { stdio: 'ignore' });
  const late = setTimeout(() => { p.kill(); fail(new Error('The browser took too long.')); }, 45000);
  p.on('error', fail); p.on('close', () => { clearTimeout(late); done(); });
});
if (!existsSync(made) || statSync(made).size < 10000) throw new Error('The PDF was not made.');
try { renameSync(made, out); } catch { copyFileSync(made, out); }
const pages = (readFileSync(out, 'latin1').match(/\/Type\s*\/Page[^s]/g) || []).length;
console.log(`${out}: ${pages || '?'} pages, ${Math.round(statSync(out).size / 1024)} kB`);
