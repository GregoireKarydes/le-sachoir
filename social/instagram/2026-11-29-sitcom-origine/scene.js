// Scène réalisée pour « Pourquoi on dit « boycotter » ? » — Comic History (29 novembre 2026).
// Fil visuel : une grande feuille posée sur une table. On part de la machine à café d'aujourd'hui (case 1), on passe
// par une carte de visite et une pancarte, puis on plonge sur une carte gravée de l'Irlande : le domaine de Boycott,
// un cercle de douze villageois de papier, une rangée de onze fermes, un champ encerclé de soldats, un journal de 1880.
//  0 accroche   gros plan légèrement penché sur la case de la machine à café, travelling latéral ; « JE BOYCOTTE ! » claque
//  1 curiosité  coupe avec éclair sur une carte de visite, panoramique vertical jusqu'à « boycotter » et un « ? » rouge
//  2 verrou     volet couleur papier, insert sur une pancarte « BOYCOTT ! », poussée qui tourne
//  3 POINT      coupe très large sur la carte de l'Irlande, zoom brutal avec rebond ; la case de Boycott se plaque
//  4 raison     suivi latéral le long de onze fermes : un avis d'expulsion rouge s'épingle sur chacune, compteur 0 → 11
//  5 signature  iris ; vue du dessus tournée qui se redresse en reculant : les villageois se retournent un à un,
//               face cachée, et le cercle s'élargit autour du domaine resté seul
//  6 exemple    caméra à l'épaule, poussée qui accélère : les soldats et policiers encerclent le champ, compteur 0 → 1 000
//  7 le mot     bandes cinéma, plan fixe sur le journal de fin 1880 : « TO BOYCOTT » se tape, tampon « BOYCOTTER »
//  8 boucle     long trajet au-dessus de la feuille jusqu'à la machine à café (case 8), même cadre que le plan 0
import { g, W, H, TL, at, ub, camera, look, reset, shake, flash, wipe, iris, bars, TXT, lerp, clamp, hash, eo } from '../kit.js';
import { IMG, bulb, YELLOW } from '../core.js';
import { KIT } from '../comic.js';
const { coast, land, graticule, compass, scaleBar, pin, puppet, patchOf, PAPER, INK, SEA, RED, LAND, tex } = KIT;

const SX = 450, SY = 860;   // le point regardé arrive ici (hors de la zone couverte à droite)
const src = i => { const b = TL.beats[i]; return b && b.img && IMG[b.img] ? b.img : null; };
const CREAM = '#f4ead2', GREEN = '#4F8A57', ENG = '#B5473C', POLICE = '#2f4a3a';
const IRL = { name: 'IRLANDE', color: GREEN }, ANG = { name: 'ANGLETERRE', color: ENG };
const OFFICE = { x: 520, y: 560, w: 620, h: 450 };   // la machine à café (plans 0 et 8)
const CARD = { x: 1300, y: 420 };                     // la carte de visite (plan 1)
const SIGN = { x: 2300, y: 600 };                     // la pancarte (plan 2)
const MAP = { x: 300, y: 1100, w: 1100, h: 1050 };   // la carte gravée de l'Irlande (plans 3 et 5)
const IE = coast(850, 1620, 400, 420, 4);
const MANOR = { x: 740, y: 1520 };
const RING = { x: 760, y: 1620 };
const FIELD = { x: 2250, y: 1800 };                   // le champ gardé (plan 6)
const NEWS = { x: 1500, y: 2450, w: 760, h: 480 };   // le journal (plan 7)

