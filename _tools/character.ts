// Draws a whole character from the repo's parts, following the character rules: the container sets the anchors,
// scale and tile, the default face table picks the face, the mount draws its plant in front, and accessories hide
// below 96 px. Used by book.ts.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { parse } from 'yaml';
import { colors } from './schemas/colors.ts';
import { containers } from './schemas/containers.ts';
import { faces } from './schemas/faces.ts';

export const ROOT = new URL('../', import.meta.url).pathname;
export const read = (p: string) => readFileSync(join(ROOT, p), 'utf8');
// The inside of an SVG part, without its header, <svg> and <title>.
export const part = (p: string) => read(p).replace(/^[\s\S]*?<\/title>/, '').replace(/<\/svg>\s*$/, '');

export const P = colors.parse(parse(read('foundations/colors/colors.yml')));
export const C = containers.parse(parse(read('characters/containers/containers.yml')));
export const F = faces.parse(parse(read('characters/faces/faces.yml')));
export type Hue = keyof typeof P.hues;

export type Character = {
  plant: string;
  container?: string;
  potHue?: Hue;
  light?: 'fine' | 'low' | 'high';
  watering?: 'fine' | 'dry' | 'watered';
  accessory?: string;
  size?: number;
  // theme follows the page through CSS variables, light and dark are fixed, none draws no tile.
  tile?: 'theme' | 'light' | 'dark' | 'none';
  label?: string;
};

export function character({ plant, container = 'pot', potHue = 'coral', light = 'fine', watering = 'fine', accessory, size = 64, tile = 'theme', label }: Character) {
  const c = C[container];
  const row = F.default.find((r) => r.light === light && r.watering === watering)!;
  const [fx, fy] = c.face;
  const cheek = c.pot_color && potHue === 'pink' ? P.hues.pink.deep : P.hues.pink.rim;
  const face = `<ellipse cx="${fx - 7.4}" cy="${fy + 3}" rx="1.9" ry="1.1" fill="${cheek}" opacity=".5"/><ellipse cx="${fx + 7.4}" cy="${fy + 3}" rx="1.9" ry="1.1" fill="${cheek}" opacity=".5"/>`
    + `<g transform="translate(${fx} ${fy})">${part(`characters/faces/eyes/${row.eyes}.svg`)}${part(`characters/faces/mouths/${row.mouth}.svg`)}</g>`;
  const placed = `<g transform="translate(${c.soil.join(' ')}) scale(${c.plant_scale}) translate(-32 -44)">${part(`characters/plants/${plant}.svg`)}</g>`;
  let box = part(`characters/containers/${container}.svg`);
  if (c.pot_color) box = box.replace('#ff6b4a', P.hues[potHue].bright).replace('#e04f30', P.hues[potHue].rim);
  const roots = '<path fill="none" stroke="#1d2a22" stroke-width="3.6" stroke-linecap="round" d="M32 30V52"/><path fill="none" stroke="#16804b" stroke-width="2" stroke-linecap="round" d="M32 30V52"/>'
    + '<path fill="none" stroke="#d9b48c" stroke-width="1.4" stroke-linecap="round" d="M32 52c-2 3-4 5-7 6M32 52c1 3 3 5 6 6M32 52v6.5"/>';
  let art = container === 'mount' ? box + placed : container === 'jar' ? placed + roots + box : placed + box;
  art += face;
  if (accessory && size >= 96) art += `<g transform="translate(48 1)">${part(`characters/accessories/${accessory}.svg`)}</g>`;
  const hue = (c.tile === 'pot' ? potHue : c.tile) as Hue;
  const bg = tile === 'none' ? 'none' : tile === 'light' ? P.hues[hue].soft : tile === 'dark' ? P.hues[hue].dark.soft : `var(--${hue}-soft)`;
  const name = label ?? `${plant} in a ${container}`;
  return `<svg class="ch" width="${size}" height="${size}" viewBox="0 0 64 64" role="img" aria-label="${name}" style="background:${bg};border-radius:${Math.round(size * 0.18)}px">${art}</svg>`;
}
