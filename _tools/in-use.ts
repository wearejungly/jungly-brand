// Draws the examples in in-use/ from the repo's own parts and renders them to PNG with Chrome. Run it with
// npm run in-use after changing colors, type or character parts. Set CHROME to the Chrome binary if it isn't the
// macOS default.
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { parse } from 'yaml';
import { colors } from './schemas/colors.ts';
import { containers } from './schemas/containers.ts';
import { faces } from './schemas/faces.ts';

const ROOT = new URL('../', import.meta.url).pathname;
const read = (p: string) => readFileSync(join(ROOT, p), 'utf8');
// The inside of an SVG part, without its header, <svg> and <title>.
const part = (p: string) => read(p).replace(/^[\s\S]*?<\/title>/, '').replace(/<\/svg>\s*$/, '');
const P = colors.parse(parse(read('foundations/colors/colors.yml')));
const C = containers.parse(parse(read('characters/containers/containers.yml')));
const F = faces.parse(parse(read('characters/faces/faces.yml')));
const L = P.neutral, D = P.neutral_dark, H = P.hues;
type Hue = keyof typeof H;

type Character = {
  plant: string; container?: string; potHue?: Hue; light?: 'fine' | 'low' | 'high'; watering?: 'fine' | 'dry' | 'watered';
  accessory?: string; size?: number; tile?: boolean; dark?: boolean;
};

// One character, following the rules: the container sets the anchors, scale and tile, the default face table picks
// the face, the mount draws its plant in front, and accessories hide below 96 px.
function character({ plant, container = 'pot', potHue = 'coral', light = 'fine', watering = 'fine', accessory, size = 64, tile = true, dark = false }: Character) {
  const c = C[container];
  const row = F.default.find((r) => r.light === light && r.watering === watering)!;
  const [fx, fy] = c.face;
  const cheek = container === 'pot' && potHue === 'pink' ? H.pink.deep : H.pink.rim;
  const face = `<ellipse cx="${fx - 7.4}" cy="${fy + 3}" rx="1.9" ry="1.1" fill="${cheek}" opacity=".5"/><ellipse cx="${fx + 7.4}" cy="${fy + 3}" rx="1.9" ry="1.1" fill="${cheek}" opacity=".5"/>`
    + `<g transform="translate(${fx} ${fy})">${part(`characters/faces/eyes/${row.eyes}.svg`)}${part(`characters/faces/mouths/${row.mouth}.svg`)}</g>`;
  const placed = `<g transform="translate(${c.soil.join(' ')}) scale(${c.plant_scale}) translate(-32 -44)">${part(`characters/plants/${plant}.svg`)}</g>`;
  let box = part(`characters/containers/${container}.svg`);
  if (c.pot_color) box = box.replace('#ff6b4a', H[potHue].bright).replace('#e04f30', H[potHue].rim);
  const roots = '<path fill="none" stroke="#1d2a22" stroke-width="3.6" stroke-linecap="round" d="M32 30V52"/><path fill="none" stroke="#16804b" stroke-width="2" stroke-linecap="round" d="M32 30V52"/>'
    + '<path fill="none" stroke="#d9b48c" stroke-width="1.4" stroke-linecap="round" d="M32 52c-2 3-4 5-7 6M32 52c1 3 3 5 6 6M32 52v6.5"/>';
  let art = container === 'mount' ? box + placed : container === 'jar' ? placed + roots + box : placed + box;
  art += face;
  if (accessory && size >= 96) art += `<g transform="translate(48 1)">${part(`characters/accessories/${accessory}.svg`)}</g>`;
  const hue = (c.tile === 'pot' ? potHue : c.tile) as Hue;
  const bg = tile ? (dark ? H[hue].dark.soft : H[hue].soft) : 'none';
  return `<svg width="${size}" height="${size}" viewBox="0 0 64 64" style="background:${bg};border-radius:${size * 0.18}px;flex:none">${art}</svg>`;
}

const chip = (h: Hue, text: string, dark = false) =>
  `<span class="chip" style="background:${dark ? H[h].dark.soft : H[h].soft};color:${dark ? H[h].dark.deep : H[h].deep}">${text}</span>`;

