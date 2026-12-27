import C from './config.js';
import {AREAS, TALK} from './script.js';

const T = C.tile, VW = 20, VH = 12;
const cv = document.getElementById('ncv'), ctx = cv.getContext('2d');
cv.width = VW * T; cv.height = VH * T; ctx.imageSmoothingEnabled = false;
const $ = id => document.getElementById(id);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* ---------- assets ---------- */
const IMG = {}, SND = {};
const url = p => encodeURI(C.base + p);
function img(src) { if (!src) return null; if (!IMG[src]) { const i = new Image(); i.src = url(src); IMG[src] = i; } return IMG[src]; }
function ok(i) { return i && i.complete && i.naturalWidth > 0; }
let music = null, muted = false;
function playMusic(src) {
  if (!src || muted) return;
  if (music && music.dataset.src === src) return;
  if (music) music.pause();
  music = new Audio(url(src)); music.dataset.src = src; music.loop = true; music.volume = .35; music.play().catch(() => {});
}
function sfx(name) {
  const src = C.sfx[name]; if (!src || muted) return;
  if (!SND[src]) SND[src] = new Audio(url(src));
  const a = SND[src].cloneNode(); a.volume = .5; a.play().catch(() => {});
}
function preload() {
  Object.values(C.sheets).forEach(img);
  [C.hero, ...Object.values(C.npcs), ...Object.values(C.enemies)].forEach(s => img(s.src));
  Object.values(C.weapons).forEach(w => { img(w.icon); img(w.hand); });
  if (C.ui.heart) { img(C.ui.heart); document.documentElement.style.setProperty('--nheart', `url("${url(C.ui.heart)}")`); }
  Object.values(C.themes).forEach(t => t.flag && t.flag.forEach(img));
}

/* ---------- random ---------- */
function rng(seed) { let s = seed >>> 0 || 1; return () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296; }
function hash(str) { let h = 2166136261; for (const c of str) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0; }

/* ---------- save ---------- */
let U = 'guest', K = 'ninja-' + U;
let G = null;
function fresh() { return {area: 0, hp: 6, weapons: [C.startWeapon], weapon: C.startWeapon, hearts: {}, conv: {}, gifts: {}, name: '', seed: Math.random() * 1e9 | 0, won: false}; }
function save() { try { localStorage.setItem(K, JSON.stringify(G)); } catch (e) {} }
function load() { try { G = JSON.parse(localStorage.getItem(K)); } catch (e) { G = null; } G = Object.assign(fresh(), G || {}); }

