// Data and logic for the brand book. No markup here: index.astro and Character.astro render it.
// Brand data and characters come from lib/, the same code the @wearejungly/brand package ships, so the book shows
// exactly what apps get. Rule text comes from the READMEs.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { BRAND, type CharacterProps, type Hue } from '../../lib/index.ts';

export { character, type CharacterProps, type Hue } from '../../lib/index.ts';

// The repo root, set by astro.config.mjs.
declare const __REPO__: string;
const ROOT = __REPO__;
export const read = (p: string) => readFileSync(join(ROOT, p), 'utf8');
// The inside of an SVG part, without its header, <svg> and <title>.
export const part = (p: string) =>
  read(p)
    .replace(/^[\s\S]*?<\/title>/, '')
    .replace(/<\/svg>\s*$/, '');

export const P = BRAND.colors;
export const C = BRAND.containers;
export const F = BRAND.faces;
export const T = BRAND.type;
export const PL = BRAND.plants;
export const ACCESSORIES = Object.keys(BRAND.accessories) as NonNullable<CharacterProps['accessory']>[];
export const CANVAS = read('characters/canvas/canvas.svg')
  .replace(/^<!--[\s\S]*?-->\s*/, '')
  .replace(/width="\d+" height="\d+"/, 'class="canvas"');

export const HUES = Object.keys(P.hues) as Hue[];
export const STEPS = ['soft', 'light', 'bright', 'rim', 'edge', 'deep'] as const;
// Content for the sections.
export const LINEUP: CharacterProps[] = [
  { plant: 'split', potHue: 'coral', watering: 'watered' },
  { plant: 'heart', container: 'jar' },
  { plant: 'prayer', potHue: 'lilac', watering: 'dry' },
  { plant: 'succulent', container: 'mount' },
  { plant: 'cactus', potHue: 'sky', light: 'high' },
  { plant: 'heart', container: 'aquarium' },
];
export const CONTAINER_PLANT: Record<string, string> = { mount: 'succulent', terrarium: 'prayer' };
export const LIGHTS = [
  ['fine', 'Light fine'],
  ['low', 'Too little light'],
  ['high', 'Too much light'],
] as const;
export const WATERINGS = [
  ['fine', 'Watering fine'],
  ['dry', 'Dry'],
  ['watered', 'Just watered'],
] as const;
export const faceFor = (light: string, watering: string) =>
  F.default.find((r) => r.light === light && r.watering === watering)!;

// The plant library on varied pots, never a pot hue that matches the plant's main color.
const POTS: Hue[] = ['coral', 'sky', 'sun', 'lilac', 'pink'];
export const LIBRARY = Object.entries(PL).map(([name, v], i) => {
  const pot = POTS[i % POTS.length];
  return {
    name: name as CharacterProps['plant'],
    look: v.look,
    potHue: name === 'coleus' && pot === 'pink' ? ('sky' as Hue) : pot,
  };
});

// Each accessory example on a plant whose face fits the moment.
const ACCESSORY_PLANT: Record<string, CharacterProps> = {
  'watering-can': { plant: 'prayer', potHue: 'lilac', watering: 'dry' },
  question: { plant: 'leafy', potHue: 'sky' },
  hearts: { plant: 'heart', potHue: 'pink', watering: 'watered' },
  bottle: { plant: 'flowering', potHue: 'sky' },
  scissors: { plant: 'herbs', potHue: 'lilac' },
  magnifier: { plant: 'split', potHue: 'sun' },
  spot: { plant: 'cactus', potHue: 'coral' },
  idea: { plant: 'sprout', potHue: 'sky' },
};
export const accessoryExample = (a: NonNullable<CharacterProps['accessory']>): CharacterProps => ({
  ...(ACCESSORY_PLANT[a] ?? { plant: 'leafy', potHue: 'sun' }),
  accessory: a,
  size: 140,
});

export const TYPE_SAMPLE: Record<string, string> = {
  display: 'Монстера дома',
  title: 'How to water a monstera',
  heading: 'Как понять, что пора поливать',
  body: 'Water when the top 3 cm of soil is dry. In winter the plant drinks less, so check it every week or two.',
  label: 'Полито · Later',
  small: 'Source: RHS. Последняя проверка 2 декабря.',
};
export const typeStyle = (s: (typeof T.scale)[number]) =>
  `font:${s.weight} ${s.rem}rem/${s.line} Nunito,${T.fallback.join(',')}${s.tracking ? `;letter-spacing:${s.tracking}em` : ''}`;

