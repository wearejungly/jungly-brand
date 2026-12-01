// Schema for characters/containers/containers.yml. Each container needs its own SVG, and each medium belongs to one container.
import { existsSync } from 'node:fs';
import { z } from 'zod';

const point = z.tuple([z.number().min(0).max(64), z.number().min(0).max(64)]);

const container = z.object({
  media: z.array(z.string().min(1)).min(1),
  soil: point,
  face: point,
  plant_scale: z.number().gt(0).max(1),
  pot_color: z.boolean(),
}).strict();

export const containers = z.record(z.string().regex(/^[a-z]+$/), container).superRefine((all, ctx) => {
  const owner = new Map<string, string>();
  for (const [name, c] of Object.entries(all)) {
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
