import type { z } from 'zod';

export type Format = 'yaml' | 'json' | 'csv' | 'frontmatter';

// Which files use which schema. For csv, the schema checks one row.
export type Entry = { files: string; format: Format; schema: z.ZodType };

export const entries: Entry[] = [];
