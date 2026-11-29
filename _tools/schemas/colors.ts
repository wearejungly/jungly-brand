// Schema for foundations/colors/colors.yml, with hues in five steps and neutrals. Text colors must pass WCAG AAA.
import { z } from 'zod';
import { contrast } from '../contrast.ts';

const AAA = 7;
const hex = z.string().regex(/^#[0-9a-f]{6}$/, 'a lowercase #rrggbb color');

const hue = z.object({
  means: z.string().min(1),
  soft: hex,
  light: hex,
  bright: hex,
  rim: hex,
  deep: hex,
}).strict();

export const colors = z.object({
  hues: z.record(z.string().regex(/^[a-z]+$/), hue),
  neutral: z.object({ paper: hex, sand: hex, stone: hex, edge: hex, ink: hex }).strict(),
}).strict().superRefine((p, ctx) => {
  const need = (a: string, b: string, min: number, path: string[], what: string) => {
    const c = contrast(a, b);
    if (c < min) ctx.addIssue({ code: 'custom', path, message: `${what}: ${c.toFixed(2)}, needs ${min}` });
  };
  need(p.neutral.ink, p.neutral.paper, AAA, ['neutral', 'ink'], 'ink on paper');
  need(p.neutral.edge, p.neutral.paper, 3, ['neutral', 'edge'], 'edge on paper');
  for (const [name, h] of Object.entries(p.hues)) {
    need(h.deep, h.soft, AAA, ['hues', name, 'deep'], 'deep on soft');
    need(h.deep, p.neutral.paper, AAA, ['hues', name, 'deep'], 'deep on paper');
    need('#ffffff', h.deep, AAA, ['hues', name, 'deep'], 'white on deep');
  }
});
