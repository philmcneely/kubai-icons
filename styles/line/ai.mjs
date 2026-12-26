// Copyright (c) 2026 Kubai087. Licensed under the Kubai Icons License; see LICENSE.
// The AI family (GUIDE.md §7.1): an object of the set with the four-point sparkle of search-ai in
// one corner, named <object>-ai. icons.mjs builds it from the icons it has gathered, so an object
// that is redrawn is redrawn here too.
import { circ, gapOf, geo, keyBox, openNotch, scaleLayers, scalePath, shell, trimForBadge } from './kit.mjs';
import { AI_SPARK, sparkle } from './set/interface.mjs';
import { factoryParts } from './set/home.mjs';
import { puzzlePiece } from './set/development.mjs';
import { lessDisc } from './variants.mjs';
import { distance, flatten } from './ends.mjs';
import { n, resize } from './parts.mjs';
import { tidy } from './tidy.mjs';

const [SX, SY, SR] = AI_SPARK;
// Where the sparkle sits: at the top right as in search-ai; at the top left beside a slanted tool,
// whose head is at the top right; at the bottom right where the top of the object is what tells it;
// at the bottom left where all but that corner is the object (a paper plane).
const CORNERS = { right: [SX, SY], left: [24 - SX, SY], low: [SX, 24 - SY], foot: [24 - SX, 24 - SY] };
// Why a check's finding is meant (icon.allow)
const SMALLER = '物体整体缩小，给四角星让出一角；底边和靠外的一边仍按关键形状定位';
const SEAM = { sliver: '贯穿的接缝与角标的圆形缺口斜交，夹角处是一个尖角，不是碎块' };
const REDRAWN = { pixel: '细节按角标让出的位置收小，边不落在整像素上' };
const JOINT = { poke: '个别字重下角标的缺口正好切在两条线相接处旁边，留下的一小截是物体真实的一段' };
const TWINKLE = { s: [0.7, 1.02] };
// A path as lessDisc reads it: H and V written as L, an arc of an upright ellipse as curves.
function plain(d) {
  let x = 0, y = 0;
  return d.replace(/([MLHVCAZ])([^MLHVCAZ]*)/g, (all, c, rest) => {
    const v = (rest.match(/-?\d*\.?\d+/g) ?? []).map(Number), from = [x, y];
    if (c === 'H') { x = v.at(-1); return `L${x} ${y}`; }
    if (c === 'V') { y = v.at(-1); return `L${x} ${y}`; }
    if (v.length) [x, y] = v.slice(-2);
    return c === 'A' && v[0] !== v[1] ? curves(from, v) : all;
  });
}
function curves([x0, y0], [rx, ry, , large, sweep, x1, y1]) {
  // on the unit circle the ellipse is drawn from: its centre, then a curve for each quarter or less
  const ax = x0 / rx, ay = y0 / ry, bx = x1 / rx, by = y1 / ry, mx = (ax - bx) / 2, my = (ay - by) / 2, q = mx * mx + my * my, m = Math.max(1, Math.sqrt(q));
  const f = Math.sqrt(Math.max(0, (m * m) / q - 1)) * (large === sweep ? -1 : 1), cx = (ax + bx) / 2 + f * my, cy = (ay + by) / 2 - f * mx;
  const a0 = Math.atan2(ay - cy, ax - cx); let turn = Math.atan2(by - cy, bx - cx) - a0;
  if (sweep && turn <= 1e-9) turn += 2 * Math.PI; if (!sweep && turn >= -1e-9) turn -= 2 * Math.PI;
  const N = Math.ceil(Math.abs(turn) / (Math.PI / 2) - 1e-6), t = turn / N, k = (4 / 3) * Math.tan(t / 4);
  const at = (a, e) => `${n((cx + m * (Math.cos(a) - e * Math.sin(a))) * rx)} ${n((cy + m * (Math.sin(a) + e * Math.cos(a))) * ry)}`;
  return Array.from({ length: N }, (_, i) => { const a = a0 + i * t; return `C${at(a, k)} ${at(a + t, -k)} ${i === N - 1 ? `${x1} ${y1}` : at(a + t, 0)}`; }).join('');
}
// Each piece of a path trimmed on its own, so a short one the notch does not reach stays (a sun's rays).
const trimEach = (d, near) => {
  const was = d.split(/(?=M)/), now = was.map((q) => trimForBadge(q, near));
  return now.every((q) => q === null) ? null : now.map((q, i) => q ?? was[i]).join('');
};

