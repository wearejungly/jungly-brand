// Data and logic for the brand book. No markup here: index.astro and Character.astro render it.
// Everything is read from the repo's own files, so the book can't drift from them.
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { parse } from 'yaml';
import type { z } from 'zod';
// Types only: npm run book runs the data check before building, so the schemas don't run here.
import type { colors } from '../../_tools/schemas/colors.ts';
import type { containers } from '../../_tools/schemas/containers.ts';
import type { faces } from '../../_tools/schemas/faces.ts';
import type { plants } from '../../_tools/schemas/plants.ts';
import type { typeScale } from '../../_tools/schemas/type.ts';

// The repo root, set by astro.config.mjs.
declare const __REPO__: string;
const ROOT = __REPO__;
export const read = (p: string) => readFileSync(join(ROOT, p), 'utf8');
// The inside of an SVG part, without its header, <svg> and <title>.
export const part = (p: string) => read(p).replace(/^[\s\S]*?<\/title>/, '').replace(/<\/svg>\s*$/, '');

export const P = parse(read('foundations/colors/colors.yml')) as z.infer<typeof colors>;
export const C = parse(read('characters/containers/containers.yml')) as z.infer<typeof containers>;
export const F = parse(read('characters/faces/faces.yml')) as z.infer<typeof faces>;
export const T = parse(read('foundations/type/type.yml')) as z.infer<typeof typeScale>;
export const PL = parse(read('characters/plants/plants.yml')) as z.infer<typeof plants>;
export const ACCESSORIES = readdirSync(join(ROOT, 'characters/accessories')).filter((f) => f.endsWith('.svg')).map((f) => f.slice(0, -4));
export const CANVAS = read('characters/canvas/canvas.svg').replace(/^<!--[\s\S]*?-->\s*/, '').replace(/width="\d+" height="\d+"/, 'class="canvas"');

export type Hue = keyof typeof P.hues;
export const HUES = Object.keys(P.hues) as Hue[];
export const STEPS = ['soft', 'light', 'bright', 'rim', 'deep'] as const;
export type Theme = 'theme' | 'light' | 'dark';

// Theme variables: neutrals, and each hue's soft and deep for chips and tiles.
const ld = (a: string, b: string) => `light-dark(${a},${b})`;
const L = P.neutral, D = P.neutral_dark;
export const THEME_VARS = `:root{${[
  `--bg:${ld(L.paper, D.night)}`, `--surface:${ld(L.surface, D.surface)}`, `--band:${ld(L.sand, D.raised)}`,
  `--ink:${ld(L.ink, D.text)}`, `--muted:${ld(L.muted, D.muted)}`, `--edge:${ld(L.edge, D.edge)}`,
  ...HUES.flatMap((h) => [`--${h}-soft:${ld(P.hues[h].soft, P.hues[h].dark.soft)}`, `--${h}-deep:${ld(P.hues[h].deep, P.hues[h].dark.deep)}`]),
].join(';')}}`;

// A chip's colors: follow the page theme, or stay fixed inside a light or dark mockup.
export function chipStyle(h: Hue, mode: Theme = 'theme') {
  const x = P.hues[h];
  const [bg, fg] = mode === 'theme' ? [`var(--${h}-soft)`, `var(--${h}-deep)`] : mode === 'light' ? [x.soft, x.deep] : [x.dark.soft, x.dark.deep];
  return `background:${bg};color:${fg}`;
}

export type CharacterProps = {
  plant: string;
  container?: string;
  potHue?: Hue;
  light?: 'fine' | 'low' | 'high';
  watering?: 'fine' | 'dry' | 'watered';
  accessory?: string;
  size?: number;
  tile?: Theme | 'none';
  label?: string;
};

