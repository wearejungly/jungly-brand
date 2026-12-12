// Schema for foundations/colors/colors.yml, with hues in six steps, neutrals, and the dark theme. Text colors must
// pass WCAG AAA in both themes.
import { z } from 'zod';
import { contrast } from '../contrast.ts';

const AAA = 7;
const hex = z.string().regex(/^#[0-9a-f]{6}$/, 'a lowercase #rrggbb color');

const hue = z
  .object({
    means: z.string().min(1),
    soft: hex,
    light: hex,
    bright: hex,
    rim: hex,
    edge: hex,
    deep: hex,
    dark: z.object({ soft: hex, deep: hex }).strict(),
  })
  .strict();

export const colors = z
  .object({
    hues: z.record(z.string().regex(/^[a-z]+$/), hue),
    neutral: z.object({ paper: hex, surface: hex, sand: hex, stone: hex, edge: hex, muted: hex, ink: hex }).strict(),
    neutral_dark: z.object({ night: hex, surface: hex, raised: hex, edge: hex, muted: hex, text: hex }).strict(),
  })
  .strict()
  .superRefine((p, ctx) => {
    const need = (a: string, b: string, min: number, path: string[], what: string) => {
      const c = contrast(a, b);
      if (c < min) ctx.addIssue({ code: 'custom', path, message: `${what}: ${c.toFixed(2)}, needs ${min}` });
    };
    for (const k of ['paper', 'surface', 'sand', 'stone'] as const)
      need(p.neutral.ink, p.neutral[k], AAA, ['neutral', 'ink'], `ink on ${k}`);
    need(p.neutral.edge, p.neutral.paper, 3, ['neutral', 'edge'], 'edge on paper');
    for (const k of ['paper', 'surface', 'sand', 'stone'] as const)
      need(p.neutral.muted, p.neutral[k], AAA, ['neutral', 'muted'], `muted on ${k}`);
    const d = p.neutral_dark;
    for (const k of ['night', 'surface', 'raised'] as const) {
      need(d.text, d[k], AAA, ['neutral_dark', 'text'], `text on ${k}`);
      need(d.muted, d[k], AAA, ['neutral_dark', 'muted'], `muted on ${k}`);
    }
    need(d.edge, d.night, 3, ['neutral_dark', 'edge'], 'edge on night');
    for (const [name, h] of Object.entries(p.hues)) {
      need(h.dark.deep, h.dark.soft, AAA, ['hues', name, 'dark', 'deep'], 'dark deep on dark soft');
      // Night is the page, surface and raised hold tags and chips.
      for (const k of ['night', 'surface', 'raised'] as const)
        need(h.dark.deep, d[k], AAA, ['hues', name, 'dark', 'deep'], `dark deep on ${k}`);
      need(h.deep, h.soft, AAA, ['hues', name, 'deep'], 'deep on soft');
      need(h.deep, p.neutral.paper, AAA, ['hues', name, 'deep'], 'deep on paper');
      need('#ffffff', h.deep, AAA, ['hues', name, 'deep'], 'white on deep');
      // Buttons: ink on the light fill, and an edge that shows on every light ground.
      need(p.neutral.ink, h.light, AAA, ['hues', name, 'light'], 'ink on light');
      for (const k of ['paper', 'surface', 'sand'] as const)
        need(h.edge, p.neutral[k], 3, ['hues', name, 'edge'], `edge on ${k}`);
    }
  });
