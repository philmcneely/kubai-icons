// Copyright (c) 2026 Kubai087. Licensed under the Kubai Icons License; see LICENSE.
// Shared parts for the SF-style line set: the role names, number rounding, and shapes that more
// than one icon is built from. Every icon file (icons.mjs and set/*.mjs) imports from here, so a
// shape is drawn the same way wherever it appears. Coordinates follow GUIDE.md §1: the 24 grid,
// outlines placed by their outer edge, centre lines on whole numbers at the regular stroke 2.
export { geo, shell, line, solid } from './kit.mjs';
import { bent, arc, drawn } from './smooth.mjs';

export const n = (v) => +(+v).toFixed(3);
export const P = 'primary', S = 'secondary', D = 'detail';

// Hover motion of a part that is aligned on one side: it is resized to k times its length along key
// (gx or gy) and back, smoothly and without a swing past either size. The side it is aligned on, at
// the point o, never moves. wait holds it back by that many steps, so parts can follow one another.
const STEP = 60;
const swell = (from, to, wait) => [...Array(wait + 1).fill(from), ...Array.from({ length: 13 }, (_, i) => n(from + (to - from) * (i < 6 ? (i + 1) / 6 : (12 - i) / 7)))];
export function resize(on, key, k, o, wait = 0) {
  const keys = swell(1, k, wait);
  return { t: 'keys', on, o, ms: keys.length * STEP, [key]: keys };
}
// The same for a part hidden at rest: it grows from a dot at o, under another line's end, and back.
// It shows and hides only as that dot, so give the other line the same wait, 1 or more.
export function sprout(on, key, o, wait = 1) {
  const keys = [...swell(0.01, 1, wait), 0.01], end = keys.length - 1;
  return { t: 'keys', on, o, ghost: true, ms: keys.length * STEP, [key]: keys, a: keys.map((_, i) => (i > 0 && i < end ? 1 : 0)) };
}

// A circular fillet of radius R at corner Q of the path A → Q → B (centre line): the points where
// it leaves the edge from A and joins the edge to B, and the SVG arc between them. The arc is
// tangent to both edges, so the outline turns without a kink (a hand's thumb into its palm).
export function fillet(A, Q, B, R) {
  const u = [A[0] - Q[0], A[1] - Q[1]], v = [B[0] - Q[0], B[1] - Q[1]], lu = Math.hypot(...u), lv = Math.hypot(...v);
  const ua = [u[0] / lu, u[1] / lu], va = [v[0] / lv, v[1] / lv];
  const half = Math.acos(Math.max(-1, Math.min(1, ua[0] * va[0] + ua[1] * va[1]))) / 2, t = R / Math.tan(half);
  const p0 = [Q[0] + ua[0] * t, Q[1] + ua[1] * t], p1 = [Q[0] + va[0] * t, Q[1] + va[1] * t];
  const sweep = -ua[0] * va[1] + ua[1] * va[0] > 0 ? 1 : 0; // a right turn (clockwise on screen) sweeps 1
  return { p0, p1, arc: `A${n(R)} ${n(R)} 0 0 ${sweep} ${n(p1[0])} ${n(p1[1])}` };
}

// The palm and thumb of a hand whose first finger has its left side at x and whose last finger ends
// at `from` ([x, y], its right side): the palm has a level base on the bottom margin and
// rounded-square corners, which take their shape from the style; a thumb as wide as a finger (tip
// circle of radius 2, its centre at height ty) leans out at LEAN to the left margin, and a small web
// joins it to the finger. The hand's outline starts at `start` on the finger; `d` closes it from
// `from`.
const LEAN = (56 * Math.PI) / 180;
export function thumbPalm(g, x, from, ty) {
  const rt = 2, b = 23 - g.h, tx = 1 + g.h + rt, c = Math.cos(LEAN), s = Math.sin(LEAN);
  const top = [tx + rt * s, ty - rt * c], low = [tx - rt * s, ty + rt * c], J = [x, top[1] + ((x - top[0]) * s) / c];
  const web = fillet(top, J, [x, J[1] - 10], 0.75), p = (q) => `${n(q[0])} ${n(q[1])}`;
  const palm = g.bent([from, [from[0], b, 4.25], [low[0] + ((b - low[1]) * c) / s, b, 5.5], low]).replace(/^M[^A-Za-z]*/, '');
  return { start: web.p1, d: `${palm}A${rt} ${rt} 0 0 1 ${p(top)}L${p(web.p0)}${web.arc}` };
}

