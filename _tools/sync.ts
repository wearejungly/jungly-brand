// Opens a PR in every repo made from jungly-template whose copy of a synced file differs.
// Run from a clean, up-to-date main: node _tools/sync.ts
// List differences only: node _tools/sync.ts --dry
import { execFileSync } from 'node:child_process';
import { readFile } from 'node:fs/promises';

const ORG = 'wearejungly';
const TEMPLATE = `${ORG}/jungly-template`;
const BRANCH = 'chore/sync-template';
const FILES = ['.claude/jungly-rules.md', '.editorconfig', '.github/workflows/check.yml', '_tools/check.ts'];
const dry = process.argv.includes('--dry');

const run = (cmd: string, args: string[], input?: string) =>
  execFileSync(cmd, args, { encoding: 'utf8', input, stdio: ['pipe', 'pipe', 'pipe'] }).trim();
const git = (...args: string[]) => run('git', args);
const gh = (...args: string[]) => run('gh', args);
function api<T>(path: string, method = 'GET', body?: object): T {
  const args = ['api', '-X', method, path, ...(body ? ['--input', '-'] : [])];
  return JSON.parse(run('gh', args, body ? JSON.stringify(body) : undefined));
}
function apiOrNull<T>(path: string): T | null {
  try {
    return api<T>(path);
  } catch (e) {
    if (String((e as { stderr?: string }).stderr).includes('404')) return null;
    throw e;
  }
}

if (!git('remote', 'get-url', 'origin').includes('jungly-template')) {
  throw new Error('Run this in jungly-template only. In other repos, delete _tools/sync.ts.');
}
if (!dry) {
  git('fetch', '-q', 'origin', 'main');
  if (git('status', '--porcelain') || git('rev-parse', 'HEAD') !== git('rev-parse', 'origin/main')) {
    throw new Error('Run from a clean main equal to origin/main, or add --dry.');
  }
}

const local = new Map<string, string>();
for (const file of FILES) local.set(file, await readFile(file, 'utf8'));
const sha = git('rev-parse', 'HEAD');

const targets = gh('api', '--paginate', `orgs/${ORG}/repos`, '--jq', '.[] | select(.archived | not) | .name')
  .split('\n')
  .filter((name) => apiOrNull<{ template_repository?: { full_name: string } }>(`repos/${ORG}/${name}`)
    ?.template_repository?.full_name === TEMPLATE);

for (const name of targets) {
  const repo = `${ORG}/${name}`;
  const changed = FILES.filter((file) => {
    const remote = apiOrNull<{ content: string }>(`repos/${repo}/contents/${file}?ref=main`);
    return !remote || Buffer.from(remote.content, 'base64').toString('utf8') !== local.get(file);
  });
  if (!changed.length) {
    console.log(`${repo}: up to date`);
    continue;
  }
  if (dry) {
    console.log(`${repo}: differs in ${changed.join(', ')}`);
    continue;
  }

  const main = api<{ object: { sha: string } }>(`repos/${repo}/git/ref/heads/main`).object.sha;
  const base = api<{ tree: { sha: string } }>(`repos/${repo}/git/commits/${main}`).tree.sha;
  const tree = api<{ sha: string }>(`repos/${repo}/git/trees`, 'POST', {
    base_tree: base,
    tree: changed.map((path) => ({ path, mode: '100644', type: 'blob', content: local.get(path) })),
  }).sha;
  const commit = api<{ sha: string }>(`repos/${repo}/git/commits`, 'POST', {
    message: `chore: sync files from jungly-template\n\nFrom ${TEMPLATE}@${sha.slice(0, 7)}.`,
    tree,
    parents: [main],
  }).sha;
  if (apiOrNull(`repos/${repo}/git/ref/heads/${BRANCH}`)) {
    api(`repos/${repo}/git/refs/heads/${BRANCH}`, 'PATCH', { sha: commit, force: true });
  } else {
    api(`repos/${repo}/git/refs`, 'POST', { ref: `refs/heads/${BRANCH}`, sha: commit });
  }

  let url = gh('pr', 'list', '--repo', repo, '--head', BRANCH, '--state', 'open', '--json', 'url', '--jq', '.[0].url');
  if (!url) {
    url = gh('pr', 'create', '--repo', repo, '--head', BRANCH, '--base', 'main',
      '--title', 'chore: sync files from jungly-template',
      '--body', [
        '## What', '',
        `Synced from https://github.com/${TEMPLATE}/commit/${sha}:`, '',
        ...changed.map((f) => `- \`${f}\``), '',
        '## Why', '',
        'These files come from jungly-template. Change them there, not here.', '',
        '## How to check', '',
        'CI passes.',
      ].join('\n'));
  }
  console.log(`${repo}: ${url}`);
}