const lengthOf = (d) => flatten(d).reduce((a, Q) => a + Q.reduce((b, p, i) => (i ? b + Math.hypot(p[0] - Q[i - 1][0], p[1] - Q[i - 1][1]) : 0), 0), 0);

/**
 * An icon of the set with the AI sparkle.
 *   at     its corner: right, left, low or foot (CORNERS)
 *   place  the object drawn this many times as large, in the corner across from the sparkle, or
 *          { k, dx, dy } to say where (its stroke stays): for an object whose middle must stay whole
 *   drop   layers left out: the part the sparkle takes the place of, or a detail it would cut to a scrap
 *   fit    (L, g, ctx) => L: moves or redraws the object's details for the room that is left
 *   run    names of the lines knocked out of the fill that run on into the notch instead of
 *          stopping a stroke before it (true: all of them)
 *   fx     the object's own motion beside the twinkle; own: true keeps the motion it has
 */
export function ai(icon, label, { at = 'right', place: size, drop = [], fit = (L) => L, run = [], fx, own = false, allow, ...rest } = {}) {
  const [x, y] = CORNERS[at];
  const [x0, y0, x1, y1] = keyBox(icon.key);
  const place = typeof size === 'number' ? { k: size, dx: (1 - size) * (CORNERS[at][0] < 12 ? x1 : x0), dy: (1 - size) * (CORNERS[at][1] > 12 ? y0 : y1) } : size;
  const scaled = (L) => (place ? scaleLayers(L, place).map(({ fitBy, ...l }) => l) : L);
  const base = (g, ctx) => fit(scaled(icon.draw(place ? geo(g.s / place.k) : g, ctx)).filter((l) => !drop.includes(l.n)), g, ctx);
  const { enter, swap, nudge, area, ...kept } = icon;
  // in line-duo the parts that are light in the object stay so, and the sparkle joins them
  const first = base(geo(2), { variant: 'outline' }), hosts = new Set(first.filter((l) => l.k === 'shell').map((l) => l.n));
  const inner = first.filter((l) => !l.ghost && (l.role === 'detail' || hosts.has(l.on))).map((l) => l.n);
  const moved = (e) => (place && e.o ? { ...e, o: [e.o[0] * place.k + place.dx, e.o[1] * place.k + place.dy] } : e);
  const motion = fx ? [].concat(fx) : own ? [].concat(icon.fx).map(moved) : [];
  return tidy({
    ...kept, label, base: icon.name, kind: 'badge', weights: null, space: false,
    light: [...(icon.light ?? inner), 'badge'],
    allow: { ...icon.allow, ...(place && place.k !== 1 ? { pixel: SMALLER } : {}), ...allow },
    ...(area ? { area: (g) => (place ? area(geo(g.s / place.k)).map((r) => ({ ...r, d: scalePath(r.d, place.k, place.dx, place.dy) })) : area(g)) } : {}),
    fx: [...motion, { t: 'keys', on: ['badge'], o: [x, y], ...TWINKLE }],
    ...rest,
    draw(g, ctx) {
      const R = SR + 0.4 + gapOf(g.s);
      const spark = shell(sparkle(g, x, y, SR, { k: 0.42, tip: 0.6, waist: 0.4 }), { n: 'badge', role: 'secondary', part: 'badge', cutD: circ(x, y, R), at: [x, y] });
      const L = [...base(g, ctx), spark];
      if (ctx?.variant !== 'fill') return L;
      // In the fill the notch is cut into the shapes themselves (lessDisc) and the lines are trimmed
      // as in the line variants, so a free line is as long there as it is in the outline.
      const open = openNotch(L, g.s), r = +open.at(-1).cutD.match(/A([\d.]+)/)[1], ink = flatten(spark.d), clear = g.s + gapOf(g.s);
      const within = (reach) => (p) => Math.hypot(p[0] - x, p[1] - y) < reach, near = (p) => distance(p, ink) < clear;
      const on = (l) => L.some((m) => m.n === l.on && m.k === 'shell');
      let masked = false;
      const cut = open.flatMap((l) => {
        if (l.n === 'badge') return [l];
        if (l.tf) { masked = true; return [l]; }
        if (l.k === 'line') {
          // a line knocked out of a shape ends a stroke before the notch, so a whole rim stays,
          // unless it runs out through the shape's edge
          if (on(l) && (l.ends ?? icon.ends) === 'out') return [l];
          if (on(l) && (run === true || run.includes(l.n))) return [{ ...l, ends: l.ends ?? 'keep' }];
          const d = trimEach(l.d, on(l) ? within(r + g.h + g.s) : near);
          if (d === null) return [l];
          // (a hole shorter than it is wide reads as a speck)
          const left = on(l) ? d.split(/(?=M)/).filter((q) => lengthOf(q) > g.s).join('') : d;
          return left ? [{ ...l, d: left }] : [];
        }
        if (l.k === 'solid' && l.n !== 'scrap') return flatten(l.d).flat().some(on(l) ? within(r + 0.75 * g.s) : near) ? [] : [l];
        const pts = flatten(l.d).flat();
        if (l.on || l.n === 'scrap' || !pts.some(within(r + g.h))) return [l];
        if (pts.every(within(r + g.h))) return [];
        // (only: the closed shape is also what the solid-tint fills, under the open line of the outline)
        const whole = plain(l.d), d = lessDisc(whole, x, y, r + g.h, true);
        // (a shape lessDisc cannot cut is left whole: the mark's cut takes the notch out of it)
        if (d === whole) masked = true;
        return [{ ...l, only: 'fill', d }];
      });
      return masked ? cut : cut.map((l) => (l.n === 'badge' ? { ...l, cutD: undefined } : l));
    }
  });
}