/* ---------- map ---------- */
const MW = 48, MH = 32;
let M = null;
function noise(r) {
  const g = []; const cw = 6;
  const gw = Math.ceil(MW / cw) + 2, gh = Math.ceil(MH / cw) + 2;
  for (let i = 0; i < gw * gh; i++) g.push(r());
  const at = (x, y) => g[y * gw + x];
  return (x, y) => {
    const gx = x / cw, gy = y / cw, x0 = gx | 0, y0 = gy | 0, fx = gx - x0, fy = gy - y0;
    const sx = fx * fx * (3 - 2 * fx), sy = fy * fy * (3 - 2 * fy);
    const a = at(x0, y0) + (at(x0 + 1, y0) - at(x0, y0)) * sx, b = at(x0, y0 + 1) + (at(x0 + 1, y0 + 1) - at(x0, y0 + 1)) * sx;
    return a + (b - a) * sy;
  };
}
function build(ai) {
  const A = AREAS[ai], th = C.themes[A.theme], r = rng(hash(G.seed + ':' + ai)), n = noise(r);
  const ground = [], prop = [], solid = [], mask = [], deco = [], path = [];
  for (let y = 0; y < MH; y++) for (let x = 0; x < MW; x++) {
    const i = y * MW + x;
    ground[i] = r() < .12 ? th.alt[(r() * th.alt.length) | 0] : th.main[(r() * th.main.length) | 0];
    mask[i] = x === 0 || y === 0 || x === MW - 1 || y === MH - 1 || n(x, y) > th.density;
    prop[i] = null; solid[i] = false; deco[i] = null; path[i] = false;
  }
  const spawn = {x: 2, y: MH >> 1}, exit = {x: MW - 3, y: 4 + ((r() * (MH - 8)) | 0)};
  const npcAt = {x: 14 + ((r() * 16) | 0), y: 5 + ((r() * (MH - 10)) | 0)};
  const open = (x, y) => { if (x < 1 || y < 1 || x >= MW - 1 || y >= MH - 1) return; mask[y * MW + x] = false; };
  const carve = (x, y) => { if (x < 1 || y < 1 || x >= MW - 1 || y >= MH - 1) return; const i = y * MW + x; mask[i] = false; path[i] = true; ground[i] = th.path[(r() * th.path.length) | 0]; };
  const clear = (cx, cy, rad) => { for (let y = cy - rad; y <= cy + rad; y++) for (let x = cx - rad; x <= cx + rad; x++) open(x, y); };
  const walk = (a, b) => { let x = a.x, y = a.y; while (x !== b.x || y !== b.y) { carve(x, y); carve(x, y + 1); if (x !== b.x && (y === b.y || r() < .6)) x += Math.sign(b.x - x); else y += Math.sign(b.y - y); } carve(x, y); carve(x, y + 1); };
  walk(spawn, npcAt); walk(npcAt, exit); clear(spawn.x, spawn.y, 2); clear(npcAt.x, npcAt.y, 2); clear(exit.x, exit.y, 1);
  const big = th.props.filter(p => (p[3] || 1) * (p[4] || 1) > 1), small = th.props.filter(p => (p[3] || 1) * (p[4] || 1) === 1);
  const fits = (x, y, w, h) => { for (let j = 0; j < h; j++) for (let k = 0; k < w; k++) { const xx = x + k, yy = y + j; if (xx >= MW || yy >= MH || !mask[yy * MW + xx] || solid[yy * MW + xx]) return false; } return true; };
  for (let y = 0; y < MH; y++) for (let x = 0; x < MW; x++) {
    const i = y * MW + x; if (!mask[i] || solid[i]) continue;
    let pick = null;
    if (r() < .8) for (let t = 0; t < 6 && !pick; t++) { const p = big[(r() * big.length) | 0]; if (p && fits(x, y, p[3], p[4])) pick = p; }
    if (!pick) pick = small[(r() * small.length) | 0];
    const w = pick[3] || 1, h = pick[4] || 1;
    prop[i] = pick;
    for (let j = 0; j < h; j++) for (let k = 0; k < w; k++) if (x + k < MW && y + j < MH) solid[(y + j) * MW + x + k] = true;
  }
  for (let i = 0; i < MW * MH; i++) if (!solid[i] && !path[i] && th.deco && r() < .05) deco[i] = th.deco[(r() * th.deco.length) | 0];
  const enemies = [];
  for (let k = 0; k < A.enemies.count; k++) {
    for (let t = 0; t < 200; t++) {
      const x = 4 + ((r() * (MW - 8)) | 0), y = 2 + ((r() * (MH - 4)) | 0);
      if (!solid[y * MW + x] && Math.abs(x - spawn.x) + Math.abs(y - spawn.y) > 8 && Math.abs(x - npcAt.x) + Math.abs(y - npcAt.y) > 4) {
        enemies.push({kind: A.enemies.kind[k % A.enemies.kind.length], x: x * T, y: y * T, hp: A.enemies.hp, max: A.enemies.hp, vx: 0, vy: 0, t: 0, hit: 0, dead: false, dir: 'down', home: {x: x * T, y: y * T}});
        break;
      }
    }
  }
  const npc = {id: A.npc.id, x: npcAt.x * T, y: npcAt.y * T, dir: 'down'};
  return {ground, prop, solid, deco, spawn, exit, npc, enemies, theme: th};
}