// Open rounded "U" by centre line: down the left, along the bottom, up the right.
// A piece cut from a closed outline (a box left open along one side, a triangle without its tip)
// ends where a corner's curve ends, and that differs by style: a tighter corner is shorter.
// toEnds carries the ends of piece d in a straight line to those of ref, the same piece as
// designed (drawn inside withStyle(null, ...)), so the piece is as long, and the space beyond its
// ends as wide, in every style.
export function toEnds(d, ref) {
  const nums = (s) => s.match(/-?\d*\.?\d+(?:e-?\d+)?/g).map(Number);
  const first = (s) => nums(s.split(/(?=[LCQAZ])/)[0]).slice(0, 2), last = (s) => nums(s).slice(-2);
  const far = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]) > 1e-3, a = first(ref), b = last(ref);
  return (far(a, first(d)) ? `M${n(a[0])} ${n(a[1])}L${d.replace(/^M\s*/, '')}` : d) + (far(b, last(d)) ? `L${n(b[0])} ${n(b[1])}` : '');
}
export const cup = (x0, y0, x1, y1, c) => bent([[x0, y0], [x0, y1, arc(c)], [x1, y1, arc(c)], [x1, y0]]);
// Upside-down U by centre line: up the left, over the top, down the right (shackle, handle).
export const arch = (x0, x1, top, y) => { const r = (x1 - x0) / 2; return `M${n(x0)} ${n(y)}V${n(top + r)}A${n(r)} ${n(r)} 0 0 1 ${n(x1)} ${n(top + r)}V${n(y)}`; };
/**
 * A small padlock for a badge, about the badge's centre (x, y): a body 8 wide and 6 tall (outer
 * edge) below the centre and a shackle 4 tall above it, which keeps 2 open inside at any weight.
 * It reaches LOCK_REACH from the centre.
 */
export const lockMark = (g, x, y) => ({ body: g.box(x - 4, y - 2, 8, 6, 1.75), shackle: arch(x - 1 - g.h, x + 1 + g.h, y - 6 + g.h, y - 2 + g.h) });
export const LOCK_REACH = 6;