// Changes a layer by name, keeping the others; shift moves it, drawn k times as large.
const edit = (to) => (L, g, ctx) => L.map((l) => (to[l.n] ? { ...l, ...to[l.n](l, g, ctx) } : l));
const shift = (dx, dy, k = 1) => (l) => ({ d: scalePath(l.d, k, dx, dy) });
// Changes for the fill alone, where the notch takes more of the object than the gap in its outline.
const inFill = (to) => { const f = edit(to); return (L, g, ctx) => (ctx?.variant === 'fill' ? f(L, g, ctx) : L); };
// Takes a piece too small to keep off a filled part: a knocked-out shape that covers it.
const scrap = (on, d) => (L, g, ctx) => (ctx?.variant === 'fill' ? [...L, { k: 'solid', n: 'scrap', role: 'detail', on, only: 'fill', d }] : L);
const both = (...f) => (L, g, ctx) => f.reduce((M, to) => to(M, g, ctx), L);
// How far inside an outer edge a line knocked out of the fill ends, so a whole rim is left there.
const inset = (g) => n(0.85 * g.s + g.h);
// Rows of text in the fill from x0 to x1, the last one at y and the others above it, each as long
// as the notch leaves it; `last` is where the last row ends.
const text = (names, x0, x1, y, last = x1) => inFill(Object.fromEntries(names.map((m, i) => { const up = names.length - 1 - i; return [m, (l, g) => ({ d: g.seg(x0, y - up * Math.max(4, 2 * g.s), up ? x1 : last, y - up * Math.max(4, 2 * g.s)) })]; })));
// Dots in the fill, at [x, y] by name.
const spots = (at, r) => inFill(Object.fromEntries(Object.entries(at).map(([m, [x, y]]) => [m, (l, g) => ({ d: g.circ(x, y, r) })])));
// The three dots of a message below the sparkle.
const dots = edit(Object.fromEntries([-1, 0, 1].map((k, i) => [`d${i}`, (l, g) => ({ d: g.dot(10.25 + k * (4.35 - Math.max(0, g.s - 2)), 15.75, 0.875 - Math.max(0, g.s - 2) * 0.55) })])));
// The rows of a list 7 apart, so the middle one passes below the sparkle.
const rowsOf = (g) => [7, 14 + Math.max(0, g.s - 2) * 0.6, 21];
// The pieces of a path left of x: one edge of a film strip.
const leftOf = (x) => (l) => ({ d: l.d.split(/(?=M)/).filter((q) => parseFloat(q.slice(1)) < x).join('') });
// A round hole or lens about (cx, cy), radius R. In the fill it is a plain hole about (fx, fy), as
// large as leaves a whole rim (three quarters of a stroke) to the notch at a corner, up to fr.
const hole = (cx, cy, R, { x = cx, y = cy, r = R, at = 'right' } = {}) => (l, g, ctx) => (ctx?.variant !== 'fill' ? { d: g.ring(cx, cy, R - Math.max(0, g.s - 2) * 0.5) }
  : { k: 'solid', d: g.circ(x, y, n(Math.min(r, Math.hypot(x - CORNERS[at][0], y - CORNERS[at][1]) - (SR + 0.4 + gapOf(g.s)) - 0.76 * g.s))) });

