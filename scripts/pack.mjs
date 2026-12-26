#!/usr/bin/env node
// Copyright (c) 2026 Kubai087. Licensed under the Kubai Icons License; see LICENSE.
// Packs the skill for release, from a committed revision so stray local edits never ship:
//   dist/kubai-icons-v<version>.zip           the standard skill (Claude Code, claude.ai)
//   dist/kubai-icons-v<version>-platform.zip  the same skill for marketplaces that read the
//                                             metadata fields at the top of the frontmatter
//   dist/kubai-icons-v<version>-workbuddy.zip the platform copy laid out for WorkBuddy
//                                             (open.workbuddy.cn), see workbuddy() below
//   dist/kubai-duotone-v<version>.zip         the two-tone style on its own (styles/duotone/
//   dist/kubai-duotone-v<version>-platform.zip  with the LICENSE), versioned by its own SKILL.md
//   dist/kubai-line-v<version>.zip            the line style on its own (styles/line/ with the
//   dist/kubai-line-v<version>-platform.zip     LICENSE), versioned by its own SKILL.md
//
//   node scripts/pack.mjs [--ref HEAD] [--out dist]
//
// Each version comes from metadata.version in that skill's SKILL.md. Needs git, tar and zip.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const opt = (name, fallback) => { const i = args.indexOf(name); return i >= 0 ? args[i + 1] : fallback; };
const ref = opt('--ref', 'HEAD');
const out = path.resolve(opt('--out', path.join(root, 'dist')));

// What the skill needs at run time; the README media, history and repository tooling stay out.
const FILES = ['SKILL.md', 'PROMPT.md', 'LICENSE', 'README.md', 'index.html', 'src', 'scripts/check.mjs', 'scripts/chrome.mjs', 'scripts/measure.js', 'scripts/export.mjs', 'styles'];

// The files of the two styles that are also skills of their own. Maintainer tools in those
// folders are not listed, so they stay out.
const DUOTONE_FILES = ['SKILL.md', 'GUIDE.md', 'CHANGELOG.md', 'kit.mjs', 'icons.mjs', 'motion.mjs', 'motions.mjs', 'check.mjs', 'export.mjs', 'chrome.mjs'];
const LINE_FILES = ['SKILL.md', 'GUIDE.md', 'CHANGELOG.md', 'CATALOG.md', 'kit.mjs', 'smooth.mjs', 'styles.mjs', 'spacing.mjs', 'parts.mjs', 'variants.mjs', 'icons.mjs', 'ai.mjs', 'set', 'catalog.mjs', 'catalog-md.mjs', 'motion.mjs', 'check.mjs', 'optical.mjs', 'pixel.mjs', 'sliver.mjs', 'stub.mjs', 'bite.mjs', 'poke.mjs', 'arrow.mjs', 'passed.mjs', 'bends.mjs', 'tint.mjs', 'tidy.mjs', 'ends.mjs', 'sheet.mjs', 'frames.html', 'frames.mjs', 'preview.mjs', 'export.mjs', 'chrome.mjs', 'build.mjs', 'page.html', 'page.css', 'page.mjs'];

// What WorkBuddy shows on the listing and asks for in the frontmatter, besides the metadata fields.
const WORKBUDDY = `examples_zh:
- "用分层动态风格画一个日历图标，悬停时翻页"
- "用双色面性风格画一组购物图标：购物车、优惠券、钱包"
- "画一个线性的搜索图标，导出静态 SVG"
examples_en:
- "Draw a layered animated calendar icon that flips a page on hover"
- "Draw a set of two-tone shopping icons: cart, coupon and wallet"
- "Draw a line-style search icon and export it as static SVG"
author: "Kubai"
`;
const WORKBUDDY_MAX = 3 * 1024 * 1024;

const git = (...a) => execFileSync('git', ['-C', root, ...a], { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });

// Every file under dir, as paths relative to it.
const walk = (dir, at = '') => fs.readdirSync(path.join(dir, at), { withFileTypes: true })
  .flatMap((e) => (e.isDirectory() ? walk(dir, path.join(at, e.name)) : [path.join(at, e.name)]));