// Heart, by outer edge w wide from top to tip: two round lobes overlapping so their centres sit
// 0.8 of a radius apart (the dip between them is shallow), each side running straight down off
// its lobe, bending into a 45° line and meeting the other at the point. The sides bulge, so the
// lower half stays full. round rounds the point of a solid heart (drawn with h 0), which has no
// stroke to round it.
export function heart(g, { w = 22, top = 3.3, tip = 22.6, round = 0 } = {}) {
  const { h } = g, R = (w / 2 + 0.8 * h) / 1.8, r = R - h, d = w / 2 - R, cy = top + R, ty = tip - h;
  // the point's rounding is a corner: drawn as the style draws a corner of that radius
  round = drawn(round);
  const xl = 12 - d - r, my = cy - Math.sqrt(Math.max(r * r - d * d, 0));
  // where the bend meets the 45° line to the point, and the bend's two handles
  // (a short, wide heart moves the bend's end down the 45° line, so the bend keeps some length)
  const qy = Math.max(ty - 0.7 * (12 - xl), cy + 0.35 * (ty - cy)), Q = [12 - (ty - qy), qy];
  const k = Math.min(0.5 * (Q[0] - xl), 0.6 * (Q[1] - cy)), c1 = [xl, cy + 0.42 * (Q[1] - cy)], c2 = [Q[0] - k, Q[1] - k];
  const m = (q) => [24 - q[0], q[1]], p = (q) => `${n(q[0])} ${n(q[1])}`;
  const u = [(Q[0] - 12) / Math.hypot(Q[0] - 12, Q[1] - ty), (Q[1] - ty) / Math.hypot(Q[0] - 12, Q[1] - ty)];
  // a fillet of radius round at the point: the sides meet at 90°, so it touches each a radius up it
  const P1 = round > 0 ? [12 + u[0] * round, ty + u[1] * round] : [12, ty];
  const left = `L${p(Q)}C${p(c2)} ${p(c1)} ${n(xl)} ${n(cy)}A${n(r)} ${n(r)} 0 0 1 12 ${n(my)}`;
  const right = `A${n(r)} ${n(r)} 0 0 1 ${n(24 - xl)} ${n(cy)}C${p(m(c1))} ${p(m(c2))} ${p(m(Q))}`;
  return round > 0
    ? `M${p(P1)}${left}${right}L${p(m(P1))}A${n(round)} ${n(round)} 0 0 1 ${p(P1)}Z`
    : `M12 ${n(ty)}${left}${right}Z`;
}
// Pin: a circle and the two lines tangent to it from the tip.
export function pin(g, { cx = 12, cy = 10, R = 8.9, tip = 22.9 } = {}) {
  const r = R - g.h, ty = tip - g.h * 1.3, b = Math.acos(r / (ty - cy));
  const Pt = (a) => `${n(cx + r * Math.cos(a))} ${n(cy + r * Math.sin(a))}`;
  return `M${n(cx)} ${n(ty)}L${Pt(Math.PI / 2 + b)}A${n(r)} ${n(r)} 0 1 1 ${Pt(Math.PI / 2 - b)}Z`;
}
// Cloud: circles left to right standing on one base line; each arc runs clockwise round its own
// circle and is a large arc when it turns past 180°.
export function cloud(g, circles, base) {
  const C = circles.map(([x, y, R]) => [x, y, R - g.h]), yb = base - g.h;
  const meet = ([x1, y1, r1], [x2, y2, r2]) => {
    const dx = x2 - x1, dy = y2 - y1, Dd = Math.hypot(dx, dy), a = (r1 * r1 - r2 * r2 + Dd * Dd) / (2 * Dd), hh = Math.sqrt(Math.max(r1 * r1 - a * a, 0));
    const mx = x1 + (a * dx) / Dd, my = y1 + (a * dy) / Dd;
    const p1 = [mx + (hh * dy) / Dd, my - (hh * dx) / Dd], p2 = [mx - (hh * dy) / Dd, my + (hh * dx) / Dd];
    return p1[1] < p2[1] ? p1 : p2;
  };
  const p = (q) => `${n(q[0])} ${n(q[1])}`;
  const arc = ([cx, cy, r], from, to) => {
    const a = (q) => Math.atan2(q[1] - cy, q[0] - cx), turn = (((a(to) - a(from)) * 180) / Math.PI + 360) % 360;
    return `A${n(r)} ${n(r)} 0 ${turn > 180 ? 1 : 0} 1 ${p(to)}`;
  };
  const stops = [[C[0][0], yb], ...C.slice(0, -1).map((c, i) => meet(c, C[i + 1])), [C[C.length - 1][0], yb]];
  return `M${p(stops[0])}` + C.map((c, i) => arc(c, stops[i], stops[i + 1])).join('') + 'Z';
}

/** The angle (degrees) an arc of radius r leaves open before its own or another arc's start, so a
 *  head's tip there stays a clear gap from it: rotate-cw, rotate-ccw, sync. */
