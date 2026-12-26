#!/usr/bin/env node
// Self-check for the SF-style line set (GUIDE.md §6). Renders in headless Chrome and writes to
// check-out/:
//   sheet.png      every icon over the keylines, five weights, fill, modes, 24/16px
//   keylines.png   every icon over the keylines with its parts coloured by role
//   frames.png     every hover motion as ten frames (bold, the heaviest case); frames-1.png ...
//                  for more icons than fit one page
//   findings.md    what can be measured, then the planned and measured weights of every icon:
//     keyline  the outline (regular) misses its key shape by more than 0.4 on an axis it must
//              fill (fit: both, or only x / y for objects long in life), after taking off the
//              icon's declared optical shift (nudge)
//     canvas   ink outside 1..23 at any weight (the padding is 2; 1 is the hard stop)
//     clear    two separate parts closer than 1.5 without touching (they either join or keep
//              clear space)
//     weight   a role's share of ink differs from the icon's planned weights by more than 0.08
//     primary  no part is marked primary, or the primary takes under 15% of the ink
//     stroke   a line or outline drawn at another width than the icon's stroke
//     reach    a motion frame puts ink outside the canvas 0..24
//     pixel    at regular (stroke 2), a straight horizontal or vertical edge off the pixel grid
//     size     how large it looks (square root of the ink's convex hull) is under LOOK.min, or a
//              long object (fit) is narrower than LOOK allows (GUIDE.md §1.2.1)
//     counter  a detail inside the outline it sits on is closer to it than counterOf (§1.2.1)
//     optical  the optical centre (halfway between the box centre and the centre of the filled
//              silhouette) more than 0.75 from the canvas centre; icons on a base (anchor:
//              'base') only across. Variants follow their base icon and are not measured.
//     bite     with flat line ends, a clear band takes one side of a stroke and leaves a thin strip
//              of it, or shaves an edge it only just reaches (bite.mjs)
//     stub     in the line variants, a cut leaves a scrap of a line or outline on its own
//     poke     in the line variants, a line's round cap pokes through the stroke it ends on
//     stray    in the line variants, a detail runs out past the outline it sits on (its centre
//              line leaves the outline's centre line by more than STRAY)
//     arrow    the head of a curved arrow is turned away from the curve's direction at its tip
//     sliver   in the fill variant, a knock-out leaves a rim or scrap of ink thinner than three
//              quarters of a stroke (at any checked stroke): it should stay inside with a rim of
//              one stroke, or run out through the edge (ends: 'in' / 'out', GUIDE.md §4.1)
//
//   node check.mjs [--only a,b] [--changed] [--style name]
//   --changed checks only the icons that are not as they last passed (passed.mjs); each run
//   remembers the icons it found nothing wrong with in check-out/passed.json
//   --style draws the set in a style of styles.mjs (round is the set as designed), writes to
//   check-out/style-<name>/ and leaves passed.json alone. It adds two checks:
//     hand     a rounded corner drawn by hand, which no style can change (bends.mjs)
//     tint     in solid-tint, the straight line that closes an open shell's fill shows (tint.mjs)
//   style-check.mjs runs it for several styles and compares them with round.
//   In a style other than round, four checks measure what the style itself does as part of the
//   style (ALLOWED below, also written into findings.md); round is checked as before:
//     pixel    not for a layer the fit made smaller; a layer the fit moved by half units may
//              have its edges on the grid where they were before the move; an edge on the grid in
//              round may sit off it by the amount the style's spacing differs from round's
//              (pixel.mjs)
//     keyline  on a side where the ink passes the key shape, what the style's corners add there
//              is taken off: the ink box of the icon in the style before any fit, against the
//              same icon drawn without the style's corner radii and mitered joins (so a point
//              counts for exactly its squared corner and the miter reach of the stroke at its
//              angle, and nothing else does); on a side that falls short, what the fit took
//              there. A fit that leaves more than 0.4 between the ink and the room it was fitted
//              into (canvas 1..23, or round's ink box) on every side is reported: it made the icon
//              smaller than it had to.
//     (parts the style draws closer, spacing.mjs, are taken off alike: from a side that falls
//     short, half of it from the size, and half of what one side gives more from the centre)
//     size     the least size is stroke + k x (LOOK.min - stroke) for an icon the fit scaled by k
//              (the whole icon's scale times the smallest scale of a part)
//     weight   against the share measured in round on the same page, not the planned weights
//              (plans are written for round); the tolerance stays 0.08
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync, spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { render, layersOf, miterTips, WEIGHTS, STROKES, keyBox, clearOf, counterOf, LOOK, ROLE_NAME, activeStyle, withStyle, inkBoxOf, fitsOf, levelTips } from './kit.mjs';
import { ALL } from './icons.mjs';
import { audit } from './pixel.mjs';
import { measure } from './optical.mjs';
import { slivers } from './sliver.mjs';
import { stubs } from './stub.mjs';
import { bites } from './bite.mjs';
import { pokes, strays } from './poke.mjs';
import { heads, TURN } from './arrow.mjs';
import { screenshot, evaluate, needChrome, NO_BROWSER } from './chrome.mjs';
import { changed, record } from './passed.mjs';
import { hasStyle } from './styles.mjs';
import { spaced } from './spacing.mjs';
import { handCorners } from './bends.mjs';
import { tintLeaks } from './tint.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2);
// --style: run again with LINE_STYLE set, so this script, the ones it starts and the modules they
// load all draw in that style (smooth.mjs reads it when it loads)
const style = args.includes('--style') ? args[args.indexOf('--style') + 1] : null;
if (style && !hasStyle(style)) throw new Error(`No style named ${style} in styles.mjs.`);
if (style && args.includes('--changed')) throw new Error('--changed compares with the set as designed; leave it out with --style.');
if (style && process.env.LINE_STYLE !== style) {
  const outArgs = args.includes('--out') ? [] : ['--out', path.join(here, 'check-out', `style-${style}`)];
  const run = spawnSync('node', [fileURLToPath(import.meta.url), ...args, ...outArgs], { stdio: 'inherit', env: { ...process.env, LINE_STYLE: style } });
  process.exit(run.status ?? 1);
}
// --out dir writes everything there instead of check-out/, so several checks can run at once
const out = args.includes('--out') ? path.resolve(args[args.indexOf('--out') + 1]) : path.join(here, 'check-out');
fs.mkdirSync(out, { recursive: true });
let onlyArg = args.includes('--only') ? args[args.indexOf('--only') + 1] : '';
for (const n of onlyArg ? onlyArg.split(',') : []) if (!ALL[n]) throw new Error(`No icon named ${n}`);
// --changed: only the icons (of --only, or of the whole set) not passed as they are now (passed.mjs)
if (args.includes('--changed')) {
  const todo = changed(ALL, onlyArg ? onlyArg.split(',') : undefined);
  if (!todo.length) { console.log('Nothing changed since the last passing check.'); process.exit(0); }
  // the optical check needs at least one base icon on the page
  if (!todo.some((n) => !ALL[n].kind)) todo.push('file-text');
  console.log(`Checking ${todo.length} changed icon(s): ${todo.slice(0, 20).join(', ')}${todo.length > 20 ? ' …' : ''}`);
  onlyArg = todo.join(',');
}
const names = onlyArg ? onlyArg.split(',') : Object.keys(ALL);
// Without a browser or esbuild nothing is checked: say so, with status 3, before anything is written.
needChrome();
try { await import('esbuild'); } catch {
  console.error('The self-check did not run: it needs esbuild. Run `npm install esbuild` in this folder, then check again.');
  process.exit(NO_BROWSER);
}
execFileSync('node', [path.join(here, 'build.mjs'), ...(args.includes('--out') ? ['--out', out] : [])], { stdio: 'inherit' });
execFileSync('node', [path.join(here, 'sheet.mjs'), '--out', out, ...(onlyArg ? ['--only', onlyArg] : [])], { stdio: 'inherit' });

