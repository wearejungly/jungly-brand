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
        rim: z.object({ light: alpha, dark: alpha }).strict(),
        blur: px,
      })
      .strict(),
    glass_fill: z.object({ light: alpha, dark: alpha }).strict(),
    glass_chip: alpha,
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
    // A glass chip's text and icon in its hue, over black (light) and white (dark).
    const chipL = over('#ffffff', u.glass_chip, '#000000'),
      chipD = over(D.night, u.glass_chip, '#ffffff');
    for (const [h, x] of Object.entries(P.hues)) {
      need(x.deep, chipL, AAA, ['glass_chip'], `${h} deep on a glass chip over black`);
      need(x.dark.deep, chipD, AAA, ['glass_chip'], `dark ${h} deep on a glass chip over white`);
    }
    // The quote takes any plant's hue: its text on each hue's tile color.
    for (const [h, x] of Object.entries(P.hues)) {
      need(L.ink, x.soft, AAA, ['quote'], `ink on a ${h} quote`);
      need(D.text, x.dark.soft, AAA, ['quote'], `dark text on a ${h} quote`);
    }
    // A glass button sits on the ground: its fill over the paper or a blob, with the button's text on it.
    const ground = {
      light: [L.paper, ...u.blobs.map((b) => b.light)],
      dark: [D.night, ...u.blobs.map((b) => P.hues[b.hue].dark.soft)],
    };
    const fills: [string, string, string][] = [
      ...Object.entries(P.hues).map(([h, x]): [string, string, string] => [h, x.light, x.light]),
      ['plain', L.sand, D.raised],
    ];
    for (const [h, fl, fd] of fills) {
      for (const g of ground.light)
        need(
          L.ink,
          over(fl, u.glass_fill.light, g),
          AAA,
          ['glass_fill', 'light'],
          `ink on a ${h} glass button over ${g}`,
        );
      const text = h === 'plain' ? D.text : L.ink;
      for (const g of ground.dark)
        need(
          text,
          over(fd, u.glass_fill.dark, g),
          AAA,
          ['glass_fill', 'dark'],
          `text on a dark ${h} glass button over ${g}`,
        );
    }
    u.blobs.forEach((b, i) => {
      for (const k of ['ink', 'muted'] as const) need(L[k], b.light, AAA, ['blobs', i, 'light'], `${k} on the blob`);
      for (const k of ['text', 'muted'] as const)
        need(D[k], P.hues[b.hue].dark.soft, AAA, ['blobs', i, 'hue'], `dark ${k} on the blob`);
    });
  });