const EXAMPLES: { file: string; w: number; h: number; html: string }[] = [
  {
    file: 'plant-list', w: 360, h: 740,
    html: `<div class="phone" style="background:${L.paper};color:${L.ink}">
      <div class="display">My plants</div><div class="small" style="color:${L.muted};margin:2px 0 14px">4 plants, 1 needs water today</div>
      ${([
        [{ plant: 'split', potHue: 'coral' }, 'Monstera', 'Living room window', chip('jungle', 'All good')],
        [{ plant: 'prayer', potHue: 'lilac', watering: 'dry' }, 'Calathea', 'Bedroom shelf', chip('coral', 'Dry')],
        [{ plant: 'heart', container: 'jar', watering: 'watered' }, 'Pothos cutting', 'Kitchen', chip('sky', 'Watered')],
        [{ plant: 'succulent', container: 'mount', light: 'low' }, 'Air plant', 'Hallway', chip('lilac', 'Too dark')],
      ] as [Character, string, string, string][]).map(([o, name, spot, chips]) =>
        `<div class="row" style="background:${L.surface}">${character({ ...o, size: 72 })}<div><div class="heading">${name}</div><div class="small" style="color:${L.muted}">${spot}</div><div class="chips">${chips}</div></div></div>`).join('')}
    </div>`,
  },
  {
    file: 'plant-card-dark', w: 360, h: 740,
    html: `<div class="phone" style="background:${D.night};color:${D.text}">
      <div style="display:grid;place-items:center;margin:4px 0 14px">${character({ plant: 'split', potHue: 'coral', light: 'high', size: 200, dark: true })}</div>
      <div class="title">Monstera</div><div class="small" style="color:${D.muted};margin-bottom:10px">Living room window</div>
      <div class="chips">${chip('sun', 'Too bright', true)}${chip('sky', 'Watered 3 days ago', true)}</div>
      <div class="sheet" style="background:${D.surface}"><div class="heading">Light</div><div class="body">Monstera likes bright light without direct sun. Move it a step back from the window.</div></div>
      <div style="display:flex;gap:10px;margin-top:14px"><span class="btn label" style="background:${H.sun.dark.deep};color:${D.night}">Moved it</span><span class="btn label ghost" style="border-color:${D.edge};color:${D.text}">Later</span></div>
    </div>`,
  },
  {
    file: 'reminder', w: 360, h: 740,
    html: `<div class="phone" style="background:linear-gradient(${H.sky.soft},${H.jungle.soft});color:${L.ink}">
      <div style="font:800 64px/1 Nunito;text-align:center;margin:40px 0 4px">9:41</div><div class="small" style="text-align:center;margin-bottom:26px">Saturday, 5 December</div>
      <div class="note" style="background:${L.surface}">${character({ plant: 'prayer', potHue: 'lilac', watering: 'dry', accessory: 'watering-can', size: 112 })}
      <div><div class="label" style="color:${L.muted}">Jungly · now</div><div class="heading" style="margin:2px 0">Time to water Calathea</div><div class="small">The top of the soil is dry.</div></div></div>
    </div>`,
  },
  {
    file: 'sticker', w: 360, h: 360,
    html: `<div class="square" style="background:#cfdcc8"><div class="bubble">Watered them all!</div>${character({ plant: 'heart', potHue: 'pink', watering: 'watered', accessory: 'hearts', size: 200, tile: false })}</div>`,
  },
  {
    file: 'social-post', w: 360, h: 360,
    html: `<div class="square" style="background:${H.jungle.deep};color:${L.paper};align-items:flex-start;padding:30px">
      <div class="label" style="color:${H.jungle.light}">Care guide</div><div class="display" style="margin:6px 0 16px">How often to water a monstera</div>
      <div style="align-self:flex-end">${character({ plant: 'split', potHue: 'sun', watering: 'watered', accessory: 'watering-can', size: 180 })}</div>
    </div>`,
  },
];

const font = (file: string, range: string) =>
  `@font-face { font-family: Nunito; font-weight: 500 900; src: url("file://${join(ROOT, 'foundations/type/fonts', file)}"); unicode-range: ${range}; }`;
const CSS = font('nunito-cyrillic.woff2', 'U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116')
  + font('nunito-latin.woff2', 'U+0000-00FF, U+2000-206F') + `
body { margin: 0; background: transparent; font-family: Nunito; }
.phone { width: 360px; height: 740px; border-radius: 36px; padding: 26px 20px; box-sizing: border-box; display: flex; flex-direction: column; overflow: hidden; }
.square { width: 360px; height: 360px; border-radius: 24px; display: flex; flex-direction: column; align-items: center; justify-content: center; box-sizing: border-box; }
.display { font: 900 34px/1.1 Nunito; letter-spacing: -.01em; } .title { font: 900 24px/1.2 Nunito; } .heading { font: 900 20px/1.25 Nunito; }
.body { font: 600 17px/1.5 Nunito; } .label { font: 800 16px/1.3 Nunito; } .small { font: 600 15px/1.45 Nunito; }
.row { display: flex; gap: 14px; align-items: center; border-radius: 22px; padding: 12px; margin-bottom: 10px; }
.chips { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 6px; } .chip { font: 800 15px/1.3 Nunito; padding: 4px 11px; border-radius: 99px; }
.sheet { border-radius: 20px; padding: 14px 16px; margin-top: 14px; } .btn { padding: 12px 22px; border-radius: 99px; } .ghost { border: 2px solid; }
.note { display: flex; gap: 14px; align-items: center; border-radius: 26px; padding: 14px; }
.bubble { align-self: flex-end; margin: 0 26px 6px 0; background: #fff; color: ${L.ink}; font: 600 17px/1.4 Nunito; padding: 8px 14px; border-radius: 18px 18px 4px 18px; }`;

const CHROME = process.env.CHROME ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const tmp = mkdtempSync(join(tmpdir(), 'jungly-in-use-'));
for (const { file, w, h, html } of EXAMPLES) {
  const page = join(tmp, `${file}.html`);
  writeFileSync(page, `<!doctype html><html><head><meta charset="utf-8"><style>${CSS}</style></head><body>${html}</body></html>`);
  execFileSync(CHROME, ['--headless=new', '--allow-file-access-from-files', '--hide-scrollbars', '--force-device-scale-factor=2',
    '--default-background-color=00000000', '--virtual-time-budget=3000', `--window-size=${w},${h}`,
    `--screenshot=${join(ROOT, 'in-use', `${file}.png`)}`, `file://${page}`], { stdio: 'ignore' });
  console.log(`wrote in-use/${file}.png`);
}
