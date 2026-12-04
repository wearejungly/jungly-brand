// Schema for characters/accessories/accessories.yml. Each accessory needs its SVG, every SVG is listed, and each
// moment appears once and uses a known accessory.
import { existsSync, readdirSync } from 'node:fs';
import { z } from 'zod';

const DIR = new URL('../../characters/accessories/', import.meta.url);

const name = z.string().regex(/^[a-z]+(-[a-z]+)*$/);

export const accessories = z.object({
  accessories: z.array(name).min(1),
  moments: z.array(z.object({ moment: name, accessory: name }).strict()).min(1),
}).strict().superRefine((a, ctx) => {
  a.accessories.forEach((v, i) => {
    if (!existsSync(new URL(`${v}.svg`, DIR))) {
      ctx.addIssue({ code: 'custom', path: ['accessories', i], message: `missing characters/accessories/${v}.svg` });
    }
  });
  for (const file of readdirSync(DIR).filter((x) => x.endsWith('.svg'))) {
    if (!a.accessories.includes(file.slice(0, -4))) ctx.addIssue({ code: 'custom', path: ['accessories'], message: `characters/accessories/${file} isn't listed` });
  }
  const seen = new Set<string>();
  a.moments.forEach((row, i) => {
    if (seen.has(row.moment)) ctx.addIssue({ code: 'custom', path: ['moments', i, 'moment'], message: `${row.moment} is listed twice` });
    seen.add(row.moment);
    if (!a.accessories.includes(row.accessory)) ctx.addIssue({ code: 'custom', path: ['moments', i, 'accessory'], message: `${row.accessory} isn't in accessories` });
  });
});