export const gapAngle = (g, r) => (2 * Math.asin((g.g + g.s + HEAD_GAP) / (2 * r)) * 180) / Math.PI;
// What that gap is wider by than the clear band of a cut: at a cut's width the tip reads as touching.
const HEAD_GAP = 1.25;
// The cloud of every cloud icon, by outer circles, 22 × 16.5 (x 1..23, y 2.5..19): a large round
// crown on the left and a smaller round end on the right, both standing on the flat base; the top
// runs level from the crown onto the right end. crown is the crown's index in C.
export const CLOUD = { C: [[9.25, 10.75, 8.25], [17, 13, 6]], crown: 0, top: 2.5, base: 19 };
// Puffs left to right joined by concave fillets (outer radius F), each arc clockwise round its
// own circle. Closed on the base line (outer y), which the end circles stand on; or, with open =
// [a0, a1], an open line from angle a0 on the first circle to angle a1 on the last (degrees,
// screen angles: 90 is straight down).
export function puffs(g, circles, base, F = 1.5, open) {
  const { h } = g, C = circles.map(([x, y, R]) => [x, y, R - h]), f = F + h;
  const p = (q) => `${n(q[0])} ${n(q[1])}`;
  const arc = ([cx, cy, r], from, to) => {
    const a = (q) => Math.atan2(q[1] - cy, q[0] - cx), turn = (((a(to) - a(from)) * 180) / Math.PI + 360) % 360;
    return `A${n(r)} ${n(r)} 0 ${turn > 180 ? 1 : 0} 1 ${p(to)}`;
  };
  // the fillet's centre lies outside, r + f from both circle centres, in the notch above them
  const notch = ([x1, y1, r1], [x2, y2, r2]) => {
    const dx = x2 - x1, dy = y2 - y1, Dd = Math.hypot(dx, dy), a = (r1 * r1 - r2 * r2 + Dd * Dd) / (2 * Dd), hh = Math.sqrt(Math.max(r1 * r1 - a * a, 0));
    const mx = x1 + (a * dx) / Dd, my = y1 + (a * dy) / Dd, q1 = [mx + (hh * dy) / Dd, my - (hh * dx) / Dd], q2 = [mx - (hh * dy) / Dd, my + (hh * dx) / Dd];
    return q1[1] < q2[1] ? q1 : q2;
  };
  const toward = ([cx, cy, r], Q) => { const l = Math.hypot(Q[0] - cx, Q[1] - cy); return [cx + (r * (Q[0] - cx)) / l, cy + (r * (Q[1] - cy)) / l]; };
  const at = ([cx, cy, r], a) => [cx + r * Math.cos((a * Math.PI) / 180), cy + r * Math.sin((a * Math.PI) / 180)];
  const first = open ? at(C[0], open[0]) : [C[0][0], base - h], last = open ? at(C[C.length - 1], open[1]) : [C[C.length - 1][0], base - h];
  let d = `M${p(first)}`, from = first;
  for (let i = 0; i < C.length - 1; i++) {
    const [c1, c2] = [C[i], C[i + 1]], Q = notch([c1[0], c1[1], c1[2] + f], [c2[0], c2[1], c2[2] + f]);
    const t1 = toward(c1, Q), t2 = toward(c2, Q);
    d += arc(c1, from, t1) + `A${n(f)} ${n(f)} 0 0 0 ${p(t2)}`;
    from = t2;
  }
  return d + arc(C[C.length - 1], from, last) + (open ? '' : 'Z');
}
// CLOUD scaled by k about its middle (12, 12) and moved so its middle is at cx and its base (outer)
// at base; the stroke stays. With open = [a0, a1] it is an open line from angle a0 on the first
// puff to angle a1 on the last (degrees, screen angles: 90 is straight down). crown grows the
// crown's outer radius (its top rises by 2 × crown), for a cloud that holds a mark.
export function cloudAt(g, k = 1, cx = 12, base = CLOUD.base, { open, crown = 0 } = {}) {
  const { h } = g, [[x1, y1, r1], [x2, y2, r2]] = cloudPuffs(k, cx, base, crown).map(([x, y, R]) => [x, y, R - h]);
  const at = (x, y, r, a) => `${n(x + r * Math.cos((a * Math.PI) / 180))} ${n(y + r * Math.sin((a * Math.PI) / 180))}`;
  // the crown's arc ends level with the top of the right end
  const yt = y2 - r2, xt = x1 + Math.sqrt(Math.max(r1 * r1 - (yt - y1) ** 2, 0));
  const a0 = open ? open[0] : 90, turn = (((Math.atan2(yt - y1, xt - x1) * 180) / Math.PI - a0) % 360 + 360) % 360;
  return `M${open ? at(x1, y1, r1, a0) : `${n(x2)} ${n(base - h)}H${n(x1)}`}A${n(r1)} ${n(r1)} 0 ${turn > 180 ? 1 : 0} 1 ${n(xt)} ${n(yt)}H${n(x2)}` +
    `A${n(r2)} ${n(r2)} 0 0 1 ${open ? at(x2, y2, r2, open[1]) : `${n(x2)} ${n(base - h)}Z`}`;
}
// The outer circles [x, y, R] of that cloud, left to right.
export function cloudPuffs(k = 1, cx = 12, base = CLOUD.base, crown = 0) {
  const dy = base - (12 + (CLOUD.base - 12) * k);
  return CLOUD.C.map(([x, y, R], i) => {
    const c = i === CLOUD.crown ? crown : 0;
    if (i !== CLOUD.C.length - 1) return [cx + (x - 12) * k, 12 + (y - 12) * k + dy - c, R * k + c];
    // the right end stands on the base and its top, where the level top runs, is on a whole pixel
    const r = (base - Math.round(base - 2 * R * k)) / 2;
    return [cx + (x - 12) * k, base - r, r];
  });
}
// A hill in a frame: an arc from the bottom edge up into the right edge (centre lines).
export function hill(g, { cx = 18, cy = 25.8, r = 12.8, bottom = 21, right = 23 } = {}) {
  const yb = bottom - g.h, xr = right - g.h;
  const x0 = cx - Math.sqrt(r * r - (cy - yb) ** 2), y1 = cy - Math.sqrt(r * r - (xr - cx) ** 2);
  return `M${n(x0)} ${n(yb)}A${n(r)} ${n(r)} 0 0 1 ${n(xr)} ${n(y1)}`;
}
// Flag cloth: from the pole to a swallowtail notch cut by an arc (centre line).
export function flagCloth(g, { x0 = 4, x1 = 22, y0 = 2, y1 = 15, depth = 4 } = {}) {
  const { h } = g, top = y0 + h, bot = y1 - h, xr = x1 - h, c = bot - top, R = (c * c / 4 + depth * depth) / (2 * depth);
  return `M${n(x0)} ${n(top)}H${n(xr)}A${n(R)} ${n(R)} 0 0 0 ${n(xr)} ${n(bot)}H${n(x0)}Z`;
}
// Five-point star; the points are rounded, so they are drawn out by what the rounding takes back.
// Where a style squares the points and joins them at a point (styles.mjs, join 'miter'), a small
// star (in a frame, as a badge: g.sc) has no room left for its counter: its points are as long
// as it is wide, and the fit that follows makes it smaller still. Its inner corners then move
// out, without a step, so the counter keeps STAR.open between them and the middle at the size
// the star is placed (the join at an inner corner reaches 1.1 half strokes); no farther than
// STAR.wide, where it would read as a pentagon. Wider points are shorter ones too (69 degrees
// at 0.6 against 53), so the star is fitted less. Every corner stays a point, and a star drawn
// at full size keeps its shape at every weight.
const STAR = { open: 2.6, wide: 0.62 };
export function star(g, { cx = 12, cy = 12.3, R = 9.25, k = 0.55, tip = 1.6, tilt = 0 } = {}) {
  const Rc = R - g.h + tip * (1 / Math.sin(Math.PI / 10) - 1), pts = [];
  if (g.style?.join === 'miter') k = Math.max(k, Math.min(STAR.wide, (STAR.open / g.sc + 1.1 * g.h) / Rc));
  for (let i = 0; i < 10; i++) {
    const a = ((tilt - 90 + i * 36) * Math.PI) / 180, rr = i % 2 ? Rc * k : Rc;
    pts.push([cx + rr * Math.cos(a), cy + rr * Math.sin(a)]);
  }
  return g.polygon(pts, pts.map((_, i) => (i % 2 ? 0.9 : tip)));
}
// An arrowhead drawn whole in the fill: the arrow's legs (the last subpath of layer arrow) and a
// solid behind them (layer head), from leg end a over the tip t to leg end b. Round ends melt into
// the solid; flat ones would stick out of it as four notched corners. With flat ends the head is
// one triangle instead, as wide as the flat legs reach, its back a little behind them, and the
// legs stop inside it.
export function flatHead(g, layers, [a, t, b], arrow = 'arrow', head = 'head') {
  if (g.style?.cap !== 'flat') return layers;
  const u = [(a[0] + b[0]) / 2 - t[0], (a[1] + b[1]) / 2 - t[1]], leg = Math.hypot(a[0] - t[0], a[1] - t[1]), cos = Math.hypot(...u) / leg;
  const at = (p, by) => { const k = Math.max(0.1, 1 - by / leg); return [t[0] + (p[0] - t[0]) * k, t[1] + (p[1] - t[1]) * k]; };
  const in1 = (0.75 * g.h) / cos, in2 = in1 + g.h, legs = g.pl([at(a, in2), t, at(b, in2)]);
  return layers.map((l) => (l.ghost ? l
    : l.n === arrow ? { ...l, d: l.d.replace(/M[^M]*$/, legs) }
    : l.n === head ? { ...l, k: 'shell', d: g.pl([at(a, in1), t, at(b, in1)], true) } : l));
}
// The clear band under a clip (fill) x0..x1, its bottom at yb, on a board whose top edge is at 3 and
// whose sides stand 5 outside the clip: straight sides up through the top. They cross the board's
// round top corners at a slant, which would leave a thin point of board beside the band; a round
// notch where they cross (centred on the crossing, read on a circle of radius 4.25) meets both
// edges square instead. A style that squares the corners takes the notches back with them.
export function clipCut(g, x0, x1, yb) {
  const w = g.g, xl = x0 - w, xr = x1 + w, R = 4.25 * relief(g), off = Math.max(0, x0 - 5 + R - xl), r = 0.5 * g.s * relief(g);
  const yc = 3 + R - Math.sqrt(Math.max(0, R * R - off * off));
  return g.area(xl, 0, xr - xl, yb + w, [0, 0, 2 + w, 2 + w]) + (r > 0.1 ? g.circ(xl, yc, r) + g.circ(xr, yc, r) : '');
}
// Gear: eight teeth, as one rounded polygon.
export function gear(g, { R = 11, root = 8.35, top = 1.9, base = 3.25 } = {}) {
  const ro = R - g.h, ri = root - g.h, pts = [], rad = [];
  // Neighbouring teeth cross a little at their feet, which the rounding there takes up. The squarer
  // a style's corners, the closer the two feet draw to the point where the teeth's sides meet; mitered, or with square corners, that point is the foot.
  const one = g.style?.join === 'miter' || g.square >= 1, sq = one ? 1 : g.square;
  const foot = [ri * Math.cos(base / ri), ri * Math.sin(base / ri)], k = (foot[1] - top) / (ro - foot[0]), T = Math.tan(Math.PI / 8);
  const mx = (top + k * ro) / (T + k), low = [foot[0] + (mx - foot[0]) * sq, foot[1] + (mx * T - foot[1]) * sq];
  for (let i = 0; i < 8; i++) {
    const c = ((i * 45 - 90) * Math.PI) / 180, ab = Math.atan2(low[1], low[0]), ri = Math.hypot(...low);
    const u = [Math.cos(c), Math.sin(c)], v = [-u[1], u[0]];
    // tooth tops are flat at the outer radius, so the four upright teeth sit on whole pixels
    if (!one) { pts.push([12 + ri * Math.cos(c - ab), 12 + ri * Math.sin(c - ab)]); rad.push(0.75); }
    for (const k of [-1, 1]) { pts.push([12 + ro * u[0] + k * top * v[0], 12 + ro * u[1] + k * top * v[1]]); rad.push(1.1); }
    pts.push([12 + ri * Math.cos(c + ab), 12 + ri * Math.sin(c + ab)]); rad.push(0.75);
  }
  return g.polygon(pts, rad);
}
/**
 * How much of the rounding where a clear band meets an edge a style keeps: all of it up to crisp
 * (a smaller one leaves thin strips beside round bands), then less and less, none with square corners.
 */
