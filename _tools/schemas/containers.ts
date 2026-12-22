// Schema for characters/containers/containers.yml. Each container needs its own SVG, and each medium belongs to one container.
import { existsSync, readFileSync } from 'node:fs';
import { parse } from 'yaml';
import { z } from 'zod';

// Hues a tile can take: any palette hue, or pot for the pot color.
const HUES = Object.keys(
  parse(readFileSync(new URL('../../foundations/colors/colors.yml', import.meta.url), 'utf8')).hues,
);

export const point = z.tuple([z.number().min(0).max(64), z.number().min(0).max(64)]);

const container = z
  .object({
    media: z.array(z.string().min(1)).min(1),
    soil: point,
    face: point,
    plant_scale: z.number().gt(0).max(1),
    pot_color: z.boolean(),
    tile: z.string().refine((t) => t === 'pot' || HUES.includes(t), { message: `a palette hue or pot` }),
  })
  .strict();

export const containers = z.record(z.string().regex(/^[a-z]+$/), container).superRefine((all, ctx) => {
  const owner = new Map<string, string>();
  for (const [name, c] of Object.entries(all)) {
    if (c.tile === 'pot' && !c.pot_color)
      ctx.addIssue({ code: 'custom', path: [name, 'tile'], message: 'tile pot needs pot_color true' });
    if (!existsSync(new URL(`../../characters/containers/${name}.svg`, import.meta.url))) {
      ctx.addIssue({ code: 'custom', path: [name], message: `missing characters/containers/${name}.svg` });
    }
    c.media.forEach((m, i) => {
      const other = owner.get(m);
      if (other) ctx.addIssue({ code: 'custom', path: [name, 'media', i], message: `${m} is already in ${other}` });
      else owner.set(m, name);
    });
  }
});