const ROLE_RGB = { primary: [255, 0, 0], secondary: [0, 160, 0], detail: [0, 0, 255] };
const hex = ([r, g, b]) => '#' + [r, g, b].map((v) => v.toString(16).padStart(2, '0')).join('');
const roleColors = Object.fromEntries(Object.entries(ROLE_RGB).map(([k, c]) => [k, hex(c)]));
// The style the run draws in when it is not round: what such a style does by its own rules is
// measured as part of the style (the legend above). null in round, which is checked as designed.
const styled = style && activeStyle() ? activeStyle() : null;
const ALLOWED = [
  'pixel：适配缩小过的图层（整个图标或其中的部件，比例不为 1）不检查；适配只按半格移动、没有缩放的图层，边在移动前的位置对齐整像素也算对齐，移动量不是半格的照常报告；圆角版在整像素上的边，偏移量等于本风格与圆角版间距规则之差（gapOf、clearOf、counterOf）时不报告。',
  'keyline：超出关键形状的一边，先扣除本风格的角在这一边多出的量（同一图标在本风格下适配前的墨迹范围，减去不用本风格的圆角半径和斜接时的墨迹范围，即角变直和斜接尖端伸出的部分）；不足的一边，先扣除适配在这一边缩掉的量。扣除后仍超过 0.4 才报告。适配后墨迹每一边离可用范围（画布 1..23 或圆角版墨迹范围）都超过 0.4 的，按缩得过多报告。',
  'size：适配缩放过的图标，下限为 线宽 + k × (LOOK.min − 线宽)，k 是整个图标的比例乘以部件中最小的比例。',
  'weight：与同一图标圆角版的实测占比比较，容差仍为 8 个百分点，不再与预设权重比较。'
];
const jobs = [];
// every stroke in the allowed range, named by its weight where it has one
const STEP = STROKES.map((s) => [Object.keys(WEIGHTS).find((w) => WEIGHTS[w] === s) ?? `s${s}`, s]);
for (const n of names) for (const [w, s] of STEP) for (const v of ['outline', 'fill']) {
  const icon = ALL[n];
  jobs.push({
    n, w, v, s,
    svg: render(icon, { s, variant: v, size: 240, id: `c${jobs.length}` }),
    role: w === 'regular' && v === 'outline' && icon.weights ? render(icon, { s, size: 240, id: `r${jobs.length}`, roleColors }) : null,
    // in a style, the same icon in round: its ink shares are what the style's are compared with
    base: styled && w === 'regular' && v === 'outline' && icon.weights ? render(icon, { s, size: 240, id: `b${jobs.length}`, roleColors, style: null }) : null,
    // where corners are mitered, the points they reach: the page reads joins as round
    tips: [...miterTips(layersOf(icon, s, v).filter((l) => !(v === 'fill' && l.on)), s), ...levelTips(layersOf(icon, s, v).filter((l) => !(v === 'fill' && l.on)), s)],
    els: layersOf(icon, s, v).filter((l) => !l.ghost && !(v === 'fill' && l.on)).map((l) => ({ d: l.d, k: l.k, cap: l.cap ?? 'round', part: l.part ?? null, n: l.n ?? null, on: l.on ?? null, tf: l.tf ?? '', gap: !!(l.gap || l.occ || l.cutD) }))
  });
}
// The jobs are measured a page at a time: one page holding a full set at every stroke is so large
// that Chrome takes many times longer to lay it out and measure it.
const PAGE = 1500;
const measurePage = (part) => evaluate(`<!doctype html><body>${part.map((j, i) => `<div data-i="${i}">${j.svg}</div>${j.role ? `<div data-r="${i}">${j.role}</div>` : ''}${j.base ? `<div data-b="${i}">${j.base}</div>` : ''}`).join('')}
<svg id="geo" viewBox="0 0 24 24" width="240" height="240"></svg><canvas id="cv" width="240" height="240"></canvas><pre id="out"></pre><script>
const jobs = ${JSON.stringify(part.map(({ svg, role, base, ...j }) => ({ ...j, role: !!role, base: !!base })))};
const ROLE = ${JSON.stringify(ROLE_RGB)};
const NS = 'http://www.w3.org/2000/svg', geo = document.getElementById('geo');
const res = jobs.map(() => ({}));
// Whether a line's end at point q is cut off by the clips its path has (kit.mjs levelEnds): the line is
// drawn on past the cut there, into one of the pieces the clips take out.
const cutOff = (p, q) => {
  for (let at = p.getAttribute('clip-path'); at; ) {
    const clip = p.ownerDocument.getElementById(at.slice(5, -1)), path = clip && clip.querySelector('path');
    if (!path) return false;
    for (const piece of path.getAttribute('d').split(/(?=M)/).slice(1)) {
      const v = piece.match(/-?[0-9.]+/g).map(Number), pts = v.flatMap((x, i) => (i % 2 ? [] : [[x, v[i + 1]]]));
      if (pts.filter(([x, y], i) => { const [x1, y1] = pts[(i + 1) % pts.length]; return y > q.y !== y1 > q.y && q.x < x + ((q.y - y) * (x1 - x)) / (y1 - y); }).length % 2) return true;
    }
    at = clip.getAttribute('clip-path');
  }
  return false;
};
jobs.forEach((job, i) => {
  // outer bounds of what is drawn, and the stroke widths used
  const svg = document.querySelector('[data-i="' + i + '"] svg'), box = svg.getBoundingClientRect(), u = 24 / box.width;
  let b = [99, 99, -99, -99]; const widths = new Set();
  for (const p of svg.querySelectorAll('path')) {
    if (p.closest('defs')) continue;
    const M = p.getScreenCTM(), L = p.getTotalLength(), st = p.getAttribute('stroke') && p.getAttribute('stroke') !== 'none';
    const sc = Math.hypot(M.a, M.b) * u, half = st ? (+p.getAttribute('stroke-width') / 2) * sc : 0;
    if (st && p.getAttribute('fill') === 'none') widths.add(+(+p.getAttribute('stroke-width') * sc).toFixed(2));
    // a round cap or join reaches half the stroke every way; a butt cap only sideways
    const butt = p.getAttribute('stroke-linecap') === 'butt', at = (k) => { const q = p.getPointAtLength(Math.min(L, Math.max(0, L * k / 160))); return [(M.a * q.x + M.c * q.y + M.e - box.left) * u, (M.b * q.x + M.d * q.y + M.f - box.top) * u]; };
    // A butt-capped path of several subpaths, or one with corners (flat line ends, styles.mjs):
    // each subpath by itself; sideways only within half a stroke of an open end, every way
    // elsewhere, as a join reaches.
    const subs = butt && half ? p.getAttribute('d').split(/(?=M)/).filter((d) => d.trim()) : [];
    if (subs.length > 1 || (subs.length === 1 && p.hasAttribute('clip-path')) || (subs.length === 1 && /[LCA].*[LCA]/.test(subs[0]))) {
      const local = +p.getAttribute('stroke-width') / 2, to = (q) => [(M.a * q.x + M.c * q.y + M.e - box.left) * u, (M.b * q.x + M.d * q.y + M.f - box.top) * u];
      for (const d of subs) {
        const e = p.cloneNode(false); e.setAttribute('d', d); p.parentNode.appendChild(e);
        const len = e.getTotalLength(), open = d.trim().slice(-1).toUpperCase() !== 'Z';
        const cutA = open && cutOff(p, e.getPointAtLength(0)), cutB = open && cutOff(p, e.getPointAtLength(len));
        for (let k = 0; k <= 160; k++) {
          const s = len * k / 160;
          // (a level end is drawn on past its cut: its corners are in job.tips)
          if ((cutA && s < 2.4 * local) || (cutB && len - s < 2.4 * local)) continue;
          const [x, y] = to(e.getPointAtLength(s));
          let rx = half, ry = half;
          if (open && (s < local || len - s < local)) {
            const [x0, y0] = to(e.getPointAtLength(Math.max(0, s - 0.05))), [x1, y1] = to(e.getPointAtLength(Math.min(len, s + 0.05))), tl = Math.hypot(x1 - x0, y1 - y0) || 1;
            rx = Math.abs(y1 - y0) / tl * half; ry = Math.abs(x1 - x0) / tl * half;
          }
          b = [Math.min(b[0], x - rx), Math.min(b[1], y - ry), Math.max(b[2], x + rx), Math.max(b[3], y + ry)];
        }
        e.remove();
      }
      continue;
    }
    for (let k = 0; k <= 160; k++) {
      const [x, y] = at(k);
      if (!butt || !half) { b = [Math.min(b[0], x - half), Math.min(b[1], y - half), Math.max(b[2], x + half), Math.max(b[3], y + half)]; continue; }
      const [x1, y1] = at(k + 0.5), [x0, y0] = at(k - 0.5), tl = Math.hypot(x1 - x0, y1 - y0) || 1, nx = -(y1 - y0) / tl * half, ny = (x1 - x0) / tl * half;
      for (const [px, py] of [[x + nx, y + ny], [x - nx, y - ny]]) b = [Math.min(b[0], px), Math.min(b[1], py), Math.max(b[2], px), Math.max(b[3], py)];
    }
  }
  for (const [x, y] of job.tips || []) b = [Math.min(b[0], x), Math.min(b[1], y), Math.max(b[2], x), Math.max(b[3], y)];
  res[i].box = b.map((v) => +v.toFixed(2)); res[i].widths = [...widths];
  // clear space between separate parts: centre lines sampled, minus the stroke halves
  const pts = job.els.map((e) => { const p = document.createElementNS(NS, 'path'); p.setAttribute('d', e.d); geo.appendChild(p);
    // a part placed by a transform is read where the transform puts it
    if (e.tf) p.setAttribute('transform', e.tf);
    const L = p.getTotalLength(), list = [], m = e.tf ? p.transform.baseVal.consolidate().matrix : null;
    for (let j = 0; j <= 160; j++) { const q = p.getPointAtLength(L * j / 160);
      list.push(m ? [m.a * q.x + m.c * q.y + m.e, m.b * q.x + m.d * q.y + m.f] : [q.x, q.y]); }
    p.remove(); return { ...e, list, half: e.k === 'solid' ? 0 : job.s / 2 }; });
  // the reach of a stroke at a sample toward a point: a butt-capped line reaches only sideways
  const reachAt = (E, j, q) => {
    if (E.cap !== 'butt') return E.half;
    const p = E.list[j], a = E.list[Math.max(0, j - 1)], b = E.list[Math.min(E.list.length - 1, j + 1)];
    const tx = b[0] - a[0], ty = b[1] - a[1], tl = Math.hypot(tx, ty) || 1, ux = q[0] - p[0], uy = q[1] - p[1], ul = Math.hypot(ux, uy) || 1;
    return E.half * Math.abs((tx * uy - ty * ux) / (tl * ul));
  };
  // Every pair of parts: joined (they overlap), or apart with some clear space.
  const pairs = [], root = pts.map((_, k) => k), top = (k) => (root[k] === k ? k : (root[k] = top(root[k])));
  for (let a = 0; a < pts.length; a++) for (let c = a + 1; c < pts.length; c++) {
    const A = pts[a], C = pts[c];
    if ((A.part && A.part === C.part) || A.gap || C.gap) { root[top(a)] = top(c); continue; }
    let d = 1e9, clear = 1e9;
    A.list.forEach((p, ja) => C.list.forEach((q, jc) => { const dd = Math.hypot(p[0] - q[0], p[1] - q[1]); d = Math.min(d, dd); clear = Math.min(clear, dd - reachAt(A, ja, q) - reachAt(C, jc, p)); }));
    clear = Math.max(clear, d - A.half - C.half - (A.cap === 'butt' || C.cap === 'butt' ? 1e9 : 0));
    if (d <= 0.05 || clear <= -Math.min(A.half, C.half) * 0.9) root[top(a)] = top(c);
    else pairs.push({ a, c, clear });
  }
  // Two parts that are each joined to a third read as one connected piece (a headboard and the
  // legs of a bed): the space between them is the shape of that piece, not a near miss.
  let worst = null, inner = null;
  for (const { a, c, clear } of pairs) {
    // a detail inside the outline it sits on keeps the wider inner clear space (GUIDE.md §1.2.1)
    const host = (x, y) => pts[x].on && pts[x].on === pts[y].n && pts[y].k === 'shell';
    if ((host(a, c) || host(c, a)) && (!inner || clear < inner.clear)) inner = { a: pts[a].n || a, b: pts[c].n || c, clear: +clear.toFixed(2) };
    if (top(a) === top(c)) continue;
    if (!worst || clear < worst.clear) worst = { a: pts[a].n || a, b: pts[c].n || c, clear: +clear.toFixed(2) };
  }
  res[i].worst = worst; res[i].inner = inner;
});
// ink share by role, from the role-coloured render
const ctx = document.getElementById('cv').getContext('2d', { willReadFrequently: true });
// (role: the icon as the run draws it, into share; base: the icon in round, into share0)
const shots = jobs.flatMap((job, i) => [job.role ? [i, 'r', 'share'] : null, job.base ? [i, 'b', 'share0'] : null]).filter(Boolean);
let pending = shots.length;
const finish = () => { document.getElementById('out').textContent = JSON.stringify(res); };
if (!pending) finish();
shots.forEach(([i, from, into]) => {
  const img = new Image();
  img.onload = () => {
    ctx.clearRect(0, 0, 240, 240); ctx.drawImage(img, 0, 0, 240, 240);
    const d = ctx.getImageData(0, 0, 240, 240).data, count = { primary: 0, secondary: 0, detail: 0 };
    for (let k = 0; k < d.length; k += 4) {
      const a = d[k + 3] / 255; if (a < 0.02) continue;
      let best = null, bd = 1e9;
      for (const [r, c] of Object.entries(ROLE)) { const dd = (d[k] - c[0]) ** 2 + (d[k + 1] - c[1]) ** 2 + (d[k + 2] - c[2]) ** 2; if (dd < bd) { bd = dd; best = r; } }
      count[best] += a;
    }
    const tot = count.primary + count.secondary + count.detail;
    res[i][into] = Object.fromEntries(Object.entries(count).map(([k, v]) => [k, +(v / tot).toFixed(3)]));
    if (--pending <= 0) finish();
  };
  img.src = 'data:image/svg+xml;base64,' + btoa(unescape(encodeURIComponent(document.querySelector('[data-' + from + '="' + i + '"]').innerHTML)));
});
</script>`);
const res = [];
for (let k = 0; k < jobs.length; k += PAGE) res.push(...measurePage(jobs.slice(k, k + PAGE)));

