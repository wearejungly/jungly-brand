// Builds the brand book, one HTML page, into _site/ from the repo's own data and parts: npm run book.
// The rules text here is a short summary; the READMEs next to each part stay the source of truth.
import { copyFileSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { parse } from 'yaml';
import { C, F, P, ROOT, character, read, type Character, type Hue } from './character.ts';
import { plants } from './schemas/plants.ts';
import { typeScale } from './schemas/type.ts';

const OUT = join(ROOT, '_site');
const T = typeScale.parse(parse(read('foundations/type/type.yml')));
const PL = plants.parse(parse(read('characters/plants/plants.yml')));
const L = P.neutral, D = P.neutral_dark, H = P.hues;
const hues = Object.keys(H) as Hue[];
const STEPS = ['soft', 'light', 'bright', 'rim', 'deep'] as const;
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const ld = (a: string, b: string) => `light-dark(${a},${b})`;

// Theme variables: neutrals, and each hue's soft and deep for chips and tiles.
const vars = [
  `--bg:${ld(L.paper, D.night)}`, `--surface:${ld(L.surface, D.surface)}`, `--band:${ld(L.sand, D.raised)}`,
  `--ink:${ld(L.ink, D.text)}`, `--muted:${ld(L.muted, D.muted)}`, `--edge:${ld(L.edge, D.edge)}`,
  ...hues.flatMap((h) => [`--${h}-soft:${ld(H[h].soft, H[h].dark.soft)}`, `--${h}-deep:${ld(H[h].deep, H[h].dark.deep)}`]),
].join(';');
const chip = (h: Hue, text: string, mode: 'theme' | 'light' | 'dark' = 'theme') => {
  const bg = mode === 'theme' ? `var(--${h}-soft)` : mode === 'light' ? H[h].soft : H[h].dark.soft;
  const fg = mode === 'theme' ? `var(--${h}-deep)` : mode === 'light' ? H[h].deep : H[h].dark.deep;
  return `<span class="chip" style="background:${bg};color:${fg}">${esc(text)}</span>`;
};
const tile = (svg: string, name: string, note = '') => `<figure class="t">${svg}<figcaption><b>${esc(name)}</b>${note ? `<span>${esc(note)}</span>` : ''}</figcaption></figure>`;

// Hero: a lineup across containers and faces.
const LINEUP: Character[] = [
  { plant: 'split', potHue: 'coral', watering: 'watered' },
  { plant: 'heart', container: 'jar' },
  { plant: 'prayer', potHue: 'lilac', watering: 'dry' },
  { plant: 'succulent', container: 'mount' },
  { plant: 'cactus', potHue: 'sky', light: 'high' },
  { plant: 'heart', container: 'aquarium' },
];
const hero = `<header class="hero"><div class="in"><h1>Jungly brand book</h1>
  <p>How Jungly looks: plant characters built from parts, a palette for light and dark, and Nunito. Every drawing and color on this page comes from the files in the repository.</p>
  <div class="lineup">${LINEUP.map((o) => character({ ...o, size: 150, tile: 'light' })).join('')}</div></div></header>`;

// Characters
const build = `<div class="build">
  ${tile(`<svg class="ch" width="120" height="120" viewBox="0 0 64 64" style="background:var(--band);border-radius:22px">${read('characters/plants/split.svg').replace(/^[\s\S]*?<\/title>/, '').replace(/<\/svg>\s*$/, '')}</svg>`, 'Plant shape', 'picked by species')}
  <span class="op">+</span>${tile(`<svg class="ch" width="120" height="120" viewBox="0 0 64 64" style="background:var(--band);border-radius:22px">${read('characters/containers/pot.svg').replace(/^[\s\S]*?<\/title>/, '').replace(/<\/svg>\s*$/, '')}</svg>`, 'Container', 'picked by medium')}
  <span class="op">+</span>${tile(`<svg class="ch" width="120" height="120" viewBox="0 0 64 64" style="background:var(--band);border-radius:22px"><g transform="translate(32 32) scale(2.2)">${read('characters/faces/eyes/dots.svg').replace(/^[\s\S]*?<\/title>/, '').replace(/<\/svg>\s*$/, '')}${read('characters/faces/mouths/open.svg').replace(/^[\s\S]*?<\/title>/, '').replace(/<\/svg>\s*$/, '')}</g></svg>`, 'Face', 'picked by light and watering')}
  <span class="op">=</span>${tile(character({ plant: 'split', potHue: 'coral', watering: 'watered', size: 120 }), 'Character', 'one part per slot')}</div>`;
const conts = Object.keys(C).map((k) => tile(character({ plant: k === 'mount' ? 'succulent' : k === 'terrarium' ? 'prayer' : 'heart', container: k, potHue: 'coral', size: 120 }),
  k[0].toUpperCase() + k.slice(1), `${C[k].media.slice(0, 3).join(', ')}${C[k].media.length > 3 ? ' and more' : ''}`)).join('');
const LIGHT = [['fine', 'Light fine'], ['low', 'Too little light'], ['high', 'Too much light']] as const;
const WATER = [['fine', 'Watering fine'], ['dry', 'Dry'], ['watered', 'Just watered']] as const;
const faceGrid = `<div class="fg"><span></span>${WATER.map(([, n]) => `<b class="ch-h">${n}</b>`).join('')}
  ${LIGHT.map(([l, ln]) => `<b class="rh">${ln}</b>${WATER.map(([w]) => {
    const r = F.default.find((x) => x.light === l && x.watering === w)!;
    return `<figure class="t">${character({ plant: 'leafy', potHue: 'coral', light: l, watering: w, size: 104 })}<figcaption><span>${r.eyes} + ${r.mouth}</span></figcaption></figure>`;
  }).join('')}`).join('')}</div>`;
const POTS: Hue[] = ['coral', 'sky', 'sun', 'lilac', 'pink', 'jungle'];
const library = Object.entries(PL).map(([name, v], i) => {
  const pot = POTS[i % POTS.length];
  const safe: Hue = name === 'coleus' && pot === 'pink' ? 'sky' : pot === 'jungle' ? 'sun' : pot;
  return `<figure class="t sm" title="${esc(v.look)}">${character({ plant: name, potHue: safe, size: 96 })}<figcaption><b>${esc(name)}</b></figcaption></figure>`;
}).join('');
const accFiles = readdirSync(join(ROOT, 'characters/accessories')).filter((f) => f.endsWith('.svg')).map((f) => f.slice(0, -4));
// Each example on a plant whose face fits the moment; any other accessory gets a plain one.
const accPlants: Record<string, Character> = { 'watering-can': { plant: 'prayer', potHue: 'lilac', watering: 'dry' }, question: { plant: 'leafy', potHue: 'sky' }, hearts: { plant: 'heart', potHue: 'pink', watering: 'watered' } };
const accessories = accFiles.map((a) => tile(character({ ...(accPlants[a] ?? { plant: 'leafy', potHue: 'sun' }), accessory: a, size: 140 }), a)).join('');
const canvas = read('characters/canvas/canvas.svg').replace(/^<!--[\s\S]*?-->\s*/, '').replace(/width="480" height="589"/, 'class="canvas"');

const characters = `<section class="band" id="characters"><div class="in">
  <h2>Characters</h2><p class="lede">A character is put together like a constructor: one part per slot, each part fitting every other. Plant data picks every part except the accessory, so a character always tells the truth about its plant.</p>
  ${build}
  <div class="two"><div><h3>Style</h3><ul>
    <li>Flat color with an ink outline, width 0.8 on the 64 grid.</li><li>Face lines are 1.6, twice the outline, so the face reads first.</li>
    <li>Only outer shapes get ink. Veins and highlights stay light lines.</li><li>Glass and water are the only see-through fills.</li>
    <li>No text in drawings, so they serve every language.</li><li>Characters keep their colors in both themes. Only the tile changes.</li></ul></div>
    <div><h3>Canvas</h3><p>Every character sits on one 64 × 64 grid. The container sets the soil point, where the plant attaches, and the face point. The accessory has its own box in the top right.</p>${canvas}</div></div>
  <h3>Containers</h3><p>The growing medium picks the container. The pot takes the plant's own pot color; the others have fixed tiles.</p><div class="row">${conts}</div>
  <h3>Faces</h3><p>Light picks the eyes, watering picks the mouth, and a dry plant also gets worried brows. Parts are named by their look, and this default table maps plant states to them.</p>${faceGrid}
  <h3>Plant shapes</h3><p>${Object.keys(PL).length} hand-drawn shapes. Each app maps its species to a shape, and new ones follow the draw-plant skill: few big pieces, the plant's character first, checked at list size.</p><div class="lib">${library}</div>
  <h3>Accessories</h3><p>The top-right box is free space for one prop or symbol that shows a moment, like a watering can in a reminder. It never repeats the care state, holds symbols but no letters, and hides below 96 px. These are examples, not a fixed set.</p><div class="row">${accessories}</div>
</div></section>`;

// Colors
const sw = (c: string, label: string) => `<div class="sw"><i style="background:${c}"></i><span>${label}</span></div>`;
const colorRows = hues.map((h) => `<div class="hue"><div class="hn"><b>${h}</b><span>${esc(H[h].means)}</span></div>
  <div class="sws">${STEPS.map((s) => sw(H[h][s], `${s} ${H[h][s]}`)).join('')}</div>
  <div class="sws dk">${sw(H[h].dark.soft, `dark soft ${H[h].dark.soft}`)}${sw(H[h].dark.deep, `dark deep ${H[h].dark.deep}`)}</div></div>`).join('');
const neutrals = `<div class="hue"><div class="hn"><b>neutral</b><span>Grounds, text and borders</span></div>
  <div class="sws">${Object.entries(L).map(([k, v]) => sw(v, `${k} ${v}`)).join('')}</div>
  <div class="sws dk">${Object.entries(D).map(([k, v]) => sw(v, `${k} ${v}`)).join('')}</div></div>`;
const colorsSec = `<section class="band alt" id="colors"><div class="in">
  <h2>Colors</h2><p class="lede">Warm paper, dark green ink, a deep jungle green for the brand, and bright hues that each mean one thing in chips, icons and buttons. Every text color passes WCAG AAA, and a check fails the build if one doesn't.</p>
  <div class="chips big">${chip('sky', 'Watered')}${chip('coral', 'Dry')}${chip('sun', 'Too bright')}${chip('lilac', 'Too dark')}${chip('jungle', 'Healthy')}${chip('red', 'Toxic to cats')}</div>
  <div class="hues">${colorRows}${neutrals}</div>
  <ul class="cols"><li>An action takes the color of what it does, so a watering button is sky.</li><li>Any hue except red and earth can be a pot. Pot colors carry no meaning.</li>
    <li>A pot's hue differs from the plant's main color.</li><li>In dark, chips and tiles use dark soft, and buttons fill with dark deep and use night for text.</li></ul>
</div></section>`;

// Type
const sample: Record<string, string> = { display: 'Монстера дома', title: 'How to water a monstera', heading: 'Как понять, что пора поливать', body: 'Water when the top 3 cm of soil is dry. In winter the plant drinks less, so check it every week or two.', label: 'Полито · Later', small: 'Source: RHS. Последняя проверка 2 декабря.' };
const typeSec = `<section class="band" id="type"><div class="in">
  <h2>Type</h2><p class="lede">Nunito sets everything, a rounded typeface that matches the characters and covers Latin and Cyrillic. Sizes are in rem, so text follows the reader's own text size.</p>
  <div class="scale">${T.scale.map((s) => `<div class="st"><div class="meta"><b>${s.name}</b><span>${s.px} px · ${s.weight} · line ${s.line}</span><span>${esc(s.use)}</span></div>
    <div style="font:${s.weight} ${s.rem}rem/${s.line} Nunito,${T.fallback.join(',')}${s.tracking ? `;letter-spacing:${s.tracking}em` : ''}">${esc(sample[s.name] ?? s.name)}</div></div>`).join('')}</div>
  <ul class="cols"><li>Nothing is smaller than small.</li><li>Lines of running text stay near 70 characters.</li><li>No text in all caps.</li><li>A number and its unit stay on one line.</li></ul>
</div></section>`;

// In use: fixed light or dark mockups, whatever the page theme.
const listRows: [Character, string, string, string][] = [
  [{ plant: 'split', potHue: 'coral' }, 'Monstera', 'Living room window', chip('jungle', 'All good', 'light')],
  [{ plant: 'prayer', potHue: 'lilac', watering: 'dry' }, 'Calathea', 'Bedroom shelf', chip('coral', 'Dry', 'light')],
  [{ plant: 'heart', container: 'jar', watering: 'watered' }, 'Pothos cutting', 'Kitchen', chip('sky', 'Watered', 'light')],
  [{ plant: 'succulent', container: 'mount', light: 'low' }, 'Air plant', 'Hallway', chip('lilac', 'Too dark', 'light')],
];
const phoneList = `<div class="phone" style="background:${L.paper};color:${L.ink}"><div class="m-display">My plants</div><div class="m-small" style="color:${L.muted};margin:2px 0 14px">4 plants, 1 needs water today</div>
  ${listRows.map(([o, n, s, c]) => `<div class="m-row" style="background:${L.surface}">${character({ ...o, size: 72, tile: 'light' })}<div><div class="m-heading">${n}</div><div class="m-small" style="color:${L.muted}">${s}</div><div class="chips">${c}</div></div></div>`).join('')}</div>`;
const phoneCard = `<div class="phone" style="background:${D.night};color:${D.text}"><div style="display:grid;place-items:center;margin:4px 0 14px">${character({ plant: 'split', potHue: 'coral', light: 'high', size: 200, tile: 'dark' })}</div>
  <div class="m-title">Monstera</div><div class="m-small" style="color:${D.muted};margin-bottom:10px">Living room window</div><div class="chips">${chip('sun', 'Too bright', 'dark')}${chip('sky', 'Watered 3 days ago', 'dark')}</div>
  <div class="m-sheet" style="background:${D.surface}"><div class="m-heading">Light</div><div class="m-body">Monstera likes bright light without direct sun. Move it a step back from the window.</div></div>
  <div class="m-btns"><span class="m-btn" style="background:${H.sun.dark.deep};color:${D.night}">Moved it</span><span class="m-btn" style="border:2px solid ${D.edge};color:${D.text}">Later</span></div></div>`;
const phoneNote = `<div class="phone" style="background:linear-gradient(${H.sky.soft},${H.jungle.soft});color:${L.ink}"><div style="font:800 64px/1 Nunito;text-align:center;margin:40px 0 4px">9:41</div><div class="m-small" style="text-align:center;margin-bottom:26px">Saturday, 5 December</div>
  <div class="m-note" style="background:${L.surface}">${character({ plant: 'prayer', potHue: 'lilac', watering: 'dry', accessory: 'watering-can', size: 112, tile: 'light' })}<div><div class="m-label" style="color:${L.muted}">Jungly · now</div><div class="m-heading">Time to water Calathea</div><div class="m-small">The top of the soil is dry.</div></div></div></div>`;
const sticker = `<div class="sq" style="background:#cfdcc8"><div class="m-bubble" style="color:${L.ink}">Watered them all!</div>${character({ plant: 'heart', potHue: 'pink', watering: 'watered', accessory: 'hearts', size: 200, tile: 'none' })}</div>`;
const post = `<div class="sq" style="background:${H.jungle.deep};color:${L.paper};align-items:flex-start;padding:30px"><div class="m-label" style="color:${H.jungle.light}">Care guide</div><div class="m-display" style="margin:6px 0 16px">How often to water a monstera</div><div style="align-self:flex-end">${character({ plant: 'split', potHue: 'sun', watering: 'watered', accessory: 'watering-can', size: 180, tile: 'light' })}</div></div>`;
const used = (m: string, n: string, note: string) => `<figure class="use">${m}<figcaption><b>${n}</b><span>${note}</span></figcaption></figure>`;
const inUse = `<section class="band alt" id="in-use"><div class="in">
  <h2>In use</h2><p class="lede">The parts together on screens, a sticker and a post. Each mockup keeps its own theme, whatever this page shows.</p>
  <div class="uses">${used(phoneList, 'Plant list, light', 'Each container brings its own tile. Chips take the color of their meaning. Secondary lines are muted.')}
  ${used(phoneCard, 'Plant card, dark', 'The character keeps its colors and only the tile turns dark. The button fills with dark deep.')}
  ${used(phoneNote, 'Reminder', 'The watering can marks a moment, not a care state. At 112 px the accessory shows.')}
  <div class="sqs">${used(sticker, 'Sticker', 'No tile, so the ink outline carries the character on any chat.')}${used(post, 'Social post', 'One display title and one character on the deep brand green.')}</div></div>
</div></section>`;

const CSS = `/* VOICE everyday, warm and plain
   IDEA the brand's own sticker sheet and app screens, laid out as a field guide
   PICTURE a lineup of live characters on the deep jungle band, then every part drawn from the repo
   COLOUR paper and night grounds, deep jungle for the brand band, hues only where they mean something
   TYPE Nunito 900 for titles, Nunito 600 for text
   LAYOUT bands that run full width, content up to 1240px, stacking below 600px */
@font-face{font-family:Nunito;font-weight:500 900;font-display:swap;src:url(fonts/nunito-cyrillic.woff2) format('woff2');unicode-range:U+0301,U+0400-045F,U+0490-0491,U+04B0-04B1,U+2116}
@font-face{font-family:Nunito;font-weight:500 900;font-display:swap;src:url(fonts/nunito-latin.woff2) format('woff2');unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD}
:root{color-scheme:light dark;${vars}}
:root[data-theme=light]{color-scheme:light}
:root[data-theme=dark]{color-scheme:dark}
*{box-sizing:border-box;min-width:0}
html{scroll-padding-top:72px}
body{margin:0;background:var(--bg);color:var(--ink);font:600 17px/1.5 Nunito,${T.fallback.join(',')};overflow-x:clip}
h1,h2,h3{font-weight:900;line-height:1.1;letter-spacing:-.01em;margin:0}
h2{font-size:clamp(30px,4vw,40px);margin-bottom:10px}
h3{font-size:24px;margin:44px 0 6px}
p{margin:0 0 14px;max-width:70ch}
ul{margin:0;padding-left:20px}
li{margin:4px 0}
a{color:inherit}
.in{max-width:1240px;margin:0 auto}
.band{padding:clamp(32px,5vw,72px) max(5vw,16px)}
.alt{background:var(--band)}
.lede{font-size:19px;color:var(--muted)}
nav{position:sticky;top:0;z-index:5;background:var(--bg);border-bottom:1px solid color-mix(in srgb,var(--edge) 40%,transparent)}
nav{padding:8px max(5vw,16px)}
nav .in{display:flex;gap:6px;overflow-x:auto}
nav a:first-child{margin-left:-14px}
nav a{flex:none;font-weight:800;text-decoration:none;padding:8px 14px;border-radius:99px;min-height:44px;display:flex;align-items:center}
nav a:hover,nav a:focus-visible{background:var(--jungle-soft);color:var(--jungle-deep)}
.hero{background:${H.jungle.deep};color:${L.paper};padding:clamp(36px,6vw,80px) max(5vw,16px)}
.hero h1{font-size:clamp(40px,6vw,60px);line-height:1.05;text-wrap:balance}
.hero p{font-size:19px;max-width:56ch;margin:14px 0 28px;color:${H.jungle.light}}
.lineup{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:14px}
.lineup .ch{width:100%;height:auto}
.ch{display:block;flex:none;max-width:100%;height:auto}
.t{margin:0;display:flex;flex-direction:column;gap:6px}
.t figcaption b{display:block;font-weight:900}
.t figcaption span{display:block;font-size:15px;color:var(--muted)}
.build{display:flex;flex-wrap:wrap;align-items:center;gap:14px;margin:24px 0 8px}
.op{font:900 34px/1 Nunito;color:var(--muted)}
.two{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:40px;align-items:start}
.canvas{width:100%;max-width:340px;height:auto;display:block}
.row{display:flex;flex-wrap:wrap;gap:18px}
.fg{display:grid;grid-template-columns:auto repeat(3,minmax(0,1fr));gap:12px 16px;align-items:center;max-width:560px}
.fg .ch-h{font-size:15px}
.fg .rh{font-size:15px;max-width:8em}
.fg .ch{width:100%;max-width:104px}
.lib{display:grid;grid-template-columns:repeat(auto-fill,minmax(110px,1fr));gap:14px}
.lib .ch{width:100%;max-width:110px}
.chips{display:flex;flex-wrap:wrap;gap:6px;margin-top:6px}
.chip{font:800 15px/1.3 Nunito;padding:4px 11px;border-radius:99px}
.big{margin:8px 0 22px}
.big .chip{font-size:16px;padding:6px 14px}
.hues{display:grid;gap:14px}
.hue{display:grid;grid-template-columns:150px minmax(0,1fr) auto;gap:16px;align-items:center;background:var(--surface);border-radius:20px;padding:14px}
.hn b{display:block;font-size:20px;font-weight:900}
.hn span{font-size:15px;color:var(--muted)}
.sws{display:grid;grid-template-columns:repeat(auto-fit,minmax(92px,1fr));gap:8px}
.dk{background:${D.night};color:${D.text};border-radius:14px;padding:8px;grid-template-columns:repeat(auto-fit,minmax(92px,1fr));min-width:220px}
.sw i{display:block;height:40px;border-radius:10px;box-shadow:inset 0 0 0 1px color-mix(in srgb,currentColor 14%,transparent)}
.sw span{display:block;font-size:13px;font-weight:700;margin-top:3px;font-variant-numeric:tabular-nums;overflow-wrap:anywhere}
.cols{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:4px 30px;margin-top:22px}
.scale{display:grid;gap:4px}
.st{display:grid;grid-template-columns:230px minmax(0,1fr);gap:20px;align-items:baseline;padding:14px 0;border-bottom:1px solid color-mix(in srgb,var(--edge) 35%,transparent)}
.meta b{display:block;font-weight:900}
.meta span{display:block;font-size:15px;color:var(--muted)}
.uses{display:flex;flex-wrap:wrap;gap:22px;align-items:flex-start}
.use{margin:0;display:flex;flex-direction:column;gap:8px;width:min(360px,100%)}
.use figcaption b{display:block;font-weight:900}
.use figcaption span{font-size:15px;color:var(--muted)}
.sqs{display:flex;flex-direction:column;gap:22px;width:min(360px,100%)}
.phone{width:100%;height:740px;border-radius:36px;padding:26px 20px;display:flex;flex-direction:column;overflow:hidden}
.sq{width:100%;aspect-ratio:1;border-radius:24px;display:flex;flex-direction:column;align-items:center;justify-content:center}
.m-display{font:900 34px/1.1 Nunito;letter-spacing:-.01em}
.m-title{font:900 24px/1.2 Nunito}
.m-heading{font:900 20px/1.25 Nunito}
.m-body{font:600 17px/1.5 Nunito}
.m-label{font:800 16px/1.3 Nunito}
.m-small{font:600 15px/1.45 Nunito}
.m-row{display:flex;gap:14px;align-items:center;border-radius:22px;padding:12px;margin-bottom:10px}
.m-sheet{border-radius:20px;padding:14px 16px;margin-top:14px}
.m-btns{display:flex;gap:10px;margin-top:14px}
.m-btn{font:800 16px/1.3 Nunito;padding:12px 22px;border-radius:99px}
.m-note{display:flex;gap:14px;align-items:center;border-radius:26px;padding:14px}
.m-bubble{align-self:flex-end;margin:0 26px 6px 0;background:#fff;font:600 17px/1.4 Nunito;padding:8px 14px;border-radius:18px 18px 4px 18px}
footer{background:${H.jungle.deep};color:${L.paper};padding:36px max(5vw,16px)}
footer p{color:${H.jungle.light}}
@media(max-width:900px){.two{grid-template-columns:minmax(0,1fr)}.hue{grid-template-columns:minmax(0,1fr)}.dk{min-width:0}}
@media(max-width:600px){.lineup{grid-template-columns:repeat(3,minmax(0,1fr))}.st{grid-template-columns:minmax(0,1fr);gap:4px}.op{font-size:24px}.build .ch{width:84px}.fg{gap:8px}}
@media(min-width:900px){nav{position:sticky}}`;

const html = `<!DOCTYPE html>
<!-- Jungly · Copyright (c) 2026 Zarema Khalilova. Use unchanged to refer to Jungly; all other rights reserved. See LICENSE. -->
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Jungly brand book</title>
<style>${CSS}</style></head><body>
${hero}
<nav aria-label="Sections"><div class="in"><a href="#characters">Characters</a><a href="#colors">Colors</a><a href="#type">Type</a><a href="#in-use">In use</a></div></nav>
<main>${characters}${colorsSec}${typeSec}${inUse}</main>
<footer><div class="in"><h3 style="margin-top:0">Using these files</h3><p>You may use them unchanged to refer to Jungly. Everything else needs permission. Nunito is under the SIL Open Font License.</p>
<p>Built from the repository <a href="https://github.com/wearejungly/jungly-brand">github.com/wearejungly/jungly-brand</a>.</p></div></footer>
</body></html>
`;

mkdirSync(join(OUT, 'fonts'), { recursive: true });
for (const f of ['nunito-latin.woff2', 'nunito-cyrillic.woff2', 'OFL.txt']) copyFileSync(join(ROOT, 'foundations/type/fonts', f), join(OUT, 'fonts', f));
writeFileSync(join(OUT, 'index.html'), html);
console.log(`wrote _site/index.html (${Math.round(html.length / 1024)} KB)`);
