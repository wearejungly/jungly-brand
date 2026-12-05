// Schema for characters/faces/faces.yml. Each variant needs its SVG, and the default table has one face for every
// light and watering state.
import { existsSync } from 'node:fs';
import { z } from 'zod';

const LIGHT = ['fine', 'low', 'high'] as const;
const WATERING = ['fine', 'dry', 'watered'] as const;
const name = z.string().regex(/^[a-z]+(-[a-z]+)*$/);

export const faces = z
  .object({
    eyes: z.array(name).min(1),
    mouths: z.array(name).min(1),
    default: z.array(
      z
        .object({
          light: z.enum(LIGHT),
          watering: z.enum(WATERING),
          eyes: name,
          mouth: name,
        })
        .strict(),
    ),
  })
  .strict()
  .superRefine((f, ctx) => {
    for (const [list, folder] of [
      [f.eyes, 'eyes'],
      [f.mouths, 'mouths'],
    ] as const) {
      list.forEach((v, i) => {
        if (!existsSync(new URL(`../../characters/faces/${folder}/${v}.svg`, import.meta.url))) {
          ctx.addIssue({ code: 'custom', path: [folder, i], message: `missing characters/faces/${folder}/${v}.svg` });
        }
      });
    }
    const seen = new Set<string>();
    f.default.forEach((row, i) => {
      const key = `${row.light}/${row.watering}`;
      if (seen.has(key)) ctx.addIssue({ code: 'custom', path: ['default', i], message: `${key} is listed twice` });
      seen.add(key);
      if (!f.eyes.includes(row.eyes))
        ctx.addIssue({ code: 'custom', path: ['default', i, 'eyes'], message: `${row.eyes} isn't in eyes` });
      if (!f.mouths.includes(row.mouth))
        ctx.addIssue({ code: 'custom', path: ['default', i, 'mouth'], message: `${row.mouth} isn't in mouths` });
    });
    for (const l of LIGHT)
      for (const w of WATERING) {
        if (!seen.has(`${l}/${w}`))
          ctx.addIssue({ code: 'custom', path: ['default'], message: `no face for light ${l}, watering ${w}` });
      }
  });