// What a style does to an icon's ink box at stroke s, a number per side (left, top, right,
// bottom): grow, how far the style's corners (their radii and mitered joins) put the ink out
// before any fit, read against the icon drawn in the style without them; took, how far the fits
// (of the whole icon and of its parts) bring it in; slack, the least distance the fitted ink keeps
// from the room it was fitted into (null where the whole icon was not scaled).
const SIDE = [-1, -1, 1, 1];
/** How much farther in, a number per side, the parts of an icon lie where the active style draws them closer (spacing.mjs). */
function closer(icon, s) {
  const as = spaced(icon), box = (v) => withStyle(null, () => inkBoxOf(layersOf(v, s, 'outline'), s, null));
  if (as === icon) return [0, 0, 0, 0];
  const A = box(icon), B = box(as);
  return SIDE.map((g, k) => g * (A[k] - B[k]));
}
function styleRoom(icon, s) {
  const { corner, smooth, join, miter, ...rest } = styled, plain = { ...rest, fit: false }, unfit = { ...styled, fit: false };
  const V = inkBoxOf(withStyle(plain, () => layersOf(icon, s, 'outline')), s, plain), U = inkBoxOf(withStyle(unfit, () => layersOf(icon, s, 'outline')), s, unfit);
  const R = inkBoxOf(withStyle(null, () => layersOf(icon, s, 'outline')), s, null), B = inkBoxOf(layersOf(icon, s, 'outline'), s, styled);
  // (closer parts: how much farther in the ink of the icon lies once they have moved, corners as designed)
  const near = closer(icon, s);
  const whole = fitsOf(icon, s).whole, want = [Math.min(R[0], 1), Math.min(R[1], 1), Math.max(R[2], 23), Math.max(R[3], 23)];
  return {
    grow: SIDE.map((g, k) => Math.max(0, g * (U[k] - V[k]))),
    took: SIDE.map((g, k) => Math.max(0, g * (U[k] - B[k])) + Math.max(0, near[k])),
    slack: whole && whole.k < 0.999 ? Math.min(...SIDE.map((g, k) => g * (want[k] - B[k]))) : null
  };
}
/** The smallest scale the fit of the active style gave any layer of the icon at stroke s. */
function fitScale(icon, s) {
  const f = fitsOf(icon, s);
  return (f.whole?.k ?? 1) * Math.min(1, ...(f.parts ? [...f.parts.values()].map((p) => p.k) : []));
}
const find = [], weightsTable = [];
jobs.forEach((j, i) => {
  const r = res[i], icon = ALL[j.n], allow = icon.allow || {};
  const add = (rule, text) => { if (!allow[rule]) find.push(`- \`${j.n}\` ${j.w}/${j.v} **${rule}**: ${text}`); };
  if (j.w === 'regular' && j.v === 'outline') {
    // an optical shift (nudge, GUIDE.md §1.5) is taken off before the box is compared
    const [dx, dy] = icon.nudge || [0, 0], bx = [r.box[0] - dx, r.box[1] - dy, r.box[2] - dx, r.box[3] - dy];
    const [x0, y0, x1, y1] = keyBox(icon.key), miss = [bx[0] - x0, bx[1] - y0, x1 - bx[2], y1 - bx[3]].map((v) => +v.toFixed(2));
    const axes = icon.fit === 'x' ? [0, 2] : icon.fit === 'y' ? [1, 3] : [0, 1, 2, 3];
    const px = audit(icon, j.s, styled);
    if (px.length) add('pixel', `不在整像素上：${px.join('，')}`);
    // in a style: what sharpening adds on a side that passes the key shape, and what the fit took
    // on a side that falls short, are taken off before the side is judged
    const room = styled && icon.kind !== 'badge' ? styleRoom(icon, j.s) : null;
    const seen = room ? miss.map((m, k) => +(m < 0 ? Math.min(0, m + room.grow[k]) : Math.max(0, m - room.took[k])).toFixed(2)) : miss;
    // a badge variant keeps its base icon's place: its outline is cut back round the mark (GUIDE.md §4.4)
    if (icon.kind !== 'badge' && axes.some((k) => Math.abs(seen[k]) > 0.4)) add('keyline', `离关键形状 左 ${miss[0]} 上 ${miss[1]} 右 ${miss[2]} 下 ${miss[3]}${room ? `；扣除本风格的角多出和适配缩掉的量后 左 ${seen[0]} 上 ${seen[1]} 右 ${seen[2]} 下 ${seen[3]}` : ''}`);
    else if (room && room.slack > 0.4) add('keyline', `适配缩得过多：缩放后墨迹每一边离可用范围都超过 0.4，最近的一边还有 ${+room.slack.toFixed(2)}`);
    if (icon.weights && r.share) {
      const plan = { primary: 0, secondary: 0, detail: 0, ...icon.weights };
      // in a style the shares are compared with round's, measured on the same page
      const ref = styled && r.share0 ? r.share0 : plan;
      const off = Object.keys(plan).filter((k) => Math.abs(ref[k] - r.share[k]) > 0.08);
      weightsTable.push(`| \`${j.n}\` | ${Object.keys(plan).map((k) => `${Math.round(plan[k] * 100)} / ${Math.round(r.share[k] * 100)}`).join(' | ')} |`);
      if (off.length) add('weight', off.map((k) => `${ROLE_NAME[k]} ${ref === plan ? '预设' : '圆角版实测'} ${Math.round(ref[k] * 100)}% 实测 ${Math.round(r.share[k] * 100)}%`).join('，'));
      if (!plan.primary || r.share.primary < 0.15) add('primary', `主体只占 ${Math.round(r.share.primary * 100)}%`);
    }
  }
  // a few hundredths are the anti-aliasing of a curve drawn right on the edge
  if (r.box[0] < 0.97 || r.box[1] < 0.97 || r.box[2] > 23.03 || r.box[3] > 23.03) add('canvas', `范围 ${r.box.join(', ')}`);
  if (r.worst && r.worst.clear < clearOf(j.s) - 0.05) add('clear', `${r.worst.a} 与 ${r.worst.b} 只隔 ${r.worst.clear}`);
  if (j.v === 'outline' && r.inner && r.inner.clear < counterOf(j.s) - 0.05) add('counter', `${r.inner.a} 离 ${r.inner.b} 内缘只有 ${r.inner.clear}`);
  const odd = r.widths.filter((w) => Math.abs(w - j.s) > 0.02);
  if (odd.length) add('stroke', `出现了 ${odd.join(', ')} 的线宽（应为 ${j.s}）`);
});

