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
  plugins: installed('prettier-plugin-astro') ? ['prettier-plugin-astro'] : [],
} satisfies Config;