// What a character is made of, by the character rules: the container sets the anchors, scale and tile, the default
// face table picks the face, a pot takes its pot color, the mount draws its plant in front, the jar shows a stem and
// roots, and accessories hide below 96 px.
export function characterParts({ plant, container = 'pot', potHue = 'coral', light = 'fine', watering = 'fine', accessory, size = 64, tile = 'theme', label }: CharacterProps) {
  // The .astro templates aren't type-checked, so a wrong prop fails here with its name.
  const fail = (what: string, value: unknown) => { throw new Error(`Character: unknown ${what} "${value}"`); };
  if (!(plant in PL)) fail('plant', plant);
  if (!(container in C)) fail('container', container);
  if (!(potHue in P.hues)) fail('pot hue', potHue);
  if (accessory && !ACCESSORIES.includes(accessory)) fail('accessory', accessory);
  const c = C[container];
  const row = F.default.find((r) => r.light === light && r.watering === watering) ?? fail('light and watering', `${light}/${watering}`)!;
  let box = part(`characters/containers/${container}.svg`);
  if (c.pot_color) box = box.replace('#ff6b4a', P.hues[potHue].bright).replace('#e04f30', P.hues[potHue].rim);
  const hue = (c.tile === 'pot' ? potHue : c.tile) as Hue;
  return {
    size,
    label: label ?? `${plant} in a ${container}`,
    bg: tile === 'none' ? 'none' : tile === 'light' ? P.hues[hue].soft : tile === 'dark' ? P.hues[hue].dark.soft : `var(--${hue}-soft)`,
    radius: Math.round(size * 0.18),
    plant: part(`characters/plants/${plant}.svg`),
    plantAt: `translate(${c.soil.join(' ')}) scale(${c.plant_scale}) translate(-32 -44)`,
    box,
    plantInFront: container === 'mount',
    roots: container === 'jar',
    face: c.face,
    cheek: c.pot_color && potHue === 'pink' ? P.hues.pink.deep : P.hues.pink.rim,
    eyes: part(`characters/faces/eyes/${row.eyes}.svg`),
    mouth: part(`characters/faces/mouths/${row.mouth}.svg`),
    accessory: accessory && size >= 96 ? part(`characters/accessories/${accessory}.svg`) : '',
  };
}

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
export const LIGHTS = [['fine', 'Light fine'], ['low', 'Too little light'], ['high', 'Too much light']] as const;
export const WATERINGS = [['fine', 'Watering fine'], ['dry', 'Dry'], ['watered', 'Just watered']] as const;
export const faceFor = (light: string, watering: string) => F.default.find((r) => r.light === light && r.watering === watering)!;

// The plant library on varied pots, never a pot hue that matches the plant's main color.
const POTS: Hue[] = ['coral', 'sky', 'sun', 'lilac', 'pink'];
export const LIBRARY = Object.entries(PL).map(([name, v], i) => {
  const pot = POTS[i % POTS.length];
  return { name, look: v.look, potHue: name === 'coleus' && pot === 'pink' ? 'sky' as Hue : pot };
});

// Each accessory example on a plant whose face fits the moment.
const ACCESSORY_PLANT: Record<string, CharacterProps> = {
  'watering-can': { plant: 'prayer', potHue: 'lilac', watering: 'dry' },
  question: { plant: 'leafy', potHue: 'sky' },
  hearts: { plant: 'heart', potHue: 'pink', watering: 'watered' },
};
export const accessoryExample = (a: string): CharacterProps => ({ ...(ACCESSORY_PLANT[a] ?? { plant: 'leafy', potHue: 'sun' }), accessory: a, size: 140 });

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

// Rule text comes straight from the READMEs, so the book never restates a rule in its own words.
// A piece of text, bold or not. Links keep their words, code keeps its text.
export type Piece = { bold: boolean; text: string };
const pieces = (md: string): Piece[] =>
  md.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/`([^`]+)`/g, '$1').split('**').map((text, i) => ({ bold: i % 2 === 1, text })).filter((p) => p.text);
const sectionOf = (file: string, heading: string) => {
  const md = read(file), at = md.indexOf(`\n## ${heading}\n`);
  if (at < 0) throw new Error(`${file} has no "## ${heading}" section`);
  const rest = md.slice(at + heading.length + 5);
  return rest.slice(0, rest.search(/\n## |$/));
};
// The bullets under one or more "## heading" sections of a README.
export const bullets = (file: string, ...headings: string[]) =>
  headings.flatMap((h) => sectionOf(file, h).split('\n').filter((l) => l.startsWith('- ')).map((l) => pieces(l.slice(2))));
// The first paragraph after a README's title.
export const intro = (file: string) => pieces(read(file).split('\n\n')[1].trim());
export const source = (file: string) => `https://github.com/wearejungly/jungly-brand/blob/main/${file}`;

// A logo file from foundations/logo/, inline, without its comments and fixed size.
export const logo = (file: string) =>
  read(`foundations/logo/${file}.svg`).replace(/<!--[\s\S]*?-->\s*/g, '').replace(/ width="[\d.]+" height="[\d.]+"/, '');