// ── une case de la BD plaquée sur la feuille (avec une ombre qui se pose)
function patchAt(s, cx, cy, w, h, rot, lift = 0) {
  if (!s) return;
  const sc = 1 + .22 * lift, sh = 6 + 34 * lift;
  g.save(); g.translate(cx, cy); g.rotate(rot); g.scale(sc, sc);
  g.fillStyle = 'rgba(43,34,25,.3)'; g.fillRect(-w / 2 - 14 + sh, -h / 2 - 14 + sh, w + 28, h + 28);
  g.fillStyle = CREAM; g.fillRect(-w / 2 - 14, -h / 2 - 14, w + 28, h + 28);
  g.drawImage(patchOf(s), -w / 2, -h / 2, w, h);
  g.setLineDash([10, 8]); g.strokeStyle = 'rgba(43,34,25,.6)'; g.lineWidth = 2; g.strokeRect(-w / 2 - 7, -h / 2 - 7, w + 14, h + 14); g.setLineDash([]);
  g.strokeStyle = INK; g.lineWidth = 3; g.strokeRect(-w / 2 - 14, -h / 2 - 14, w + 28, h + 28);
  if (lift < .05) pin(0, -h / 2 - 2);
  g.restore();
}
function slapPatch(s, cx, cy, w, h, rot, t, t0) {
  const u = clamp((t - t0) / .25); if (u <= 0) return;
  patchAt(s, cx, cy, w, h, rot, 1 - eo(u));
}

// ── la machine à café (repli si la case manque)
function office(t) {
  const s = t >= at(8, 0) ? (src(8) || src(0)) : src(0);
  if (s) { patchAt(s, OFFICE.x, OFFICE.y, OFFICE.w, OFFICE.h, .025); return; }
  const { x, y, w, h } = OFFICE;
  g.fillStyle = '#d9cfb8'; g.fillRect(x - w / 2, y - h / 2, w, h); g.strokeStyle = INK; g.lineWidth = 3; g.strokeRect(x - w / 2, y - h / 2, w, h);
  g.fillStyle = '#8d8f93'; g.fillRect(x - 90, y - 180, 180, 330); g.strokeRect(x - 90, y - 180, 180, 330);
  g.fillStyle = '#2b2219'; g.fillRect(x - 40, y + 40, 80, 70);
  for (let k = 0; k < 4; k++) { g.fillStyle = k % 2 ? RED : CREAM; g.fillRect(x - 60 + k * 32, y - 130, 22, 22); }
}

// ── la carte de visite, puis le verbe et le « ? »
function nameCard(t) {
  const { x, y } = CARD;
  g.save(); g.translate(x, y); g.rotate(-.04);
  g.fillStyle = 'rgba(43,34,25,.3)'; g.fillRect(-250, -140, 520, 300);
  g.fillStyle = '#fbf6e6'; g.fillRect(-260, -150, 520, 300); g.strokeStyle = INK; g.lineWidth = 3; g.strokeRect(-260, -150, 520, 300);
  g.strokeStyle = 'rgba(43,34,25,.5)'; g.lineWidth = 1.5; g.strokeRect(-244, -134, 488, 268);
  g.fillStyle = INK; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.font = '400 54px "IM Fell English SC"'; g.fillText('Charles C. Boycott', 0, -30);
  g.font = 'italic 400 32px "IM Fell English"'; g.fillText('régisseur · Lough Mask, 1880', 0, 40);
  g.restore();
  // la flèche au crayon, le mot, le point d'interrogation
  const a = ub(t, 1, .2, .45, 'out');
  if (a > 0) {
    g.strokeStyle = INK; g.lineWidth = 5; g.lineCap = 'round';
    g.beginPath(); g.moveTo(x, y + 170); g.lineTo(x, y + 170 + 150 * a); g.stroke();
    if (a >= 1) { g.beginPath(); g.moveTo(x - 22, y + 296); g.lineTo(x, y + 322); g.lineTo(x + 22, y + 296); g.stroke(); }
    g.lineCap = 'butt';
  }
  const w = ub(t, 1, .35, .55);
  if (w > 0) { g.save(); g.globalAlpha = w; g.font = '700 74px "Old Standard TT"'; g.fillStyle = INK; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('boycotter (verbe)', x, y + 400); g.restore(); }
  const qk = ub(t, 1, .6, .85, 'back');
  if (qk > 0) { g.save(); g.translate(x + 330, y + 370); g.rotate(.12); g.scale(qk, qk); g.font = '400 180px "Lilita One"'; g.fillStyle = RED; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('?', 0, 0); g.restore(); }
}