// optical centre (GUIDE.md §1.5)
const own = names.filter((n) => !ALL[n].kind);
const opt = own.length ? measure(own) : {};
for (const n of own) {
  const { box, mass } = opt[n], icon = ALL[n];
  const o = [0, 1].map((k) => +(((box[k] + box[k + 2]) / 2 + mass[k]) / 2 - 12).toFixed(2));
  // (parts drawn closer move the centre by half as much as the side they leave)
  const near = styled ? closer(icon, WEIGHTS.regular) : [0, 0, 0, 0], TOL = [0, 1].map((k) => 0.75 + Math.abs(near[k] - near[k + 2]) / 2), off = icon.anchor === 'base' ? Math.abs(o[0]) > TOL[0] : Math.abs(o[0]) > TOL[0] || Math.abs(o[1]) > TOL[1];
  if (off && !(icon.allow || {}).optical) find.push(`- \`${n}\` **optical**: 光学中心偏离画布中心 ${o[0]}, ${o[1]}`);
  // how large it looks, and how narrow a long object may get (GUIDE.md §1.2.1)
  const w = box[2] - box[0], h = box[3] - box[1];
  const thin = icon.fit === 'y' ? w / h < LOOK.portrait - 0.02 : icon.fit === 'x' ? h / w < LOOK.landscape - 0.02 : false;
  // an icon the fit of a style scaled by k may look that much smaller (its lines scale, its stroke does not)
  const fk = styled ? fitScale(icon, WEIGHTS.regular) : 1, least = WEIGHTS.regular + fk * (LOOK.min - WEIGHTS.regular) - Math.max(0, near[0] + near[2], near[1] + near[3]) / 2;
  if ((opt[n].size < least - 0.05 || thin) && !(icon.allow || {}).size) find.push(`- \`${n}\` **size**: 视觉尺寸 ${opt[n].size}，外框 ${w.toFixed(1)}×${h.toFixed(1)}${fk < 0.999 ? `（适配比例 ${+fk.toFixed(3)}，下限 ${+least.toFixed(2)}）` : ''}`);
}