// A puzzle piece with its knob and its socket on the two sides away from the sparkle.
const cornerPiece = edit({ piece: (l, g) => ({ d: puzzlePiece(g, { x0: 1 + g.h, x1: 21 - g.h, y0: 4 + g.h, y1: 22 - g.h, mx: 9, my: 13, right: 0, bottom: 0 }) }) });
// A stethoscope whose tube bends into a chest piece below the sparkle, large enough to read.
const CHEST = { x: 18, y: 18, R: 4 };
const chestBelow = edit({
  tube: (l, g) => ({ d: `${scalePath(l.d.split(/(?=M)/)[0], 0.86, -0.02, 0.42)}M6 11.17V${CHEST.y - 4.5}A4.5 4.5 0 0 0 10.5 ${CHEST.y}H${n(CHEST.x - CHEST.R + g.h)}` }),
  head: (l, g) => ({ d: g.ring(CHEST.x, CHEST.y, CHEST.R) })
});
// A chef's hat small enough to stay whole; in the fill a line knocked out of the band tells it from
// the hat, as the band's upper edge does in the outline.
const hatBand = (L, g, ctx) => {
  if (ctx?.variant !== 'fill') return L;
  const y = n(Math.min(19.2, 21.9 - inset(g)));
  return [...L, ...['band', 'puff'].map((on) => ({ k: 'line', n: `seam-${on}`, role: 'detail', on, ends: 'keep', only: 'fill', d: g.seg(3 + inset(g), y, 14.05 - inset(g), y) }))];
};