// Lays the unpacked platform copy in from out again in to, the way WorkBuddy accepts it: SKILL.md
// at the root of the zip and folders one level deep. styles/duotone/ and styles/line/ move to
// duotone/ and line/, and line/set/<category>.mjs becomes line/set-<category>.mjs.
// WorkBuddy also takes a zip with more than one SKILL.md for several skills and rejects it, so
// the SKILL.md of each style becomes a plain document, STYLE.md without the frontmatter, and the
// main SKILL.md presents the styles as its own. Nothing else changes besides paths; a path that
// no longer resolves, or a sentence that is no longer there to change, stops the pack.
function workbuddy(from, to) {
  const sets = new Set(fs.readdirSync(path.join(from, 'styles/line/set')));
  for (const file of walk(from)) {
    const [, style, top] = file.match(/^styles\/(duotone|line)\/([^/]+)/) ?? [];
    if (style && !(style === 'line' ? LINE_FILES : DUOTONE_FILES).includes(top)) continue;
    const inSet = file.startsWith('styles/line/set/');
    const target = path.join(to, file.replace(/^styles\/line\/set\//, 'line/set-').replace(/^styles\//, '')
      .replace(/^(duotone|line)\/SKILL\.md$/, '$1/STYLE.md'));
    let text = fs.readFileSync(path.join(from, file), 'utf8');
    if (inSet) {
      text = text.replace(/(['"])\.\/([\w-]+\.mjs)\1/g, (all, q, name) => (sets.has(name) ? `${q}./set-${name}${q}` : all))
        .replace(/(['"])\.\.\/([\w-]+\.mjs)\1/g, '$1./$2$1');
    }
    // The changelogs tell where things were at the time.
    if (path.basename(file) !== 'CHANGELOG.md') {
      text = text.replace(/styles\/(duotone|line)(?![\w-])/g, '$1');
      // The folder on its own (`set/`) reads as the files, a path into it as the renamed file.
      if (style === 'line') text = text.replace(/(?<![\w-])set\/(?=[\s`.,:]|$)/gm, 'set-*.mjs').replace(/(?<![\w-])set\//g, 'set-');
    }
    if (style && top === 'SKILL.md') text = text.replace(/^---\n[\s\S]*?\n---\n+/, '');
    if (style && top !== 'CHANGELOG.md') text = text.replaceAll('SKILL.md', 'STYLE.md');
    if (file === 'SKILL.md') {
      const change = (from, to) => {
        if (text.search(from) < 0) throw new Error(`SKILL.md has nothing that matches ${from}; update workbuddy() to its new wording.`);
        text = text.replace(from, to);
      };
      change(/^(---\n[\s\S]*?\n)---\n/, (all, front) => `${front}${WORKBUDDY}---\n`);
      change(/（单独的 skill `kubai-(?:duotone|line)`）/g, '');
      change(/双色面性风格是独立的 skill（`kubai-duotone`），文件位于 `duotone\/`；线性风格也是独立的 skill（`kubai-line`），文件位于 `line\/`。/, '双色面性风格的文件位于 `duotone/`，线性风格的文件位于 `line/`。');
      change(/各自目录中的 `SKILL\.md`/g, '各自目录中的 `STYLE.md`');
      change(/(duotone|line)\/SKILL\.md/g, '$1/STYLE.md');
    }
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(target, text);
  }
  for (const file of walk(to)) {
    if (file.split(path.sep).length > 2) throw new Error(`WorkBuddy allows one level of folders: ${file}`);
    if (file !== 'SKILL.md' && path.basename(file).toLowerCase() === 'skill.md') throw new Error(`WorkBuddy allows one SKILL.md: ${file}`);
    if (!file.endsWith('.mjs')) continue;
    for (const [, spec] of fs.readFileSync(path.join(to, file), 'utf8').matchAll(/(?:from|import)\s*\(?\s*['"](\.[^'"]+)['"]/g)) {
      if (!fs.existsSync(path.join(to, path.dirname(file), spec))) throw new Error(`${file} imports ${spec}, which is not in the WorkBuddy zip.`);
    }
  }
}

// Packs one skill: dir is its folder in the repository ('' for the root), files what goes in,
// extra files from elsewhere in the repository (path in the zip -> path in the repository).
// listed: also make the WorkBuddy zip, for the skill that is listed there.
function pack(name, dir, files, { extra = {}, listed = false } = {}) {
  const at = (f) => (dir ? `${dir}/${f}` : f);
  const skill = git('show', `${ref}:${at('SKILL.md')}`);
  const front = skill.match(/^---\n([\s\S]*?)\n---\n/);
  if (!front) throw new Error(`${at('SKILL.md')} has no frontmatter.`);
  const meta = front[1].match(/^metadata:\n((?: {2}.*\n?)+)/m);
  if (!meta) throw new Error(`${at('SKILL.md')} has no metadata block.`);
  const version = meta[1].match(/^ {2}version: "?([^"\n]+)"?$/m)?.[1];
  if (!version) throw new Error(`${at('SKILL.md')} has no metadata.version.`);

  const work = fs.mkdtempSync(path.join(os.tmpdir(), `${name}-pack-`));
  try {
    fs.mkdirSync(out, { recursive: true });
    const base = `${name}-v${version}`;
    const standard = path.join(out, `${base}.zip`);
    const platform = path.join(out, `${base}-platform.zip`);
    fs.rmSync(standard, { force: true });
    fs.rmSync(platform, { force: true });
    // The skill's files from the committed tree, its folder becoming the zip's top folder.
    const tar = path.join(work, 'skill.tar');
    git('archive', '--format=tar', `--prefix=${name}/`, '-o', tar, dir ? `${ref}:${dir}` : ref, ...files);
    execFileSync('tar', ['-xf', tar, '-C', work]);
    fs.rmSync(tar);
    for (const [to, from] of Object.entries(extra)) fs.writeFileSync(path.join(work, name, to), git('show', `${ref}:${from}`));
    execFileSync('zip', ['-q', '-r', '-X', standard, name], { cwd: work });

    // The platform copy lifts every metadata field to the top level of the frontmatter.
    const lifted = meta[1].split('\n').filter(Boolean).map((line) => line.slice(2)).join('\n') + (meta[0].endsWith('\n') ? '\n' : '');
    fs.writeFileSync(path.join(work, name, 'SKILL.md'), skill.replace(front[0], `---\n${front[1].replace(meta[0], lifted)}\n---\n`));
    execFileSync('zip', ['-q', '-r', '-X', platform, name], { cwd: work });

    const zips = [standard, platform];
    if (listed) {
      const flat = path.join(work, 'workbuddy');
      const zip = path.join(out, `${base}-workbuddy.zip`);
      fs.rmSync(zip, { force: true });
      workbuddy(path.join(work, name), flat);
      execFileSync('zip', ['-q', '-r', '-X', zip, 'SKILL.md', '.'], { cwd: flat });
      if (fs.statSync(zip).size > WORKBUDDY_MAX) throw new Error(`${path.basename(zip)} is over WorkBuddy's 3 MB limit.`);
      zips.push(zip);
    }
    for (const file of zips) console.log(`${path.relative(root, file)}: ${(fs.statSync(file).size / 1024).toFixed(0)} KB`);
  } finally {
    fs.rmSync(work, { recursive: true, force: true });
  }
}

// The notices of the projects some line icons follow, for the skills that hold them.
const NOTICES = { 'THIRD-PARTY-NOTICES.txt': 'licenses/THIRD-PARTY-NOTICES.txt' };

pack('kubai-icons', '', FILES, { extra: NOTICES, listed: true });
// The two-tone style as its own skill: the folder as it is in the repository, plus the license.
pack('kubai-duotone', 'styles/duotone', DUOTONE_FILES, { extra: { LICENSE: 'LICENSE' } });
// The line style as its own skill, the same way.
pack('kubai-line', 'styles/line', LINE_FILES, { extra: { LICENSE: 'LICENSE', ...NOTICES } });