// scraps of a line or outline cut off on their own by a part in front (GUIDE.md §3.1)
for (const f of activeStyle()?.cap === 'flat' ? bites(names, [1.5, 2, 2.5]) : []) {
  if ((ALL[f.n].allow || {}).bite) continue;
  find.push(`- \`${f.n}\` s${f.s}/outline **bite**: ${f.shave ? '留白削到了笔画的边' : '留白只切掉笔画的一侧，剩下一条细边'}，面积 ${f.area}，位置 ${f.at.join(', ')}`);
}
for (const f of stubs(names, STROKES)) {
  if ((ALL[f.n].allow || {}).stub) continue;
  find.push(`- \`${f.n}\` s${f.s}/outline **stub**: 切开后留下孤立的碎段，面积 ${f.area}，位置 ${f.at.join(', ')}`);
}
// line ends whose round cap pokes through the stroke they end on (GUIDE.md §3.1)
for (const n of names) {
  if ((ALL[n].allow || {}).poke) continue;
  for (const s of STROKES) {
    const f = pokes(ALL[n], s);
    if (f.length) { const w = f.reduce((a, b) => (b.over > a.over ? b : a)); find.push(`- \`${n}\` s${s}/outline **poke**: ${w.a} 的端点穿出 ${w.b} ${w.over}，位置 ${w.at.join(', ')}`); }
  }
}
// details that run out past the outline they sit on (GUIDE.md §3.1)
for (const n of names) {
  if ((ALL[n].allow || {}).stray) continue;
  for (const s of STROKES) {
    const f = strays(ALL[n], s);
    if (f.length) { const w = f.reduce((a, b) => (b.over > a.over ? b : a)); find.push(`- \`${n}\` s${s}/outline **stray**: ${w.a} 跑出 ${w.b} ${w.over}，位置 ${w.at.join(', ')}`); break; }
  }
}
// heads of curved arrows turned away from the curve (GUIDE.md §3.2)
for (const n of names) {
  if ((ALL[n].allow || {}).arrow) continue;
  const bad = heads(ALL[n], 2).find((f) => Math.abs(f.turn) > TURN);
  if (bad) find.push(`- \`${n}\` regular/outline **arrow**: 箭头偏离圆弧切线 ${bad.turn}°，位置 ${bad.at.join(', ')}`);
}
// slivers left by knock-outs in the fill variant (GUIDE.md §4.1)
for (const f of slivers(names, STROKES)) {
  if ((ALL[f.n].allow || {}).sliver) continue;
  find.push(`- \`${f.n}\` s${f.s}/fill **sliver**: 镂空留下细边或残片，面积 ${f.area}，位置 ${f.at.join(', ')}`);
}

