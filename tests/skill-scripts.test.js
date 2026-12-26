// The skill's scripts on a machine with no browser: the self-checks say that nothing was checked,
// and the exports still work.
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';

const root = path.resolve(__dirname, '..');
const text = (f) => fs.readFileSync(path.join(root, f), 'utf8');
let tmp;
beforeAll(() => { tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'kubai-skill-')); });
afterAll(() => fs.rmSync(tmp, { recursive: true, force: true }));
const run = (script, ...args) => spawnSync(process.execPath, [path.join(root, script), ...args], { encoding: 'utf8', env: { ...process.env, CHROME: path.join(tmp, 'no-browser') } });

describe('the skill scripts without a browser', () => {
  it.each([
    ['scripts/check.mjs', '文件夹'],
    ['styles/duotone/check.mjs', 'folder'],
    ['styles/line/check.mjs', 'lock']
  ])('%s reports that nothing was checked', (script, icon) => {
    const out = path.join(tmp, script);
    const r = run(script, '--only', icon, '--out', out);
    expect(r.status).toBe(3);
    expect(r.stderr).toContain('The self-check did not run');
    expect(r.stdout).not.toMatch(/no findings|Findings/i);
    expect(fs.existsSync(path.join(out, 'findings.md'))).toBe(false);
  }, 60000);

  it.each([
    ['scripts/export.mjs', '文件夹'],
    ['styles/duotone/export.mjs', 'folder'],
    ['styles/line/export.mjs', 'lock']
  ])('%s still exports', (script, icon) => {
    const out = path.join(tmp, script);
    expect(run(script, '--only', icon, '--out', out).status).toBe(0);
    const svg = fs.readFileSync(path.join(out, `${icon}.svg`), 'utf8');
    expect(svg).toMatch(/^<svg xmlns="http:\/\/www\.w3\.org\/2000\/svg"/);
    expect(svg).not.toMatch(/NaN|undefined|class="/);
  }, 60000);
});

describe('the skill files', () => {
  it('share one browser helper', () => {
    for (const f of ['styles/duotone/chrome.mjs', 'styles/line/chrome.mjs']) expect(text(f)).toBe(text('scripts/chrome.mjs'));
  });
  it('list every module a new line or two-tone set needs', () => {
    for (const style of ['line', 'duotone']) {
      const row = text(`styles/${style}/SKILL.md`).split('\n').find((l) => l.includes('新建一套：将')).split('复制到目标位置')[0];
      const listed = [...row.matchAll(/`([\w-]+\.mjs)`/g)].map((m) => m[1]);
      const needed = listed.flatMap((f) => [...text(`styles/${style}/${f}`).matchAll(/from '\.\/([\w-]+\.mjs)'/g)].map((m) => m[1]));
      expect(needed.filter((f) => !listed.includes(f) && f !== 'page.mjs')).toEqual([]);
    }
  });
});