// ── la pancarte d'aujourd'hui
function sign(t) {
  const { x, y } = SIGN, sw = Math.sin(t * 3.1) * .05;
  g.fillStyle = 'rgba(43,34,25,.28)'; g.beginPath(); g.ellipse(x + 30, y + 330, 160, 26, 0, 0, 7); g.fill();
  g.save(); g.translate(x, y + 320); g.rotate(sw);
  g.fillStyle = '#8a5a3c'; g.fillRect(-14, -300, 28, 310); g.strokeStyle = INK; g.lineWidth = 3; g.strokeRect(-14, -300, 28, 310);
  g.translate(0, -360);
  g.fillStyle = 'rgba(43,34,25,.3)'; g.fillRect(-200, -110, 420, 240);
  g.fillStyle = '#fbf3df'; g.fillRect(-210, -120, 420, 240); g.lineWidth = 4; g.strokeRect(-210, -120, 420, 240);
  g.font = '400 96px "Lilita One"'; g.fillStyle = RED; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('BOYCOTT !', 0, 6);
  g.restore();
}

// ── la carte gravée de l'Irlande
function irelandMap() {
  g.fillStyle = SEA; g.fillRect(MAP.x, MAP.y, MAP.w, MAP.h); graticule(MAP);
  land(IE, LAND[1], '', 0, 0);
  g.font = '400 40px "IM Fell English SC"'; g.fillStyle = INK; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('I R L A N D E', 560, 2010);
  g.fillStyle = SEA; g.beginPath(); g.ellipse(520, 1330, 80, 40, -.3, 0, 7); g.fill(); g.strokeStyle = INK; g.lineWidth = 2; g.stroke();
  g.font = 'italic 400 30px "IM Fell English"'; g.fillStyle = INK; g.fillText('Lough Mask', 520, 1250);
  compass(MAP.x + MAP.w - 90, MAP.y + 90, 46); scaleBar(MAP.x + 40, MAP.y + MAP.h - 70);
  g.strokeStyle = INK; g.lineWidth = 6; g.strokeRect(MAP.x, MAP.y, MAP.w, MAP.h);
}
function manor() {
  const { x, y } = MANOR;
  g.fillStyle = 'rgba(43,34,25,.3)'; g.fillRect(x - 62, y - 30, 136, 80);
  g.fillStyle = '#9a9a94'; g.fillRect(x - 70, y - 40, 140, 80); g.strokeStyle = INK; g.lineWidth = 3; g.strokeRect(x - 70, y - 40, 140, 80);
  g.fillStyle = '#5d6672'; g.beginPath(); g.moveTo(x - 82, y - 40); g.lineTo(x, y - 92); g.lineTo(x + 82, y - 40); g.closePath(); g.fill(); g.stroke();
  for (const wx of [-44, -18, 18, 44]) { g.fillStyle = '#f5e9c4'; g.fillRect(x + wx - 8, y - 26, 16, 20); }
  g.fillStyle = INK; g.fillRect(x - 10, y + 6, 20, 34);
  g.font = 'italic 400 26px "IM Fell English"'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('le domaine', x, y + 64);
}