// checks of a style (--style)
if (style) {
  // corners no style can reach (bends.mjs), at the regular stroke
  for (const n of names) {
    if ((ALL[n].allow || {}).hand) continue;
    const marks = handCorners(ALL[n], 2);
    if (!marks.length) continue;
    const from = [...new Set(marks.flatMap((m) => [...m.from]))].map((f) => ({ outline: '线性', fill: '面性', tint: '面性填充' })[f]).join('、');
    const radii = [...new Set(marks.map((m) => m.r))].sort((a, b) => a - b).join(', ');
    find.push(`- \`${n}\` regular **hand**: ${marks.length} 处手写圆角（${from}），风格改不到；半径 ${radii}，位置 ${marks[0].at.join(', ')}`);
  }
  // the closing line of an open shell's tint (tint.mjs)
  for (const n of names) {
    if ((ALL[n].allow || {}).tint) continue;
    for (const s of STROKES) {
      const f = tintLeaks(ALL[n], s);
      if (f.length) { const w = f.reduce((a, b) => (b.share > a.share ? b : a)); find.push(`- \`${n}\` s${s}/solid-tint **tint**: ${w.a} 的填充闭合线露出 ${Math.round(w.share * 100)}%，位置 ${w.at.join(', ')}`); break; }
    }
  }
}

