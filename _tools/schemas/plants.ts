// Schema for characters/plants/plants.yml. Every listed shape needs its SVG, and every SVG in the folder is listed.
import { existsSync, readdirSync } from 'node:fs';
import { z } from 'zod';
import { point } from './containers.ts';

const DIR = new URL('../../characters/plants/', import.meta.url);

export const plants = z
  .record(
    z.string().regex(/^[a-z]+(-[a-z]+)*$/),
    z.object({ look: z.string().min(1), base: point.default([32, 44]) }).strict(),
  )
  .superRefine((all, ctx) => {
    for (const name of Object.keys(all)) {
      if (!existsSync(new URL(`${name}.svg`, DIR)))
        ctx.addIssue({ code: 'custom', path: [name], message: `missing characters/plants/${name}.svg` });
    }
    for (const file of readdirSync(DIR).filter((f) => f.endsWith('.svg'))) {
      const name = file.slice(0, -4);
      if (!(name in all)) ctx.addIssue({ code: 'custom', path: [], message: `characters/plants/${file} isn't listed` });
    }
  });