// ── un villageois de papier ; f = 1 de face, -1 de dos (il se retourne en pivotant sur sa tige)
function villager(x, y, s, col, f, label) {
  g.save(); g.translate(x, y); g.scale(s, s);
  g.fillStyle = 'rgba(43,34,25,.28)'; g.beginPath(); g.ellipse(6, 4, 36, 9, 0, 0, 7); g.fill();
  const back = f < 0;
  g.scale(Math.max(.08, Math.abs(f)) * (back ? -1 : 1), 1);
  g.lineWidth = 3; g.strokeStyle = INK;
  g.beginPath(); g.moveTo(-26, -70); g.lineTo(26, -70); g.lineTo(34, 0); g.lineTo(-34, 0); g.closePath();
  g.fillStyle = back ? '#6d6253' : col; g.fill(); g.stroke();
  g.beginPath(); g.arc(0, -96, 26, 0, 7); g.fillStyle = '#f0d6b8'; g.fill(); g.stroke();
  if (back) { g.fillStyle = '#4a3a2a'; g.beginPath(); g.arc(0, -100, 25, 0, 7); g.fill(); }
  else { g.fillStyle = INK; for (const ex of [-9, 9]) { g.beginPath(); g.arc(ex, -98, 4, 0, 7); g.fill(); } }
  g.restore();
  if (label) { g.font = 'italic 400 26px "IM Fell English"'; g.fillStyle = INK; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(label, x, y + 24); }
}
const VCOL = ['#c99a7e', '#d3b46c', '#9bb3c9', '#b9c4a0', '#c6a4b8', '#d9c79e'];
const VLAB = ['forgeron', '', 'facteur', '', 'blanchisseuse', '', 'ouvrier', '', 'commerçant', '', 'ouvrière', ''];
function ring(t) {
  const n = 12, grow = ub(t, 5, .1, .9, 'io'), R = 250 + 70 * grow;
  for (let k = 0; k < n; k++) {
    const a = -Math.PI / 2 + k / n * Math.PI * 2, x = RING.x + Math.cos(a) * R, y = RING.y + Math.sin(a) * R * .8;
    const u = ub(t, 5, .08 + k * .055, .15 + k * .055, 'io');
    villager(x, y, .8, VCOL[k % 6], Math.cos(u * Math.PI), VLAB[k]);
  }
}

// ── les onze fermes et leurs avis d'expulsion
function houses(t) {
  g.fillStyle = 'rgba(43,34,25,.28)'; g.fillRect(1602, 1192, 1100, 240);
  g.fillStyle = LAND[0]; g.fillRect(1590, 1180, 1100, 240); g.strokeStyle = INK; g.lineWidth = 3; g.strokeRect(1590, 1180, 1100, 240);
  g.font = 'italic 400 30px "IM Fell English"'; g.fillStyle = INK; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText('Les fermes du domaine', 1612, 1212);
  for (let k = 0; k < 11; k++) {
    const x = 1660 + k * 92, y = 1350;
    g.fillStyle = CREAM; g.fillRect(x - 32, y - 40, 64, 50); g.strokeStyle = INK; g.lineWidth = 2.5; g.strokeRect(x - 32, y - 40, 64, 50);
    g.fillStyle = '#8a5a3c'; g.beginPath(); g.moveTo(x - 40, y - 40); g.lineTo(x, y - 78); g.lineTo(x + 40, y - 40); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = INK; g.fillRect(x - 8, y - 14, 16, 24);
    const a = at(4, .12 + k * .065);
    if (t >= a) {
      const u = clamp((t - a) / .14), s = 1 + 1.2 * (1 - u);
      g.save(); g.translate(x + 6, y - 6); g.rotate((hash(k * 2.3) - .5) * .5); g.scale(s, s);
      g.fillStyle = '#fbf3df'; g.fillRect(-34, -16, 68, 32); g.strokeStyle = RED; g.lineWidth = 3; g.strokeRect(-34, -16, 68, 32);
      g.fillStyle = RED; g.font = '700 13px "Old Standard TT"'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('EXPULSION', 0, 1);
      g.restore();
      if (u >= 1) pin(x + 6, y - 22);
    }
  }
}

