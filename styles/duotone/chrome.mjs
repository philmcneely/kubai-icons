// Copyright (c) 2026 Kubai087. Licensed under the Kubai Icons License; see LICENSE.
// The headless browser the scripts share: finds one that works, takes screenshots and reads
// what a page computes. Chrome, Chromium and Edge all do. They run with a temporary profile and
// open no window. CHROME overrides the browser path.
//
// The same file sits in scripts/, styles/duotone/ and styles/line/, since each of them also
// works on its own; change the three together.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

/** Exit status of a script that could not run for want of a browser. */
export const NO_BROWSER = 3;

const HELP = `The self-check did not run. To get a browser, try one of these once:
  npx --yes playwright install chromium     (found on its own afterwards; on Linux add --with-deps when libraries are missing)
  npx --yes @puppeteer/browsers install chrome-headless-shell@stable     (set CHROME to the path it prints)
If neither works, go on without the self-check as SKILL.md says, and tell the user it was not run.`;

const list = (dir) => { try { return fs.readdirSync(dir).sort().reverse().map((f) => path.join(dir, f)); } catch { return []; } };

// Where browsers are installed, in the order they are tried.
function candidates() {
  const env = process.env, home = os.homedir();
  const windows = ['PROGRAMFILES', 'PROGRAMFILES(X86)', 'LOCALAPPDATA'].map((v) => env[v]).filter(Boolean);
  const named = ['google-chrome', 'google-chrome-stable', 'chromium', 'chromium-browser', 'chrome-headless-shell', 'microsoft-edge', 'microsoft-edge-stable'];
  const playwright = [env.PLAYWRIGHT_BROWSERS_PATH, path.join(home, '.cache/ms-playwright'), path.join(home, 'Library/Caches/ms-playwright'), env.LOCALAPPDATA && path.join(env.LOCALAPPDATA, 'ms-playwright')]
    .filter(Boolean).flatMap(list).filter((d) => /chromium/.test(path.basename(d))).flatMap(list)
    .flatMap((d) => ['chrome', 'chrome.exe', 'headless_shell', 'headless_shell.exe', 'chrome-headless-shell', 'chrome-headless-shell.exe',
      'Chromium.app/Contents/MacOS/Chromium', 'Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing'].map((f) => path.join(d, f)));
  return [...new Set([
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/Applications/Chromium.app/Contents/MacOS/Chromium',
    '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
    ...windows.map((d) => path.join(d, 'Google', 'Chrome', 'Application', 'chrome.exe')),
    ...(process.platform === 'win32' ? [] : (env.PATH || '').split(path.delimiter).concat('/usr/bin', '/snap/bin').flatMap((d) => named.map((f) => path.join(d, f)))),
    ...playwright,
    ...windows.map((d) => path.join(d, 'Microsoft', 'Edge', 'Application', 'msedge.exe'))
  ])].filter((p) => { try { return fs.statSync(p).isFile(); } catch { return false; } });
}

// A new profile fetches updates when it first starts, which can hold a page up for good.
const QUIET = ['--no-first-run', '--no-default-browser-check', '--disable-background-networking', '--disable-component-update',
  '--disable-default-apps', '--disable-extensions', '--disable-sync'];

// One profile serves a whole run, which is faster and steadier than one for every page.
let profile;
const dropProfile = () => {
  if (profile) try { fs.rmSync(profile, { recursive: true, force: true, maxRetries: 5 }); } catch { /* the system clears its temporary folder */ }
  profile = undefined;
};
process.on('exit', dropProfile);

function launch(browser, page, args, options) {
  profile ??= fs.mkdtempSync(path.join(os.tmpdir(), 'kubai-profile-'));
  return execFileSync(browser, ['--headless=new', '--disable-gpu', ...QUIET,
    ...(process.platform === 'linux' && process.getuid?.() === 0 ? ['--no-sandbox'] : []),
    `--user-data-dir=${profile}`, ...args, pathToFileURL(page).href], { stdio: ['ignore', 'pipe', 'ignore'], maxBuffer: 512 * 1024 * 1024, ...options });
}

