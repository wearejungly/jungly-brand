import type { z } from 'zod';
import { colors } from './colors.ts';
import { containers } from './containers.ts';
import { faces } from './faces.ts';
import { plants } from './plants.ts';
import { typeScale } from './type.ts';
import { ui } from './ui.ts';

export type Format = 'yaml' | 'json' | 'csv' | 'frontmatter';

// Which files use which schema. For csv, the schema checks one row.
export type Entry = { files: string; format: Format; schema: z.ZodType };

export const entries: Entry[] = [
  { files: 'foundations/colors/colors.yml', format: 'yaml', schema: colors },
  { files: 'characters/containers/containers.yml', format: 'yaml', schema: containers },
  { files: 'characters/faces/faces.yml', format: 'yaml', schema: faces },
  { files: 'characters/plants/plants.yml', format: 'yaml', schema: plants },
  { files: 'foundations/type/type.yml', format: 'yaml', schema: typeScale },
  { files: 'foundations/ui/ui.yml', format: 'yaml', schema: ui },
];
