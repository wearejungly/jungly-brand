// Schema for foundations/ui/ui.yml. Text on glass and on the blobs must pass WCAG AAA over anything behind it.
import { readFileSync } from 'node:fs';
import { parse } from 'yaml';
import { z } from 'zod';
import { contrast } from '../contrast.ts';
import { colors } from './colors.ts';

// colors.yml reports its own problems. When it has one, the contrast checks here wait for it to be fixed.
const raw = parse(readFileSync(new URL('../../foundations/colors/colors.yml', import.meta.url), 'utf8'));
const palette = colors.safeParse(raw);
const HUES = Object.keys(raw?.hues ?? {});
const AAA = 7;
const px = z.number().int().positive();
const hex = z.string().regex(/^#[0-9a-f]{6}$/, 'a lowercase #rrggbb color');
const hexA = z.string().regex(/^#[0-9a-f]{8}$/, 'a lowercase #rrggbbaa color');
const hue = z.string().refine((h) => HUES.includes(h), { message: 'a palette hue' });
const alpha = z.number().gt(0).max(1);
const shadow = z.object({ y: px, blur: px, light: hexA, dark: hexA }).strict();

const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
// The color seen where fg at opacity a sits over bg.
const over = (fg: string, a: number, bg: string) =>
  '#' +
  rgb(fg)
    .map((v, i) => Math.round(v * a + rgb(bg)[i] * (1 - a)))
    .map((v) => v.toString(16).padStart(2, '0'))
    .join('');

export const ui = z
  .object({
    radius: z.object({ card: px, bubble: px, field: px }).strict(),
    space: z.object({ section: px, cards: px, card: px, buttons: px, rows: px, chips: px }).strict(),
    border: px,
    floor: px,
    target: px.min(44),
    button: px,
    shadow: z.object({ soft: shadow, float: shadow }).strict(),
    glass: z
      .object({
        light: alpha,
        dark: alpha,
        photo: alpha,
        rim: z.object({ light: alpha, dark: alpha }).strict(),
        blur: px,
      })
      .strict(),
    blobs: z.array(z.object({ hue, light: hex }).strict()).length(3),
    quote: hue,
  })
  .strict()
  .superRefine((u, ctx) => {
    const need = (a: string, b: string, min: number, path: (string | number)[], what: string) => {
      const c = contrast(a, b);
      if (c < min) ctx.addIssue({ code: 'custom', path, message: `${what}: ${c.toFixed(2)}, needs ${min}` });
    };
    if (u.button < u.target) ctx.addIssue({ code: 'custom', path: ['button'], message: 'smaller than target' });
    if (!palette.success) return;
    const P = palette.data,
      L = P.neutral,
      D = P.neutral_dark;
    // Glass floats over anything, so it is checked over black (light) and white (dark).
    const light = over('#ffffff', u.glass.light, '#000000'),
      dark = over(D.night, u.glass.dark, '#ffffff');
    for (const k of ['ink', 'muted'] as const) need(L[k], light, AAA, ['glass', 'light'], `${k} on glass over black`);
    for (const k of ['text', 'muted'] as const) need(D[k], dark, AAA, ['glass', 'dark'], `${k} on glass over white`);
    // Badge icons on pictures: 3:1 for icons.
    for (const [name, h] of Object.entries(P.hues)) {
      need(h.deep, over('#ffffff', u.glass.photo, '#000000'), 3, ['glass', 'photo'], `${name} deep on photo glass`);
      need(
        h.dark.deep,
        over(D.night, u.glass.photo, '#ffffff'),
        3,
        ['glass', 'photo'],
        `${name} dark deep on photo glass`,
      );
    }
    u.blobs.forEach((b, i) => {
      for (const k of ['ink', 'muted'] as const) need(L[k], b.light, AAA, ['blobs', i, 'light'], `${k} on the blob`);
      for (const k of ['text', 'muted'] as const)
        need(D[k], P.hues[b.hue].dark.soft, AAA, ['blobs', i, 'hue'], `dark ${k} on the blob`);
    });
  });
