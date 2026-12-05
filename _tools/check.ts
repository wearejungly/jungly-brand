// Validates structured data files against the schemas in _tools/schemas/index.ts.
// Synced from jungly-template: change it there.
import { glob, readFile } from 'node:fs/promises';
import { parseDocument, LineCounter, isNode } from 'yaml';
import { parse as parseCsv } from 'csv-parse/sync';
import type { z } from 'zod';
import { entries, type Entry } from './schemas/index.ts';

const DATA = '**/*.{yml,yaml,json,csv,md}';
const IGNORE = [
  '**/node_modules/**',
  '**/build/**',
  '**/dist/**',
  '.git/**',
  '.github/**',
  '.claude/**',
  '**/package.json',
  '**/package-lock.json',
  '**/tsconfig.json',
];
const FRONTMATTER = /^---\n([\s\S]*?)\n---(\n|$)/;

const problems: string[] = [];
const report = (file: string, line: number | undefined, path: PropertyKey[], message: string) =>
  problems.push(`${file}${line ? `:${line}` : ''} ${path.join('.') || '(root)'}: ${message}`);

async function files(pattern: string): Promise<string[]> {
  return (await Array.fromAsync(glob(pattern, { exclude: IGNORE }))).sort();
}

function checkYaml(file: string, text: string, schema: z.ZodType, lineOffset = 0) {
  const lines = new LineCounter();
  const doc = parseDocument(text, { lineCounter: lines });
  for (const e of doc.errors) report(file, e.linePos?.[0].line, [], e.message);
  if (doc.errors.length) return;
  const result = schema.safeParse(doc.toJS());
  if (result.success) return;
  for (const issue of result.error.issues) {
    const node = doc.getIn(issue.path, true);
    const line = isNode(node) && node.range ? lines.linePos(node.range[0]).line + lineOffset : undefined;
    report(file, line, issue.path, issue.message);
  }
}

function checkFile(file: string, text: string, entry: Entry) {
  if (entry.format === 'yaml') return checkYaml(file, text, entry.schema);
  if (entry.format === 'frontmatter') {
    const match = FRONTMATTER.exec(text);
    if (!match) return report(file, 1, [], 'missing front matter');
    return checkYaml(file, match[1], entry.schema, 1);
  }
  if (entry.format === 'json') {
    let data: unknown;
    try {
      data = JSON.parse(text);
    } catch (e) {
      return report(file, undefined, [], (e as Error).message);
    }
    const result = entry.schema.safeParse(data);
    if (!result.success) for (const i of result.error.issues) report(file, undefined, i.path, i.message);
    return;
  }
  let rows: { record: unknown; info: { lines: number } }[];
  try {
    rows = parseCsv(text, { columns: true, skip_empty_lines: true, info: true });
  } catch (e) {
    return report(file, undefined, [], (e as Error).message);
  }
  for (const { record, info } of rows) {
    const result = entry.schema.safeParse(record);
    if (!result.success) for (const i of result.error.issues) report(file, info.lines, i.path, i.message);
  }
}

const covered = new Set<string>();
for (const entry of entries) {
  for (const file of await files(entry.files)) {
    covered.add(file);
    checkFile(file, await readFile(file, 'utf8'), entry);
  }
}

for (const file of await files(DATA)) {
  if (covered.has(file)) continue;
  if (file.endsWith('.md') && !FRONTMATTER.test(await readFile(file, 'utf8'))) continue;
  report(file, undefined, [], 'no schema in _tools/schemas/index.ts');
}

for (const p of problems) console.error(p);
console.log(`check: ${covered.size} files, ${problems.length} problems`);
process.exitCode = problems.length ? 1 : 0;