// ── le champ gardé : soldats (rouge) et policiers (vert sombre)
function guard(x, y, police) {
  g.fillStyle = 'rgba(43,34,25,.3)'; g.fillRect(x - 8, y - 3, 22, 7);
  g.fillStyle = police ? POLICE : '#C8463A'; g.fillRect(x - 10, y - 30, 20, 28); g.strokeStyle = INK; g.lineWidth = 2; g.strokeRect(x - 10, y - 30, 20, 28);
  g.fillStyle = '#f0d6b8'; g.beginPath(); g.arc(x, y - 38, 9, 0, 7); g.fill(); g.stroke();
  g.fillStyle = INK; g.fillRect(x - 9, y - 52, 18, 9);
  g.strokeStyle = '#5a4630'; g.lineWidth = 3; g.beginPath(); g.moveTo(x + 13, y - 4); g.lineTo(x + 17, y - 52); g.stroke();
}
function field(t) {
  const { x, y } = FIELD, s = src(6);
  if (s) patchAt(s, x, y, 440, 320, -.02);
  else {
    g.fillStyle = '#7d8a4e'; g.fillRect(x - 220, y - 160, 440, 320); g.strokeStyle = INK; g.lineWidth = 3; g.strokeRect(x - 220, y - 160, 440, 320);
    g.strokeStyle = '#4f5a2c'; for (let k = 1; k < 8; k++) { g.beginPath(); g.moveTo(x - 220, y - 160 + k * 40); g.lineTo(x + 220, y - 160 + k * 40); g.stroke(); }
  }
  if (t < at(6, 0)) return;
  const u = ub(t, 6, .05, .8, 'in'), tot = 108;
  let n = 0;
  for (const [r, m] of [[300, 30], [350, 36], [400, 42]]) for (let k = 0; k < m; k++) {
    if (n / tot > u) return;
    const a = k / m * Math.PI * 2 + r * .01;
    guard(x + Math.cos(a) * r, y + Math.sin(a) * r * .72, n % 3 === 0);
    n++;
  }
}

// ── le journal de fin 1880
function newspaper(t) {
  const { x, y, w, h } = NEWS;
  g.save(); g.translate(x, y); g.rotate(-.025);
  g.fillStyle = 'rgba(43,34,25,.3)'; g.fillRect(-w / 2 + 14, -h / 2 + 14, w, h);
  g.fillStyle = '#efe6cf'; g.fillRect(-w / 2, -h / 2, w, h); g.strokeStyle = INK; g.lineWidth = 3; g.strokeRect(-w / 2, -h / 2, w, h);
  g.fillStyle = INK; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.font = '400 66px "IM Fell English SC"'; g.fillText('JOURNAL', 0, -h / 2 + 60);
  g.font = 'italic 400 28px "IM Fell English"'; g.fillText('Londres, décembre 1880', 0, -h / 2 + 108);
  g.fillRect(-w / 2 + 30, -h / 2 + 130, w - 60, 3); g.fillRect(-w / 2 + 30, -h / 2 + 138, w - 60, 1.5);
  const head = 'TO BOYCOTT', nch = Math.floor(ub(t, 7, .1, .45) * head.length + 1e-6);
  if (nch > 0) { g.font = '700 92px "Old Standard TT"'; g.fillText(head.slice(0, nch), 0, -30); }
  g.fillStyle = 'rgba(43,34,25,.3)';
  for (let c = 0; c < 3; c++) for (let k = 0; k < 6; k++) g.fillRect(-w / 2 + 40 + c * 235, 50 + k * 26, 150 + hash(c * 7 + k) * 50, 11);
  if (t >= at(7, .55)) TXT.stamp('BOYCOTTER', 60, 110, t, at(7, .55), { font: '400 84px "Lilita One"', color: RED, rot: -.12 });
  if (t >= at(7, .75)) { g.globalAlpha = ub(t, 7, .75, .9); bulb(w / 2 - 50, -h / 2 + 58, .45, { ink: INK, fill: YELLOW }); g.globalAlpha = 1; }
  g.restore();
}