/* ---------- player ---------- */
const P = {x: 0, y: 0, dir: 'down', step: 0, atk: 0, inv: 0};
function enter(ai) {
  G.area = ai; M = build(ai); P.x = M.spawn.x * T; P.y = M.spawn.y * T; P.dir = 'right'; G.hp = C.maxHp; save();
  playMusic(C.music[AREAS[ai].theme]); hud();
}
const keys = {};
addEventListener('keydown', e => {
  if (talking || !active()) return;
  const k = e.key.toLowerCase();
  if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', 'w', 'a', 's', 'd', ' ', 'e', 'enter', 'q'].includes(k)) e.preventDefault();
  keys[k] = true;
  if (k === ' ') attack();
  if (k === 'e' || k === 'enter') tryTalk();
  if (k === 'q') cycleWeapon();
});
addEventListener('keyup', e => { keys[e.key.toLowerCase()] = false; });
function active() { const s = document.getElementById('v-ninja'); return s && !s.hidden; }
function blocked(px, py) {
  const pts = [[px + 3, py + 8], [px + 12, py + 8], [px + 3, py + 15], [px + 12, py + 15]];
  for (const [x, y] of pts) { const tx = (x / T) | 0, ty = (y / T) | 0; if (tx < 0 || ty < 0 || tx >= MW || ty >= MH || M.solid[ty * MW + tx]) return true; }
  if (Math.abs(px - M.npc.x) < 12 && Math.abs(py - M.npc.y) < 12) return true;
  return false;
}
function move(dt) {
  let dx = 0, dy = 0;
  if (keys.arrowleft || keys.a) dx--; if (keys.arrowright || keys.d) dx++;
  if (keys.arrowup || keys.w) dy--; if (keys.arrowdown || keys.s) dy++;
  if (touch.dx || touch.dy) { dx = touch.dx; dy = touch.dy; }
  if (dx || dy) {
    const sp = 70 * dt, l = Math.hypot(dx, dy);
    const nx = P.x + dx / l * sp, ny = P.y + dy / l * sp;
    if (!blocked(nx, P.y)) P.x = nx; if (!blocked(P.x, ny)) P.y = ny;
    P.dir = Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : (dy > 0 ? 'down' : 'up');
    P.step += dt * 8;
  } else P.step = 0;
  const tx = ((P.x + 8) / T) | 0, ty = ((P.y + 12) / T) | 0;
  if (Math.abs(tx - M.exit.x) <= 1 && Math.abs(ty - M.exit.y) <= 1 && gateOpen()) next();
}
function gateOpen() { const A = AREAS[G.area]; return (G.hearts[A.npc.id] || 0) >= A.gate; }
function next() {
  if (G.area + 1 < AREAS.length) { sfx('gate'); enter(G.area + 1); }
}

/* ---------- combat ---------- */
function weapon() { return C.weapons[G.weapon] || C.weapons[C.startWeapon]; }
function attack() {
  if (P.atk > 0) return; P.atk = .3; sfx('swing');
  const w = weapon(), r = w.range, cx = P.x + 8 + (P.dir === 'left' ? -r : P.dir === 'right' ? r : 0), cy = P.y + 10 + (P.dir === 'up' ? -r : P.dir === 'down' ? r : 0);
  for (const e of M.enemies) {
    if (e.dead) continue;
    if (Math.hypot(e.x + 8 - cx, e.y + 8 - cy) < r + 6) {
      e.hp -= w.dmg; e.hit = .25; sfx('hit');
      const a = Math.atan2(e.y - P.y, e.x - P.x); e.vx = Math.cos(a) * 140; e.vy = Math.sin(a) * 140;
      if (e.hp <= 0) { e.dead = true; sfx('kill'); }
    }
  }
}
function cycleWeapon() { const i = G.weapons.indexOf(G.weapon); G.weapon = G.weapons[(i + 1) % G.weapons.length]; save(); hud(); }
function enemies(dt) {
  const A = AREAS[G.area];
  for (const e of M.enemies) {
    if (e.dead) continue;
    e.t -= dt; e.hit = Math.max(0, e.hit - dt);
    const d = Math.hypot(P.x - e.x, P.y - e.y);
    if (e.vx || e.vy) { e.vx *= .85; e.vy *= .85; if (Math.abs(e.vx) + Math.abs(e.vy) < 5) e.vx = e.vy = 0; }
    let mx = e.vx, my = e.vy;
    if (!mx && !my) {
      if (d < 90) { const a = Math.atan2(P.y - e.y, P.x - e.x); mx = Math.cos(a) * A.enemies.speed; my = Math.sin(a) * A.enemies.speed; }
      else { if (e.t <= 0) { e.t = 1 + Math.random() * 2; const a = Math.random() * 6.28; e.wx = Math.cos(a) * 20; e.wy = Math.sin(a) * 20; } mx = e.wx || 0; my = e.wy || 0; }
    }
    if (Math.abs(mx) + Math.abs(my) > 1) e.dir = Math.abs(mx) > Math.abs(my) ? (mx > 0 ? 'right' : 'left') : (my > 0 ? 'down' : 'up');
    const nx = e.x + mx * dt, ny = e.y + my * dt;
    if (!blockedE(nx, e.y)) e.x = nx; if (!blockedE(e.x, ny)) e.y = ny;
    if (d < 11 && P.inv <= 0) { G.hp -= 1; P.inv = 1; sfx('hurt'); hud(); if (G.hp <= 0) die(); }
  }
}
function blockedE(px, py) { const tx = ((px + 8) / T) | 0, ty = ((py + 12) / T) | 0; return tx < 0 || ty < 0 || tx >= MW || ty >= MH || M.solid[ty * MW + tx]; }
function die() { sfx('die'); G.hp = C.maxHp; P.x = M.spawn.x * T; P.y = M.spawn.y * T; for (const e of M.enemies) if (!e.dead) { e.x = e.home.x; e.y = e.home.y; } hud(); }