export const relief = (g) => Math.min(1, (1 - g.square) / 0.6);
// Speaker: a box and its cone, x 1..10.
// Speaker: a box and a cone, 9 wide. The cone's tips are sharp and rounded, so their corners are
// drawn out past 3..21 by what the rounding takes back, and the ink reaches 3..21.
// (q: as its corners turn square the cone's tips would reach out by three units, so they come in,
// and the box's edges move onto whole pixels)
export const speaker = (g) => { const { h } = g, q = Math.max(0, 2 * g.square - 1), e = 1.7 - h - 1.75 * q, b = 7.5 + 0.5 * q; return g.polygon([[1 + h, b], [4.5, b], [10 - h, 3 + h - e], [10 - h, 21 - h + e], [4.5, 24 - b], [1 + h, 24 - b]], [1.9, 0.6, 1.3, 1.3, 0.6, 1.9]); };
// A gear drawn at the size of a cloud's mark, solid by its ink edge with a round hub hole, so the
// ring round the hole is one stroke wide and the teeth stay square: six broad teeth, since the
// settings gear's eight would close up once scaled down. R is the outer edge of the tooth tops,
// root the outer edge of the gaps between them; at the mark's 0.8 the upright tooth tops land on
// whole pixels.
export function smallGear(g, cx, cy, { teeth = 6, R = 6.25, root = 4.75, top = 1.2, base = 1.9 } = {}) {
  const pts = [], rad = [], hole = root - g.s;
  for (let i = 0; i < teeth; i++) {
    const c = ((i * 360) / teeth - 90) * Math.PI / 180, ab = base / root, u = [Math.cos(c), Math.sin(c)], v = [-u[1], u[0]];
    pts.push([cx + root * Math.cos(c - ab), cy + root * Math.sin(c - ab)]); rad.push(0.4);
    for (const k of [-1, 1]) { pts.push([cx + R * u[0] + k * top * v[0], cy + R * u[1] + k * top * v[1]]); rad.push(0.5); }
    pts.push([cx + root * Math.cos(c + ab), cy + root * Math.sin(c + ab)]); rad.push(0.4);
  }
  // the hole runs the other way round, so it stays empty
  return g.polygon(pts, rad) + `M${n(cx + hole)} ${n(cy)}A${n(hole)} ${n(hole)} 0 1 0 ${n(cx - hole)} ${n(cy)}A${n(hole)} ${n(hole)} 0 1 0 ${n(cx + hole)} ${n(cy)}Z`;
}
// The corners and middles of a dashed square, 2..22 (square-dashed, margin): four corners and a
// short dash in the middle of each side.
export function dashedSquare(g) {
  const { h } = g, a = 2 + h, b = 22 - h, c = 5 - h, m = Math.max(0.5, 12 - (a + c) - g.s - g.clear);
  const corner = (...p) => g.bent([p[0], [...p[1], g.arcOf(g.round(c))], p[2]]);
  return corner([a, a + c], [a, a], [a + c, a]) + corner([b - c, a], [b, a], [b, a + c]) + corner([b, b - c], [b, b], [b - c, b]) + corner([a + c, b], [a, b], [a, b - c]) +
    g.seg(12 - m, a, 12 + m, a) + g.seg(b, 12 - m, b, 12 + m) + g.seg(12 - m, b, 12 + m, b) + g.seg(a, 12 - m, a, 12 + m);
}