// Runs a launch and tries it once more, with a new profile, when it fails or gives nothing: a
// profile still in use hands the page to the browser that has it, which then prints nothing.
function sure(run) {
  try { return run(); } catch { dropProfile(); return run(); }
}

function withFile(html, run) {
  const work = fs.mkdtempSync(path.join(os.tmpdir(), 'kubai-page-'));
  try {
    const page = path.join(work, 'page.html');
    fs.writeFileSync(page, html);
    return run(page);
  } finally {
    fs.rmSync(work, { recursive: true, force: true, maxRetries: 5 });
  }
}

// Whether a browser runs scripts and prints the page, or why not.
const fault = (browser) => withFile('<!doctype html><script>document.title = "works " + 6 * 7</script>', (page) => {
  try {
    return sure(() => {
      if (!/works 42/.test(launch(browser, page, ['--dump-dom'], { encoding: 'utf8', timeout: 30000 }))) throw Object.assign(new Error(), { code: 'SILENT' });
      return '';
    });
  } catch (e) {
    dropProfile();
    return e.code === 'SILENT' ? 'starts but prints no page' : e.code === 'ETIMEDOUT' ? 'did not answer in 30 s' : `does not start (${e.code || `exit ${e.status}`})`;
  }
});

let found;
/** The path of a browser that works. Throws, saying what was tried, when there is none. */
export function findChrome() {
  if (found) return found;
  const tried = [];
  for (const browser of process.env.CHROME ? [process.env.CHROME] : candidates()) {
    const why = fault(browser);
    // Scripts started by this one use the same browser without looking again.
    if (!why) return (process.env.CHROME = found = browser);
    tried.push(`  ${browser}: ${why}`);
  }
  throw Object.assign(new Error(`No working headless browser.\n${tried.length ? `Tried:\n${tried.join('\n')}\n` : 'Found no Chrome, Chromium or Edge.\n'}${HELP}`), { noBrowser: true });
}

/** Like findChrome, but ends the script with the message and the status NO_BROWSER. */
export function needChrome() {
  try { return findChrome(); } catch (e) {
    if (!e.noBrowser) throw e;
    console.error(e.message);
    process.exit(NO_BROWSER);
  }
}

/** Screenshots an HTML file at the given CSS size. args are more switches for the browser. */
export function shoot(page, file, { width, height, scale = 1, budget = 2000, args = [] }) {
  const target = path.resolve(file), browser = findChrome();
  sure(() => {
    fs.rmSync(target, { force: true });
    launch(browser, page, ['--hide-scrollbars', `--force-device-scale-factor=${scale}`, `--window-size=${Math.ceil(width)},${Math.ceil(height)}`,
      `--virtual-time-budget=${budget}`, ...args, `--screenshot=${target}`], { stdio: 'ignore', timeout: 60000 });
    if (!fs.existsSync(target) || !fs.statSync(target).size) throw new Error(`The browser wrote no screenshot: ${target}`);
  });
}

/** The DOM of an HTML file after its scripts ran, as text. */
export function dump(page, { budget = 3000, args = [], timeout = 60000 } = {}) {
  const browser = findChrome();
  return sure(() => {
    const dom = launch(browser, page, [`--virtual-time-budget=${budget}`, ...args, '--dump-dom'], { encoding: 'utf8', timeout });
    if (!/<html/i.test(dom)) throw new Error(`The browser printed no page for ${page}.`);
    return dom;
  });
}

/** Renders an HTML string to a PNG of the given CSS size. */
export const screenshot = (html, file, size) => withFile(html, (page) => shoot(page, file, size));

/** Loads a page whose script writes JSON into <pre id="out">, and returns that JSON. */
export function evaluate(html) {
  // A full set of several hundred icons writes a page of many megabytes, and takes longer to measure.
  const m = withFile(html, (page) => dump(page, { budget: 30000, timeout: 600000 })).match(/<pre id="out">([\s\S]*?)<\/pre>/);
  if (!m) throw new Error('The measuring page wrote no result.');
  return JSON.parse(m[1].replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&'));
}