/* ---------- draw ---------- */
function tile(t, dx, dy) { const i = img(C.sheets[t[0]]); if (ok(i)) ctx.drawImage(i, t[1] * T, t[2] * T, (t[3] || 1) * T, (t[4] || 1) * T, dx, dy, (t[3] || 1) * T, (t[4] || 1) * T); }
function sprite(s, col, row, dx, dy, flash) {
  const i = img(s.src); if (!ok(i)) return;
  if (flash) ctx.globalAlpha = .5;
  ctx.drawImage(i, col * s.fw, row * s.fh, s.fw, s.fh, Math.round(dx), Math.round(dy), s.fw, s.fh);
  ctx.globalAlpha = 1;
}
function draw() {
  ctx.clearRect(0, 0, cv.width, cv.height);
  const now = performance.now();
  const camX = Math.max(0, Math.min(MW * T - cv.width, P.x + 8 - cv.width / 2)), camY = Math.max(0, Math.min(MH * T - cv.height, P.y + 8 - cv.height / 2));
  const x0 = (camX / T) | 0, y0 = (camY / T) | 0;
  ctx.save(); ctx.translate(-Math.round(camX), -Math.round(camY));
  for (let y = y0; y <= y0 + VH + 1 && y < MH; y++) for (let x = x0; x <= x0 + VW + 1 && x < MW; x++) { const i = y * MW + x; tile(M.ground[i], x * T, y * T); if (M.deco[i]) tile(M.deco[i], x * T, y * T); }
  const th = C.themes[AREAS[G.area].theme];
  if (th.flag && G.area < AREAS.length - 1) { const f = img(th.flag[gateOpen() ? 0 : 1]); if (ok(f)) ctx.drawImage(f, (gateOpen() ? ((now / 150) | 0) % 4 : 0) * T, 0, T, T, M.exit.x * T, M.exit.y * T, T, T); }
  const list = [];
  for (let y = Math.max(0, y0 - 3); y <= y0 + VH + 1 && y < MH; y++) for (let x = Math.max(0, x0 - 3); x <= x0 + VW + 1 && x < MW; x++) { const p = M.prop[y * MW + x]; if (p) list.push({y: (y + (p[4] || 1)) * T, f: () => tile(p, x * T, y * T)}); }
  const ns = C.npcs[M.npc.id];
  list.push({y: M.npc.y + 16, f: () => sprite(ns, ns.dir[M.npc.dir], 0, M.npc.x, M.npc.y)});
  for (const e of M.enemies) if (!e.dead) { const es = C.enemies[e.kind]; list.push({y: e.y + 16, f: () => sprite(es, es.dir[e.dir], ((now / 180) | 0) % es.frames, e.x, e.y, e.hit > 0)}); }
  const h = C.hero, col = h.dir[P.dir];
  list.push({y: P.y + 16, f: () => {
    const fl = P.inv > 0 && ((P.inv * 10) | 0) % 2;
    if (P.atk > 0 && h.attackRow != null) sprite(h, col, h.attackRow, P.x, P.y, fl);
    else sprite(h, col, P.step ? ((P.step | 0) % h.walkFrames) : 0, P.x, P.y, fl);
    const w = weapon(); if (P.atk > 0 && w.hand) { const wi = img(w.hand); if (ok(wi)) {
      const o = {down: [8, 18, Math.PI], up: [8, -2, 0], left: [-2, 11, -Math.PI / 2], right: [18, 11, Math.PI / 2]}[P.dir];
      ctx.save(); ctx.translate(P.x + o[0], P.y + o[1]); ctx.rotate(o[2]); ctx.drawImage(wi, -wi.width / 2, -wi.height / 2); ctx.restore(); } }
  }});
  list.sort((a, b) => a.y - b.y).forEach(o => o.f());
  ctx.restore();
}

