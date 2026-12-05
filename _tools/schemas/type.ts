// Schema for foundations/type/type.yml. Sizes match 1rem = 17 px, weights stay in the font's 500 to 900 range and
// agree with the weights map, and the scale runs from largest to smallest.
import { existsSync } from 'node:fs';
import { z } from 'zod';

const weight = z.number().int().min(500).max(900);

export const typeScale = z
  .object({
    family: z.string().min(1),
    fallback: z.array(z.string().min(1)).min(1),
    weights: z.object({ body: weight, bold: weight, heading: weight }).strict(),
    files: z
      .array(
        z
          .object({
            file: z
              .string()
              .regex(/^[a-z-]+\.woff2$/)
              .refine((f) => existsSync(new URL(`../../foundations/type/fonts/${f}`, import.meta.url)), {
                message: 'no such file in foundations/type/fonts/',
              }),
            range: z
              .string()
              .regex(
                /^U\+[0-9A-F]{4}(-[0-9A-F]{4})?(, U\+[0-9A-F]{4}(-[0-9A-F]{4})?)*$/,
                'a unicode-range like U+0000-00FF, U+0131',
              ),
          })
          .strict(),
      )
      .min(1),
    scale: z
      .array(
        z
          .object({
            name: z.string().regex(/^[a-z]+$/),
            rem: z.number().positive(),
            px: z.number().positive(),
            weight,
            line: z.number().min(1).max(2),
            tracking: z.number().min(-0.05).max(0.1).optional(),
            use: z.string().min(1),
          })
          .strict(),
      )
      .min(1),
  })
  .strict()
  .superRefine((t, ctx) => {
    // Which weight from the map each step must use.
    const want: Record<string, number> = {
      display: t.weights.heading,
      title: t.weights.heading,
      heading: t.weights.heading,
      body: t.weights.body,
      small: t.weights.body,
      label: t.weights.bold,
    };
    const names = new Set<string>();
    t.scale.forEach((s, i) => {
      if (names.has(s.name))
        ctx.addIssue({ code: 'custom', path: ['scale', i, 'name'], message: `${s.name} is listed twice` });
      names.add(s.name);
      if (s.name in want && s.weight !== want[s.name])
        ctx.addIssue({
          code: 'custom',
          path: ['scale', i, 'weight'],
          message: `${s.name} should use ${want[s.name]} from weights`,
        });
      if (Math.abs(s.rem * 17 - s.px) > 0.5)
        ctx.addIssue({
          code: 'custom',
          path: ['scale', i, 'px'],
          message: `${s.rem}rem is ${(s.rem * 17).toFixed(1)} px, not ${s.px}`,
        });
      if (i > 0 && s.rem >= t.scale[i - 1].rem)
        ctx.addIssue({ code: 'custom', path: ['scale', i, 'rem'], message: 'the scale runs from largest to smallest' });
    });
  });
