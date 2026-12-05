// Synced from jungly-template: change it there.
// Repo-specific exclusions go in .prettierignore.
import type { Config } from 'prettier';

const installed = (pkg: string) => {
  try {
    import.meta.resolve(pkg);
    return true;
  } catch {
    return false;
  }
};

export default {
  printWidth: 120,
  singleQuote: true,
  // YAML and Markdown front matter keep double quotes, as the data files and the yaml package write them.
  overrides: [{ files: '*.{yml,yaml,md}', options: { singleQuote: false } }],
  plugins: ['prettier-plugin-astro', 'prettier-plugin-svelte'].filter(installed),
} satisfies Config;