export const PLANT_LIST: [CharacterProps, string, string, Hue, string][] = [
  [{ plant: 'split', potHue: 'coral' }, 'Monstera', 'Living room window', 'jungle', 'All good'],
  [{ plant: 'prayer', potHue: 'lilac', watering: 'dry' }, 'Calathea', 'Bedroom shelf', 'coral', 'Dry'],
  [{ plant: 'heart', container: 'jar', watering: 'watered' }, 'Pothos cutting', 'Kitchen', 'sky', 'Watered'],
  [{ plant: 'succulent', container: 'mount', light: 'low' }, 'Air plant', 'Hallway', 'lilac', 'Too dark'],
];

// Line icons for the UI examples, drawn in the text color.
const ICONS = {
  drop: '<path d="M12 3c3.5 4.2 6 7.6 6 11a6 6 0 0 1-12 0c0-3.4 2.5-6.8 6-11z"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  paw: '<circle cx="6.5" cy="10" r="1.8"/><circle cx="10" cy="5.5" r="1.8"/><circle cx="15" cy="5.5" r="1.8"/><circle cx="18.5" cy="10" r="1.8"/><path d="M8 18c0-3.5 2-6 4.5-6S17 14.5 17 18c0 2-2 2.5-4.5 2S8 20 8 18z"/>',
  leaf: '<path d="M5 19C5 11 10 5 19 5c0 9-6 14-14 14z"/><path d="M5 19l8-8"/>',
  close: '<path d="M6 6l12 12M18 6L6 18"/>',
  help: '<circle cx="12" cy="12" r="10"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3M12 17h.01"/>',
  skip: '<path d="M5 4l10 8-10 8V4zM19 5v14"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  back: '<path d="M15 18l-6-6 6-6"/>',
};
export const icon = (name: keyof typeof ICONS) =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name]}</svg>`;
export const UI_TAGS: [Hue, keyof typeof ICONS, string][] = [
  ['coral', 'drop', 'Dry'],
  ['sun', 'sun', 'Too bright'],
  ['red', 'paw', 'Toxic to cats'],
];
// A button's hue, or none for a common action.
export const UI_BUTTONS: [Hue | undefined, string][] = [
  ['sky', 'Watered'],
  ['jungle', 'Done'],
  [undefined, 'Change card'],
  ['red', 'Remove'],
];
export const UI_CHIPS = ['Window', 'Shelf', 'Floor'];

// Rule text comes straight from the READMEs, so the book never restates a rule in its own words.
// A piece of text, bold or not. Links keep their words, code keeps its text.
export type Piece = { bold: boolean; text: string };
const pieces = (md: string): Piece[] =>
  md
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .split('**')
    .map((text, i) => ({ bold: i % 2 === 1, text }))
    .filter((p) => p.text);
const sectionOf = (file: string, heading: string) => {
  const md = read(file),
    at = md.indexOf(`\n## ${heading}\n`);
  if (at < 0) throw new Error(`${file} has no "## ${heading}" section`);
  const rest = md.slice(at + heading.length + 5);
  return rest.slice(0, rest.search(/\n## |$/));
};
// The bullets under one or more "## heading" sections of a README.
export const bullets = (file: string, ...headings: string[]) =>
  headings.flatMap((h) =>
    sectionOf(file, h)
      .split('\n')
      .filter((l) => l.startsWith('- '))
      .map((l) => pieces(l.slice(2))),
  );
// The first paragraph after a README's title.
export const intro = (file: string) => pieces(read(file).split('\n\n')[1].trim());
export const source = (file: string) => `https://github.com/wearejungly/jungly-brand/blob/main/${file}`;

// A logo file from foundations/logo/, inline, without its comments and fixed size.
export const logo = (file: string) =>
  read(`foundations/logo/${file}.svg`)
    .replace(/<!--[\s\S]*?-->\s*/g, '')
    .replace(/ width="[\d.]+" height="[\d.]+"/, '');
