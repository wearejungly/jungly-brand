/*! Jungly · Copyright (c) 2026 Zarema Khalilova. Use unchanged to refer to Jungly; all other rights reserved. See LICENSE. */
// Draws a plant character by the character rules in characters/: the container sets the anchors, scale and tile,
// the default face table picks the face, a pot takes its pot color, the mount draws its plant in front, the jar
// shows a stem and roots, and accessories hide below 96 px.
import { BRAND, type Accessory, type ContainerName, type Hue, type PlantShape } from './brand.ts';
import type { Light, Watering } from './types.ts';

export type CharacterProps = {
  plant: PlantShape;
  container?: ContainerName;
  /** The pot's color. Only a pot takes one. */
  potHue?: Hue;
  light?: Light;
  watering?: Watering;
  accessory?: Accessory;
  /** Width and height in px. Accessories show from 96 px. */
  size?: number;
  /** theme: follows the page's light or dark theme through tokens.css. light, dark: fixed. none: no tile. */
  tile?: 'theme' | 'light' | 'dark' | 'none';
  /** The accessible name. */
  label?: string;
  className?: string;
};

const INK = BRAND.colors.neutral.ink;
const fail = (what: string, value: unknown): never => {
  throw new Error(`character: unknown ${what} "${String(value)}"`);
};
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');

/** The character's drawing on the 64 × 64 canvas, without the <svg> element or the tile. */
export function characterLayers({
  plant,
  container = 'pot',
  potHue = 'coral',
  light = 'fine',
  watering = 'fine',
  accessory,
  size = 64,
}: CharacterProps): string {
  const p = BRAND.plants[plant] ?? fail('plant', plant);
  const c = BRAND.containers[container] ?? fail('container', container);
  const pot = BRAND.colors.hues[potHue] ?? fail('pot hue', potHue);
  const row =
    BRAND.faces.default.find((r) => r.light === light && r.watering === watering) ??
    fail('light and watering', `${light}/${watering}`);
  const acc = accessory ? (BRAND.accessories[accessory] ?? fail('accessory', accessory)) : '';

  // A pot's body is its path and its rim its rect; both take the pot color.
  const box = c.pot_color
    ? c.svg
        .replace(/(<path[^>]*?fill=")#[0-9a-f]{6}/, `$1${pot.bright}`)
        .replace(/(<rect[^>]*?fill=")#[0-9a-f]{6}/, `$1${pot.rim}`)
    : c.svg;
  // The pot's rim hides the plant's base, so there every plant stays where it is drawn.
  const [bx, by] = container === 'pot' ? c.soil : p.base;
  const plantLayer = `<g transform="translate(${c.soil.join(' ')}) scale(${c.plant_scale}) translate(${-bx} ${-by})">${p.svg}</g>`;
  const roots =
    container === 'jar'
      ? `<path fill="none" stroke="${INK}" stroke-width="3.6" stroke-linecap="round" d="M32 30V52"/>` +
        `<path fill="none" stroke="${BRAND.colors.hues.jungle.rim}" stroke-width="2" stroke-linecap="round" d="M32 30V52"/>` +
        `<path fill="none" stroke="#d9b48c" stroke-width="1.4" stroke-linecap="round" d="M32 52c-2 3-4 5-7 6M32 52c1 3 3 5 6 6M32 52v6.5"/>`
      : '';
  const [fx, fy] = c.face;
  const hues = BRAND.colors.hues;
  const cheekColor = c.pot_color && potHue === 'pink' ? hues.pink.deep : hues.pink.rim;
  const cheek = (x: number) =>
    `<ellipse cx="${+x.toFixed(2)}" cy="${fy + 3}" rx="1.9" ry="1.1" fill="${cheekColor}" opacity=".5"/>`;

  // Layers from back to front: plant, container, face, accessory. The mount's plant stands in front of it.
  return [
    container === 'mount' ? box + plantLayer : plantLayer + roots + box,
    cheek(fx - 7.4) + cheek(fx + 7.4),
    `<g transform="translate(${fx} ${fy})">${BRAND.faces.eyes[row.eyes]}${BRAND.faces.mouths[row.mouth]}</g>`,
    acc && size >= 96 ? `<g transform="translate(48 1)">${acc}</g>` : '',
  ]
    .filter(Boolean)
    .join('\n');
}

/** The hue of a character's tile: the pot color for a pot, the container's own tile hue otherwise. */
export function tileHue({ container = 'pot', potHue = 'coral' }: CharacterProps): Hue {
  const c = BRAND.containers[container] ?? fail('container', container);
  const hue = (c.tile === 'pot' ? potHue : c.tile) as Hue;
  if (!BRAND.colors.hues[hue]) fail('pot hue', hue);
  return hue;
}

/** The tile color as a CSS value, or none. theme gives the tokens.css variable with the light color as fallback. */
export function tileColor(props: CharacterProps): string {
  const { tile = 'theme' } = props;
  if (tile === 'none') return 'none';
  const hue = tileHue(props),
    h = BRAND.colors.hues[hue];
  return tile === 'light' ? h.soft : tile === 'dark' ? h.dark.soft : `var(--${hue}-soft, ${h.soft})`;
}

/** A whole character as an <svg> string, on its tile. */
export function character(props: CharacterProps): string {
  const { plant, container = 'pot', size = 64, label, className, tile = 'theme' } = props;
  // The tile's color is an attribute, so it shows under a strict Content-Security-Policy and outside a page. A theme
  // tile starts light, and tokens.css switches it with the theme through data-tile.
  let rect = '';
  if (tile !== 'none') {
    const hue = tileHue(props),
      h = BRAND.colors.hues[hue];
    const theme = tile === 'theme' ? ` data-tile="${hue}"` : '';
    rect = `<rect width="64" height="64" rx="11.5" fill="${tile === 'dark' ? h.dark.soft : h.soft}"${theme}/>\n`;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 64 64" role="img" aria-label="${esc(label ?? `${plant} in a ${container}`)}"${className ? ` class="${esc(className)}"` : ''}>
${rect}${characterLayers(props)}
</svg>`;
}