/* ---------- loop ---------- */
let last = 0, running = false;
function frame(t) {
  const dt = Math.min(.05, (t - last) / 1000 || 0); last = t;
  if (active() && M && !talking && !ended) { move(dt); enemies(dt); P.atk = Math.max(0, P.atk - dt); P.inv = Math.max(0, P.inv - dt); }
  if (M) draw();
  requestAnimationFrame(frame);
}

/* ---------- HUD ---------- */
function hearts(n) {
  const full = Math.max(0, Math.min(10, n));
  return `<span class="nh">${Array.from({length: 10}, (_, i) => `<i class="${i < full ? 'on' : ''}"></i>`).join('')}</span>`;
}
function life(hp) {
  return `<span class="nh nl">${Array.from({length: C.maxHp / 2}, (_, i) => `<i class="${hp >= i * 2 + 2 ? 'on' : hp === i * 2 + 1 ? 'half' : ''}"></i>`).join('')}</span>`;
}
function hud() {
  const A = AREAS[G.area], w = weapon();
  $('narea').textContent = A.name;
  $('nhp').innerHTML = life(G.hp);
  $('nwpn').innerHTML = (w.icon ? `<img src="${url(w.icon)}" alt="">` : '') + esc(w.label);
  $('nfriends').innerHTML = Object.keys(G.hearts).map(id => `<div><b>${esc(AREAS.find(a => a.npc.id === id).npc.name)}</b>${hearts(G.hearts[id])}</div>`).join('');
}