const cam = camera([
  [0, { x: 700, y: 560, z: 1.9, r: .06 }],
  [at(0, 1), { x: 430, y: 560, z: 1.7, r: .02, e: 'lin' }],
  [at(1, 0), { x: 1300, y: 420, z: 1.7, r: -.03, e: 'cut' }],
  [at(1, .85), { x: 1300, y: 740, z: 1.35, r: 0, e: 'io' }],
  [at(1, 1), { x: 1300, y: 750, z: 1.35, e: 'lin' }],
  [at(2, 0), { x: 2300, y: 620, z: 1.25, r: -.1, e: 'cut' }],
  [at(2, 1), { x: 2300, y: 600, z: 1.85, r: .07, e: 'lin' }],
  [at(3, 0), { x: 850, y: 1620, z: .72, r: 0, e: 'cut' }],
  [at(3, .35), { x: 900, y: 1450, z: 1.35, e: 'back' }],
  [at(3, 1), { x: 905, y: 1450, z: 1.4, e: 'lin' }],
  [at(4, 0), { x: 1720, y: 1310, z: 1.5, r: .02, e: 'cut' }],
  [at(4, 1), { x: 2520, y: 1310, z: 1.5, r: -.02, e: 'lin' }],
  [at(5, 0), { x: 760, y: 1660, z: 1.7, r: .4, e: 'cut' }],
  [at(5, .8), { x: 780, y: 1680, z: 1.05, r: 0, e: 'out' }],
  [at(5, 1), { x: 780, y: 1680, z: 1.04, e: 'lin' }],
  [at(6, 0), { x: 2250, y: 1790, z: 1.2, r: -.05, e: 'cut' }],
  [at(6, 1), { x: 2250, y: 1790, z: 1.34, r: .02, e: 'in' }],
  [at(7, 0), { x: 1500, y: 2450, z: 1.3, r: 0, e: 'cut' }],
  [at(7, 1), { x: 1500, y: 2448, z: 1.31, e: 'lin' }],
  [at(8, .05), { x: 1500, y: 2448, z: 1.31 }],
  [at(8, .6), { x: 450, y: 560, z: 1.7, r: .02, e: 'io' }],
  [at(8, 1) + 4, { x: 440, y: 560, z: 1.62, r: .02, e: 'lin' }],
]);

