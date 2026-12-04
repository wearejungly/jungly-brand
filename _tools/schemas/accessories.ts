// Schema for characters/accessories/accessories.yml. Each variant needs its SVG, and each care state appears once
// in the default table, which is in priority order.
import { existsSync } from 'node:fs';
import { z } from 'zod';

const name = z.string().regex(/^[a-z]+(-[a-z]+)*$/);

export const accessories = z.object({
  accessories: z.array(name).min(1),
  default: z.array(z.object({ care: name, accessory: name }).strict()).min(1),
}).strict().superRefine((a, ctx) => {
  a.accessories.forEach((v, i) => {
    if (!existsSync(new URL(`../../characters/accessories/${v}.svg`, import.meta.url))) {
      ctx.addIssue({ code: 'custom', path: ['accessories', i], message: `missing characters/accessories/${v}.svg` });
    }
  });
  const seen = new Set<string>();
  a.default.forEach((row, i) => {
    if (seen.has(row.care)) ctx.addIssue({ code: 'custom', path: ['default', i, 'care'], message: `${row.care} is listed twice` });
    seen.add(row.care);
    if (!a.accessories.includes(row.accessory)) ctx.addIssue({ code: 'custom', path: ['default', i, 'accessory'], message: `${row.accessory} isn't in accessories` });
  });
});