/* ---------- talk ---------- */
let talking = false, ended = false, conv = null;
const VOCAB = new Set();
function norm(s) { return s.toLowerCase().replace(/[^a-z\s]/g, ' ').split(/\s+/).filter(Boolean); }
function key(t) { return t.replace(/h/g, '').replace(/(.)\1+/g, '$1'); }
function parseT(t) { return t.split(' ').map(w => w.startsWith('[') ? {o: true, w: key(w.slice(1, -1))} : w === '{x}' ? {x: true} : {w: key(w)}); }
function match(input, tpl) {
  const toks = norm(input).map(key), raw = norm(input), parts = parseT(tpl);
  let i = 0, cap = null, used = 0;
  for (const p of parts) {
    if (p.x) { if (i >= toks.length) return null; cap = raw[i]; i++; used++; continue; }
    let j = i; while (j < toks.length && toks[j] !== p.w && j - i < 2) j++;
    if (j < toks.length && toks[j] === p.w) { i = j + 1; used++; } else if (!p.o) return null;
  }
  if (toks.length - used > 2) return null;
  return {cap};
}
function fill(tpl, cap) { return tpl.replace(/\[|\]/g, '').replace('{x}', cap || ''); }
function sim(a, b) {
  const A = new Set(norm(a).map(key)), B = new Set(norm(b).map(key));
  let s = 0; A.forEach(t => { if (B.has(t)) s++; });
  const bg = x => { const k = norm(x).map(key).join(' '), o = new Set(); for (let i = 0; i < k.length - 1; i++) o.add(k.slice(i, i + 2)); return o; };
  const ga = bg(a), gb = bg(b); let g = 0; ga.forEach(t => { if (gb.has(t)) g++; });
  return s * 2 + g / Math.max(1, ga.size + gb.size);
}
function known(input) { const t = norm(input).map(key); if (!t.length) return 0; return t.filter(x => VOCAB.has(x)).length / t.length; }
function tryTalk() {
  const d = Math.hypot(P.x - M.npc.x, P.y - M.npc.y); if (d > 24) return;
  M.npc.dir = Math.abs(P.x - M.npc.x) > Math.abs(P.y - M.npc.y) ? (P.x > M.npc.x ? 'right' : 'left') : (P.y > M.npc.y ? 'down' : 'up');
  openTalk(M.npc.id);
}
function npcOf(id) { return AREAS.find(a => a.npc.id === id).npc; }
function openTalk(id) {
  talking = true; Object.keys(keys).forEach(k => keys[k] = false);
  if (!(id in G.hearts)) { G.hearts[id] = C.startHearts; save(); hud(); }
  const N = npcOf(id), A = AREAS.find(a => a.npc.id === id);
  const done = G.conv[id] === 'done';
  const steps = done ? TALK[(hash(id + Date.now()) % TALK.length)] : A.npc.steps;
  conv = {id, steps, i: 0, done, start: true};
  $('ndlg').hidden = false; $('nopts').innerHTML = '';
  $('nname').innerHTML = esc(N.name) + hearts(G.hearts[id]);
  sfx('talk');
  say(steps[0].npc);
  $('nin').value = ''; $('nin').focus();
}
function say(line) { $('nline').innerHTML = `<b>${esc(fillName(line[0]))}</b><small>${esc(fillName(line[1]))}</small>`; }
function heart(id, d) {
  const before = G.hearts[id];
  G.hearts[id] = Math.max(0, Math.min(10, before + d));
  if (d > 0) sfx('heart');
  $('nname').innerHTML = esc(npcOf(id).name) + hearts(G.hearts[id]);
  gifts(id, before); save(); hud();
}
let queue = [];
function gifts(id, before) {
  const N = npcOf(id);
  for (const [lvl, g] of Object.entries(N.gifts || {})) {
    const L = +lvl;
    if (before < L && G.hearts[id] >= L && !(G.gifts[id] || []).includes(L)) {
      (G.gifts[id] = G.gifts[id] || []).push(L);
      if (g.weapon && !G.weapons.includes(g.weapon)) { G.weapons.push(g.weapon); G.weapon = g.weapon; }
      queue.push(g.line);
      sfx('gift');
    }
  }
}
function answer(text) {
  if (!conv) return;
  const st = conv.steps[conv.i];
  if (!st || st.end) { close(); return; }
  for (const a of st.ans) {
    for (const t of a.t) {
      const m = match(text, t);
      if (!m) continue;
      if (a.name && m.cap) { G.name = m.cap[0].toUpperCase() + m.cap.slice(1); save(); }
      $('nopts').innerHTML = '';
      if (a.stay) { $('nline').innerHTML = [a.r, st.npc].map(l => `<b>${esc(fillName(l[0]))}</b><small>${esc(fillName(l[1]))}</small>`).join(''); return; }
      conv.i++;
      const nx = conv.steps[conv.i];
      if (a.h) heart(conv.id, a.h);
      if (!nx) { if (!conv.done) G.conv[conv.id] = 'done'; heart(conv.id, 1); conv.steps = conv.steps.concat([{end: true}]); }
      const lines = [a.r.map(fillName), ...queue.splice(0)];
      if (nx) lines.push(nx.npc.map(fillName));
      $('nline').innerHTML = lines.map(l => `<b>${esc(l[0])}</b><small>${esc(l[1])}</small>`).join('');
      if (!nx) checkWin();
      return;
    }
  }
  const sc = known(text);
  const cand = [];
  for (const a of st.ans) for (const t of a.t) cand.push(fill(t, a.name ? (guessName(text) || 'Ninja') : ''));
  const opts = [...new Set(cand)].sort((x, y) => sim(text, y) - sim(text, x)).slice(0, 3);
  $('nline').innerHTML = `<b>Hm? Did you mean...</b>`;
  $('nopts').innerHTML = opts.map(o => `<button class="btn" data-say="${esc(o)}">${esc(o)}</button>`).join('');
  sfx('huh');
  if (sc < .5) heart(conv.id, -1);
}
function fillName(s) { return s.replace('{name}', G.name || 'saathi'); }
function guessName(text) { const t = norm(text).filter(w => !VOCAB.has(key(w))); return t[0] ? t[0][0].toUpperCase() + t[0].slice(1) : ''; }
function close() { talking = false; conv = null; $('ndlg').hidden = true; hud(); }
function checkWin() {
  const last = AREAS[AREAS.length - 1];
  if (G.area === AREAS.length - 1 && (G.hearts[last.npc.id] || 0) >= 10 && !G.won) { G.won = true; save(); setTimeout(() => { close(); ended = true; $('nend').hidden = false; sfx('win'); }, 1600); }
}
$('nform').addEventListener('submit', e => { e.preventDefault(); const v = $('nin').value.trim(); if (!v && !(conv && conv.steps[conv.i].end)) return; $('nin').value = ''; answer(v); });
$('nopts').addEventListener('click', e => { const b = e.target.closest('[data-say]'); if (b) { $('nin').value = ''; answer(b.dataset.say); } });
$('nbye').addEventListener('click', close);
$('nmute').addEventListener('click', () => { muted = !muted; $('nmute').textContent = muted ? 'Sound off' : 'Sound on'; if (muted && music) music.pause(); else if (!muted) { if (music) music.play().catch(() => {}); else playMusic(C.music[AREAS[G.area].theme]); } });
$('nagain').addEventListener('click', () => { G = fresh(); ended = false; $('nend').hidden = true; enter(0); });
addEventListener('keydown', e => { if (talking && e.key === 'Escape') close(); });