// motion: filmstrips and reach
// The filmstrip page measures only the icons asked for, at most FRAME_PAGE at a time: one page of
// a full set would be taller than Chrome can capture (frames-1.png, frames-2.png ... then).
const FRAME_PAGE = 240;
const moving = names.filter((n) => ALL[n].fx);
const framePages = Array.from({ length: Math.max(1, Math.ceil(moving.length / FRAME_PAGE)) }, (_, i) => moving.slice(i * FRAME_PAGE, (i + 1) * FRAME_PAGE));
const framesPage = fs.readFileSync(path.join(out, 'frames.html'), 'utf8');
framePages.forEach((list, i) => {
  const html = `<script>globalThis.FRAMES_ONLY = ${JSON.stringify(list.join(','))};${style ? `globalThis.LINE_STYLE = ${JSON.stringify(style)};` : ''}</script>` + framesPage;
  const { reach, poke } = evaluate(html);
  for (const r of reach) if (names.includes(r.name) && !(ALL[r.name].allow || {}).reach) find.push(`- \`${r.name}\` **reach**: 动效中超出画布 ${r.out}`);
  // a frame pushes a line end through another stroke (GUIDE.md §3.1)
  for (const r of poke) { const n = r.name.split(' ')[0]; if (names.includes(n) && !(ALL[n].allow || {}).poke) find.push(`- \`${r.name}\` **poke**: 动效第 ${r.at} ms 有端点穿出别的笔画`); }
  const file = framePages.length > 1 ? `frames-${i + 1}.png` : 'frames.png';
  // the screenshot draws the strips from these results instead of measuring again
  const drawn = `<script>globalThis.FRAMES_KNOWN = ${JSON.stringify({ reach, poke })};</script>` + html;
  screenshot(drawn, path.join(out, file), { width: 800, height: 24 + list.length * 55 * 1.4 });
});

fs.writeFileSync(path.join(out, 'findings.md'), `# Findings${style ? ` (${style})` : ''}\n\n${find.length ? find.join('\n') : '无'}\n\n${styled ? `## 本风格下的检查口径\n\n风格按自身规则造成的变化不作为问题报告，圆角版的检查不变：\n\n${ALLOWED.map((a, i) => `${i + 1}. ${a}`).join('\n')}\n\n` : ''}## 权重（预设 / 实测，%）\n\n| 图标 | 主体 | 辅助 | 细节 |\n| --- | --- | --- | --- |\n${weightsTable.join('\n')}\n`);
console.log(find.length ? find.join('\n') : 'Findings: 无');
// remember what passed, so the next --changed run skips it (the set as designed only)
if (!style) record(ALL, names, new Set(find.map((f) => (f.match(/`([^`\s]+)/) || [])[1]).filter(Boolean)));
// CI fails while any finding is left.
if (find.length) process.exitCode = 1;