export function draw(t) {
  const T = tex();
  reset(); g.fillStyle = '#7B6A57'; g.fillRect(0, 0, W, H);
  const c = cam(t);
  let hx = 0, hy = 0;
  if (t >= at(6, 0) && t < at(7, 0)) [hx, hy] = shake(t, 10, 6, 3);
  else if (t < at(1, 0)) [hx, hy] = shake(t, 3, 2, 8);
  look({ ...c, x: c.x + hx / c.z, y: c.y + hy / c.z }, g, SX, SY);
  g.fillStyle = T.table; g.fillRect(-1500, -1500, 6000, 6000);
  g.fillStyle = 'rgba(30,20,10,.35)'; g.fillRect(-42, 198, 2960, 2570);
  g.fillStyle = PAPER; g.fillRect(-60, 180, 2960, 2570);

  office(t);
  nameCard(t);
  sign(t);
  irelandMap();
  manor();
  slapPatch(src(3), 1150, 1290, 360, 260, .04, t, at(3, .2));
  ring(t);
  slapPatch(src(5), MANOR.x, MANOR.y, 230, 170, -.05, t, at(5, .02));
  const p5 = t >= at(5, 0);
  puppet(ANG, 880, 1720, .3, t, { emo: p5 ? 'surpris' : 'fier', active: t >= at(4, 0) && t < at(5, 0), face: -1 });
  puppet(IRL, 1180, 2000, .5, t + .37, { emo: 'fier', active: p5 && t < at(6, 0), face: -1 });
  houses(t);
  field(t);
  newspaper(t);

  g.globalCompositeOperation = 'multiply'; g.fillStyle = T.paper; g.fillRect(-60, 180, 2960, 2570); g.globalCompositeOperation = 'source-over';

  // ── écran : le texte animé (une animation différente d'un plan à l'autre)
  reset();
  const F = (s, px, fam = 'Lilita One', wt = 400, max = 740) => { let f = `${wt} ${px}px "${fam}"`; g.font = f; while (g.measureText(s).width > max && px > 36) { px -= 4; f = `${wt} ${px}px "${fam}"`; g.font = f; } return f; };
  const box = { box: true, boxColor: YELLOW, color: INK, boxShadow: 'rgba(43,34,25,.35)' };
  if (t >= at(0, .15) && t < at(1, 0)) TXT.slam('« JE BOYCOTTE ! »', SX, 1185, t, at(0, .15), { ...box, font: F('« JE BOYCOTTE ! »', 104) });
  if (t >= at(1, .1) && t < at(2, 0)) TXT.type('un nom devenu verbe', SX, 1185, t, at(1, .1), { font: F('un nom devenu verbe', 80, 'Old Standard TT', 700), color: INK, cps: 30, box: true, boxColor: CREAM });
  if (t >= at(2, .1) && t < at(3, 0)) TXT.pop('QUI TU CITES VRAIMENT', SX, 1185, t, at(2, .1), { ...box, font: F('QUI TU CITES VRAIMENT', 92), rot: -.04 });
  if (t >= at(3, .3) && t < at(4, 0)) {
    TXT.highlight('Charles Boycott', SX, 520, t, at(3, .3), { font: F('Charles Boycott', 100, 'IM Fell English SC'), color: INK, mark: 'rgba(245,182,42,.9)' });
    g.globalAlpha = ub(t, 3, .55, .75); g.font = 'italic 400 54px "IM Fell English"'; g.fillStyle = INK; g.textAlign = 'center'; g.textBaseline = 'middle';
    const tw = g.measureText('ignoré par tout un village').width + 40; g.fillStyle = CREAM; g.fillRect(SX - tw / 2, 1150, tw, 72); g.fillStyle = INK; g.fillText('ignoré par tout un village', SX, 1188); g.globalAlpha = 1;
  }
  if (t >= at(4, .08) && t < at(5, 0)) TXT.count(0, 11, SX, 540, t, at(4, .12), at(4, .8) - at(4, .12), { ...box, font: F('11 familles menacées', 90), fmt: n => `${Math.round(n)} familles menacées` });
  if (t >= at(5, .25) && t < at(6, 0)) TXT.rise('plus personne ne le sert', SX, 520, t, at(5, .25), { font: F('plus personne ne le sert', 84, 'Lilita One'), color: CREAM, stroke: 10, strokeColor: INK, stagger: .12 });
  if (t >= at(6, .05) && t < at(7, 0)) TXT.count(0, 1000, SX, 540, t, at(6, .05), at(6, .8) - at(6, .05), { ...box, font: F('1 000 soldats et policiers', 86), fmt: n => `${Math.round(n).toLocaleString('fr-FR')} soldats et policiers` });
  if (t >= at(7, .05) && t < at(8, 0)) TXT.pop('fin 1880 : un verbe', SX, 1185, t, at(7, .05), { ...box, font: F('fin 1880 : un verbe', 88) });
  if (t >= at(8, .55)) TXT.focus('le premier boycotté', SX, 1185, t, at(8, .55), { ...box, font: F('le premier boycotté', 92), d: .45 });

  // ── transitions
  flash(t, at(1, 0), .12);
  if (t >= at(2, 0) && t < at(2, .14)) wipe(1 - ub(t, 2, 0, .14, 'out'), PAPER, -.25);
  flash(t, at(3, 0), .14);
  if (t >= at(4, .9) && t < at(5, 0)) iris(SX, SY, ub(t, 4, .9, 1, 'in'), INK);
  else if (t >= at(5, 0) && t < at(5, .15)) iris(SX, SY, 1 - ub(t, 5, 0, .15, 'out'), INK);
  if (t >= at(7, 0) && t < at(8, 0)) bars(ub(t, 7, 0, .2, 'out'), 150, INK);
  else if (t >= at(8, 0) && t < at(8, .25)) bars(1 - ub(t, 8, 0, .25, 'io'), 150, INK);
}

export function events(add) {
  add('slap', at(0, .15)); add('cut', at(1, 0)); add('cut', at(2, 0)); add('zoom', at(3, 0), { d: .4 }); add('slap', at(3, .2));
  for (let k = 0; k < 11; k += 2) add('slap', at(4, .12 + k * .065));
  add('slap', at(5, .02)); add('chime', at(5, .2)); add('zoom', at(6, 0), { d: .5 });
  add('chapter', at(7, 0)); add('slap', at(7, .55)); add('bulb', at(7, .75)); add('zoom', at(8, .1), { d: .6 });
}