/* ---------- touch ---------- */
const touch = {dx: 0, dy: 0};
document.querySelectorAll('#npad [data-d]').forEach(b => {
  const [dx, dy] = b.dataset.d.split(',').map(Number);
  const on = e => { e.preventDefault(); touch.dx = dx; touch.dy = dy; }, off = e => { e.preventDefault(); touch.dx = touch.dy = 0; };
  b.addEventListener('pointerdown', on); b.addEventListener('pointerup', off); b.addEventListener('pointerleave', off); b.addEventListener('pointercancel', off);
});
$('natk').addEventListener('pointerdown', e => { e.preventDefault(); if (!talking) attack(); });
$('ntalk').addEventListener('pointerdown', e => { e.preventDefault(); if (!talking) tryTalk(); });
$('nswap').addEventListener('pointerdown', e => { e.preventDefault(); if (!talking) cycleWeapon(); });

/* ---------- start ---------- */
function vocab() {
  const add = s => norm(s).forEach(t => VOCAB.add(key(t)));
  (window.NP_WORDS || []).forEach(w => add(w[0]));
  const walk = steps => steps.forEach(s => { if (s.npc) add(s.npc[0]); (s.ans || []).forEach(a => { a.t.forEach(t => add(t.replace(/[\[\]{}]/g, ' '))); add(a.r[0]); }); });
  AREAS.forEach(a => walk(a.npc.steps)); TALK.forEach(walk);
}
export function startNinja(user) {
  U = user || 'guest'; K = 'ninja-' + U; load(); vocab(); preload(); enter(G.area);
  if (G.won) { ended = true; $('nend').hidden = false; }
  if (!running) { running = true; requestAnimationFrame(frame); }
}
export function pauseMusic() { if (music) music.pause(); }
export function resumeMusic() { if (music && !muted) music.play().catch(() => {}); }
export const state = {P, map: () => M, game: () => G, openTalk};