/** The family, from the icons gathered in icons.mjs (by name, each with its name set). */
export function aiIcons(I) {
  const own = { own: true }, left = { at: 'left' }, low = { at: 'low' };
  const F = {
    // Writing
    'square-pen': ['智能编辑', { ...left, place: 0.88, fit: both(edit({ pencil: (l, g) => ({ d: scalePath(l.d, 1, 0.8, -0.8), ...(l.cutD ? { cutD: scalePath(l.cutD, 1, 0.8, -0.8) } : {}) }), band: shift(0.8, -0.8) }), scrap('box', 'M10 2L19 2L10 11Z')) }],
    eraser: ['智能消除', { ...left, place: 0.82, ...own }],
    highlighter: ['智能划重点', { ...left, place: 0.84, ...own, fit: edit({ mark: (l, g) => ({ d: l.d.replace(/(M\S+) \S+?(L\S+) \S+$/, `$1 ${23 - g.h}$2 ${23 - g.h}`) }), band: (l, g, ctx) => (ctx?.variant === 'fill' && g.s > 2 ? { d: g.seg(12.45, 14.6, 14.3, 16.45) } : {}) }) }],
    languages: ['智能翻译', { place: { k: 0.86, dx: 0.24, dy: 3.22 }, ...own, fit: edit({ A: shift(2.3, 2.8, 0.87), bar: (l) => ({ d: l.d.replace(/L\S+/, 'L10.99') }) }) }],
    'spell-check': ['智能校对', { place: 0.86, ...own, fit: edit({ A: shift(0, -0.6), check: shift(0.8, 0.4) }) }],
    // (the first two lines end at the sparkle, so only the two below it are set anew)
    'align-left': ['智能排版', { fx: [resize(['l2'], 'gx', 0.5, [3, 12]), resize(['l3'], 'gx', 1.8, [3, 12], 1)] }],
    'text-cursor-input': ['提示词输入', { place: { k: 0.82, dx: 0.18, dy: 4.9 }, tidy: { scrap: 5 } }],
    list: ['智能清单', { ...own, drop: ['l0'], fit: edit(Object.fromEntries([0, 1, 2].flatMap((i) => [[`p${i}`, (l, g) => ({ d: g.dot(4, rowsOf(g)[i], 1.1 - Math.max(0, g.s - 2) * 0.2) })], [`l${i}`, (l, g) => ({ d: g.span(10, rowsOf(g)[i], 22, rowsOf(g)[i]) })]]))) }],
    'list-checks': ['智能任务', own],
    table: ['智能表格', { ...low, ...own, run: true, fit: inFill({ c1: shift(-0.6, 0) }), allow: { ...JOINT, ...SEAM } }],
    form: ['智能表单', { ...low, drop: ['button'] }],
    clipboard: ['智能纪要', { ...low, ...own, fit: inFill({ l1: (l, g) => ({ d: g.seg(7.5, 11.4, 16, 11.4) }) }) }],
    'file-text': ['智能文档', { ...own, fit: text(['l1', 'l2', 'l3'], 8, 16, 18, 14) }],
    presentation: ['智能演示', { drop: ['chart'] }],
    'notebook-text': ['智能笔记', { ...own, fit: text(['l0', 'l1', 'l2'], 10, 16, 18.5, 14.5) }],
    'sticky-note': ['智能便签', { place: 0.84, allow: JOINT, fit: both(edit({ l2: (l, g) => ({ d: scalePath(l.d, 1, 0, 0.4 + 0.15 * Math.max(0, g.s - 2)) }) }), text(['l1', 'l2'], 6.25, 17, 16.75, 9)) }],
    'book-open': ['智能阅读', { ...low, run: true, allow: SEAM }],
    book: ['知识库', {}],
    newspaper: ['智能资讯', { ...low, ...own, run: ['t2'], allow: SEAM, fit: inFill({ t1: (l, g) => ({ d: g.seg(11, 8, 18, 8) }), t2: (l, g) => ({ d: g.seg(11 + Math.max(0, g.s - 2), 12.6, 14.4, 12.6) }) }) }],
    contract: ['智能合同', { ...own, drop: ['l1'], fit: edit({ sign: shift(1, 4.6, 0.84) }) }],
    receipt: ['智能票据', { fit: text(['l1', 'l2', 'l3'], 8, 16, 17, 14) }],
    workflow: ['智能工作流', { ...own, fit: edit({ a: (l, g) => ({ d: g.ring(6.5, 6.5, 4.5) }), b: (l, g) => ({ d: g.box(13, 13, 9, 9, 2.5) }), link: (l, g) => ({ d: g.bent([[6, 11 - g.h], [6, 18, g.arcOf(4)], [13 + g.h, 18]]) }) }) }],
    // Pictures and design
    image: ['智能生图', {}],
    crop: ['智能裁剪', {}],
    scissors: ['智能抠图', { place: 0.9, fit: edit({ blade1: (l) => ({ d: l.d.replace(/L.*/, 'L11 10.53') }) }) }],
    lasso: ['智能选区', {}],
    paintbrush: ['智能绘画', left],
    palette: ['智能配色', { ...own, fit: spots({ p0: [6.6, 13.6], p1: [7, 8.6] }, 1.44) }],
    'paint-bucket': ['智能填充', { fit: edit({ drop: shift(0.6, 0.9) }) }],
    'pen-tool': ['智能矢量', { ...left, place: 0.9 }],
    pipette: ['智能取色', { ...left, place: { k: 0.9, dx: 2.2, dy: 2.2 } }],
    layers: ['智能分层', low],
    expand: ['智能扩图', own],
    frame: ['智能画板', {}],
    scaling: ['智能放大', { ...left, fit: edit({ box: (l, g) => ({ d: g.box(9, 12, 6, 6, 1.75) }) }) }],
    camera: ['智能拍照', { fit: edit({ lens: hole(10.5, 13.75, 3.75, { x: 9.75, y: 14.25, r: 3 }) }) }],
    focus: ['智能对焦', { fit: edit({ point: shift(-1.5, 1.5) }) }],
    'scan-text': ['智能识字', {}],
    'scan-face': ['智能识脸', { ...low, fit: edit({ eyes: shift(0.6, 0.1, 0.9), mouth: (l, g) => ({ d: g.arc(11, 10.5, 3.6, 145, 35) }) }) }],
    'layout-template': ['智能布局', {}],
    'layout-dashboard': ['智能看板', { ...low, run: true, allow: { ...JOINT, ...SEAM }, fit: inFill({ v: (l, g) => ({ d: g.seg(12, 3 + inset(g), 12, 19) }), hl: (l, g) => ({ d: g.seg(1 + inset(g), 15, 12, 15) }), hr: (l, g) => ({ d: g.seg(12, 7.35, 23 - inset(g), 7.35) }) }) }],
    'layout-grid': ['智能应用中心', { place: 0.94, drop: ['t1'] }],
    shapes: ['智能图形', { ...low, drop: ['circ'], allow: REDRAWN, fit: edit({ tri: shift(0.4, 0.1, 0.93) }) }],
    shirt: ['智能试衣', low],
    user: ['数字人', low],
    sun: ['智能补光', { place: { k: 0.74, dx: 0.75, dy: 5.35 }, own: true }],
    sliders: ['智能调节', { ...left, fit: edit({ k1: (l, g) => ({ d: g.ring(17, 6, 4) }) }) }],
    cube: ['智能建模', { ...low, place: 0.84, run: true, allow: { ...SEAM, ...JOINT } }],
    // Sound and film
    video: ['智能视频', { place: { k: 0.76, dx: 0.3, dy: 7.2 } }],
    film: ['智能剪辑', low],
    clapperboard: ['智能短片', low],
    mic: ['语音输入', { place: { k: 0.78, dx: -1.2, dy: 5.06 } }],
    volume: ['智能配音', { ...own, place: 0.82, drop: ['w3'], fit: edit({ w1: shift(0.6, 0), w2: shift(1.4, 0) }) }],
    music: ['智能作曲', { ...low, drop: ['h2'] }],
    headset: ['智能客服', { place: 0.8 }],
    subtitles: ['智能字幕', own],
    'audio-lines': ['声音克隆', {}],
    podcast: ['智能播客', { ...low, ...own }],
    monitor: ['电脑操作', {}],
    playlist: ['智能歌单', { ...low, drop: ['head'] }],
    // Talk
    'message-square': ['智能对话', { ...own, fit: dots }],
    'message-circle': ['智能助手', { ...own, fit: dots }],
    'message-square-text': ['智能回答', { ...own, fit: text(['l1', 'l2'], 6.5, 17, 16, 14) }],
    mail: ['智能邮件', { ...low, run: true, fit: inFill({ flap: (l, g) => ({ ends: 'in', d: l.d.replace(/A\S+ \S+/, `A${11.8 + 8.4 * Math.max(0, g.s - 2)} ${11.8 + 8.4 * Math.max(0, g.s - 2)}`) }) }) }],
    phone: ['智能外呼', {}],
    bell: ['智能提醒', { place: 0.76 }],
    reply: ['智能回复', low],
    users: ['智能团队', { ...low, place: 0.9 }],
    megaphone: ['智能营销', left],
    calendar: ['智能日程', { ...own, fit: spots({ d0: [7.5, 15.4], d1: [12, 15.4], d2: [16.5, 15.4], d3: [7.5, 19], d4: [12, 19], d5: [16.5, 19] }, 1) }],
    // Knowledge
    globe: ['联网搜索', { run: true, allow: SEAM, fit: inFill({ equator: (l, g) => ({ d: g.seg(1 + inset(g), 12, 24, 12) }) }) }],
    lightbulb: ['智能灵感', { ...low, place: { k: 0.8, dx: -2, dy: 1.3 }, fx: { t: 'keys', on: ['bulb', 'seam'], o: [7.5, 8.5], s: [1.05, 0.97], ms: 360 } }],
    brain: ['深度思考', { run: true, allow: SEAM, fit: inFill({ folds: (l) => ({ d: l.d.split(/(?=M)/).slice(0, 2).join('') }) }) }],
    database: ['智能数据库', { ...low, ...own, run: true, fit: inFill({ r1: shift(0, -0.6) }) }],
    folder: ['智能文件夹', low],
    archive: ['智能归档', low],
    inbox: ['智能收件箱', {}],
    'graduation-cap': ['智能学习', { ...low, drop: ['tassel'] }],
    telescope: ['深度研究', { ...left, place: 0.86, allow: { clear: '目镜和镜筒是同一件东西的两节，与望远镜原来的画法一样挨着' } }],
    eye: ['智能视觉', { place: { k: 1, dx: 0, dy: 2 }, fit: edit({ iris: hole(11, 14.25, 3.25, { x: 10.5, y: 14.5, r: 2.4 }) }) }],
    bookmark: ['智能收藏', {}],
    link: ['智能链接', {}],
    history: ['智能记忆', { place: 0.86, fit: edit({ min: shift(0.65, 0), hour: shift(1.916, 1.716, 0.88) }) }],
    network: ['思维导图', low],
    // Development
    code: ['智能编程', { place: { k: 0.8, dx: 0.2, dy: 4.6 }, fit: edit({ slash: shift(0.35, 0), right: shift(0.7, 0) }) }],
    terminal: ['智能终端', own],
    bug: ['智能排错', { allow: JOINT }],
    'git-branch': ['智能分支', { drop: ['n1'] }],
    'git-pull-request': ['智能代码审查', { ...low, drop: ['n3'] }],
    blocks: ['智能搭建', {}],
    puzzle: ['智能插件', { ...low, allow: REDRAWN, fit: cornerPiece, fx: { t: 'keys', on: ['piece'], x: [-0.7], y: [-0.7], ms: 320 } }],
    function: ['智能公式', own],
    'app-window': ['智能建站', { ...low, run: true, fit: inFill({ bar: (l, g) => ({ d: g.seg(1 + inset(g), 7.35, 23 - inset(g), 7.35) }) }) }],
    smartphone: ['手机操作', low],
    cpu: ['智能芯片', { place: 0.86, allow: JOINT, fit: edit({ core: (l, g, ctx) => ({ k: 'solid', d: ctx?.variant === 'fill' ? g.area(8.2, 12.6, 3.4, 3.4, 0.9) : g.area(8.96, 12.04, 3, 3, 0.75) }) }) }],
    settings: ['智能设置', { place: 0.86, fit: edit({ hole: hole(10.46, 13.54, 3.4) }) }],
    wrench: ['智能修复', { ...left, place: { k: 0.8, dx: 4.35, dy: 4.6 } }],
    hammer: ['智能构建', { ...left, place: 0.92 }],
    toolbox: ['智能工具箱', { ...low, allow: SEAM }],
    cursor: ['智能操作', low],
    server: ['智能运维', { allow: SEAM }],
    cloud: ['智能云', { place: { k: 0.8, dx: 0.25, dy: 5.6 } }],
    keyboard: ['智能键盘', { ...low, ...own, fit: inFill({ space: (l, g) => ({ d: g.seg(6, 15, 8, 15) }) }) }],
    rocket: ['智能部署', { at: 'foot', place: { k: 0.82, dx: 3.9, dy: 0.45 } }],
    sidebar: ['智能侧栏', { ...low, fit: inFill({ v: (l, g) => ({ d: g.seg(7, 3 + inset(g), 7, 21 - inset(g)) }) }), run: true }],
    kanban: ['智能项目', { ...low, run: true, allow: SEAM, fit: inFill({ c1: (l, g) => ({ d: g.seg(12, 8, 12, 17) }), c2: (l, g) => ({ d: g.seg(17, 8, 17, 14) }) }) }],
    // Business and daily life
    'chart-bar': ['智能分析', { ...own, fit: edit(Object.fromEntries([[6, 12], [12, 9], [18, 14]].map(([x, y], i) => [`b${i}`, (l, g) => ({ d: g.seg(x, 20 - g.s, x, y) })]))) }],
    'chart-pie': ['智能报表', { drop: ['slice'] }],
    'trending-up': ['智能预测', { ...left, place: { k: 0.84, dx: 3.68, dy: 6 }, own: true }],
    calculator: ['智能计算', { ...low, ...own, fit: spots({ k0: [8, 11.5], k1: [11.75, 11.5], k3: [8, 15.5] }, 1) }],
    briefcase: ['智能办公', { ...low, allow: SEAM }],
    'shopping-bag': ['智能导购', low],
    'shopping-cart': ['智能购物', {}],
    store: ['智能店铺', { ...low, drop: ['door'], allow: SEAM }],
    tag: ['智能标签', {}],
    shield: ['智能防护', { place: 0.86 }],
    funnel: ['智能筛选', {}],
    target: ['智能投放', { place: { k: 0.86, dx: 0.14, dy: 3.12 }, fit: edit({ mid: shift(-0.523, -0.672, 1.05), eye: (l, g, ctx) => ({ ...(ctx?.variant === 'fill' && g.s > 2 ? { on: undefined } : {}), d: g.dot(10.46, 13.44, 1 - (g.s - 2) * 0.7) }) }) }],
    map: ['智能地图', { ...low, place: 0.88 }],
    'map-pin': ['智能定位', { ...low, fit: edit({ hole: hole(12, 10, 4.85, { x: 11.5, y: 9.5, r: 3, at: 'low' }) }) }],
    home: ['智能家居', { ...low, drop: ['door', 'inside', 'swing'] }],
    stethoscope: ['智能问诊', { allow: REDRAWN, fit: chestBelow, fx: { t: 'beat', on: ['head'], o: [CHEST.x - CHEST.R, CHEST.y], amp: 0.08 } }],
    'credit-card': ['智能支付', { ...low, fit: inFill({ stripe: shift(0, -0.3) }), allow: { sliver: '粗字重下磁条到缺口之间比四分之三线宽略窄；磁条贯穿卡面，两端斜切圆角' } }],
    'chef-hat': ['智能食谱', { place: { k: 0.69, dx: 0.25, dy: 6.8 }, fit: hatBand, fx: { t: 'keys', on: ['puff', 'seam-puff'], o: [8.53, 18.5], s: [1.05, 0.98], ms: 420 } }],
    gauge: ['智能评测', low],
    luggage: ['智能旅行', { ...low, place: 0.88 }],
    gamepad: ['智能游戏', { place: 0.9, fit: spots({ b0: [15.4, 15.6] }, 1) }],
    leaf: ['植物识别', { place: 0.86 }],
    laptop: ['笔记本智能操作', {}],
    tablet: ['平板智能操作', low],
    watch: ['AI 手表', { ...low, allow: JOINT }],
    printer: ['智能打印', low],
    'hard-drive': ['本地模型', { fit: inFill({ led: (l, g) => ({ d: g.circ(6.5, 15.5, 1.12) }), bar: (l, g) => ({ d: g.seg(10.5, 15.5, 18, 15.5) }) }) }],
    'memory-stick': ['模型内存', { place: 0.84 }],
    plug: ['智能接入', { ...low, place: 0.9 }],
    webhook: ['智能回调', {}],
    braces: ['智能代码段', {}],
    variable: ['智能变量', {}],
    binary: ['智能数据', {}],
    copy: ['智能仿写', {}],
    signature: ['智能签名', { place: 0.84 }],
    stamp: ['智能盖章', { ...low, place: { k: 0.94, dx: 0.3, dy: 0.15 }, allow: JOINT }],
    columns: ['智能分栏', { ...low, run: true, fit: inFill({ v1: (l, g) => ({ d: g.seg(7, 3 + inset(g), 7, 21 - inset(g)) }), v2: (l, g) => ({ d: g.seg(14, 3 + inset(g), 14, 19) }) }), allow: SEAM }],
    blend: ['智能融合', {}],
    atom: ['智能科学', {}],
    send: ['智能发送', { at: 'foot', place: 0.86 }],
    download: ['智能下载', {}],
    fingerprint: ['智能指纹', {}],
    'scan-barcode': ['智能扫码', {}],
    'chart-line': ['智能走势', { place: 0.86 }],
    'chart-area': ['智能趋势图', {}],
    route: ['智能路线', { fit: edit({ start: shift(0.1, -0.1, 0.94) }) }],
    clock: ['智能定时', { ...low, place: { k: 0.86, dx: 0.14, dy: 0.24 }, fit: edit({ hour: (l, g) => ({ d: g.seg(10.46, 10.56, 6.8, 12.7) }) }) }],
    timer: ['智能计时', {}],
    star: ['智能推荐', low],
    heart: ['智能陪伴', low],
    lock: ['智能加密', low],
    gift: ['智能送礼', { ...low, allow: SEAM }],
    percent: ['智能折扣', {}],
    plane: ['智能行程', { ...low, place: 0.84 }],
    building: ['智能楼宇', low],
    factory: ['智能制造', { fit: (L, g) => { const f = factoryParts(g, true); return L.map((l, i) => ({ ...l, d: f[i].d })); } }],
    landmark: ['智能政务', { ...low, drop: ['c2', 'c3'] }],
    'cooking-pot': ['智能烹饪', low],
    'thumbs-up': ['智能评价', { ...low, place: 0.9 }],
  };
  return Object.fromEntries(Object.entries(F).map(([of, [label, o]]) => [`${of}-ai`, ai(I[of], label, o)]));
}
