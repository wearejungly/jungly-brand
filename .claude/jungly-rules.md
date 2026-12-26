# Jungly shared rules

Rules for every repo in the wearejungly org. They live in `.claude/jungly-rules.md` in each repo, imported by its `CLAUDE.md` with `@.claude/jungly-rules.md`. This file and the other files in `FILES` of jungly-template's `_tools/sync.ts` come from `jungly-template`: change them there, never in other repos, then run `node _tools/sync.ts` there to open a PR in every repo made from the template. Each repo's `CLAUDE.md` holds only what is specific to that repo.

## Language

- The working language is English: docs, README, CLAUDE.md, code comments, commit messages, PR and issue text, analytics names.
- Text for users is in its own language (app UI, content files per locale).
- In Russian texts, use the countries' own names and prepositions: «Кыргызстан», «в Украине».

## Writing

- Keep working text (code comments, internal docs, CLAUDE.md, PR text) as short as it can be. No history, no restating.
- Each fact has one source of truth. Pick the file that owns it, and link to it from elsewhere instead of copying.
- No long dashes (—) in any text, in any language. Rephrase instead. Hyphens and en dashes in ranges (2–3 cm) are fine.
- Use a colon only where grammar needs one.
- For anything people read to understand something, lead with the answer in plain words. Prefer visuals to dense tables, and keep raw data one click away.
- When something isn't known, write "unknown" instead of guessing. Keep facts apart from conclusions.

## Git

- Start every PR branch from an up-to-date `main`. Never stack a PR on another open PR.
- When the main checkout is busy, use a git worktree.
- Cleanups (worktrees, branches, sessions) stay inside the current repo.
- Commit messages follow [Conventional Commits](https://www.conventionalcommits.org) in every repo: `type(scope): summary`, for example `feat(cards): add monstera watering card`. Types: `feat`, `fix`, `docs`, `content`, `refactor`, `chore`.
- Run the repo's checks before opening a PR. They must report 0 problems.
- Every push to a PR uses GitHub Actions minutes, and the free ones are limited. Commit locally as you go, and push when the work is ready for review and the checks pass locally. Send review fixes together in one push.
- A PR that changes a behavior also updates the doc that describes it.
- Claude opens PRs but merges one only after you say so in chat for that PR. Merges are squash merges, and the branch is deleted afterwards.
- Improvement ideas go to GitHub issues with the `idea` label.

## Code and scripts

- Write scripts in TypeScript. No new Python scripts. Shell is fine for one-liners.
- Run TypeScript with Node LTS directly (`node script.ts`), no `tsx` or build step. Use only syntax Node can strip: no `enum`, no `namespace`, no parameter properties (`"erasableSyntaxOnly": true` in `tsconfig.json`).
- Package manager is npm. Private `@wearejungly` packages install with a read-only npm token in the repo secret `NPM_TOKEN`; the shared `check.yml` uses it when set.
- Prettier formats every file with the shared `prettier.config.ts`. Run `npm run format` before committing; CI fails on unformatted files. Repos with `.astro` files also install `prettier-plugin-astro`, and repos with `.svelte` files install `prettier-plugin-svelte`, or Prettier skips those files without a warning. Files that must stay as captured (raw snapshots, copies of sources) go in `.prettierignore`.
- oxlint checks all code, with type-aware rules, using the shared `.oxlintrc.json`. Warnings fail CI too. Turn a rule off for one line with an `// oxlint-disable-next-line <rule> -- <reason>` comment, never for a whole repo. Vendored, minified or generated code goes in `.oxlintignore`.
- Code that supports the work (schemas, checks, scripts) lives in `_tools/`. Folders without `_` hold the work itself.
- Keep secrets out of git: `.env` (gitignored) locally, GitHub secrets in CI.
- Every structured data file (YAML, CSV, JSON, Markdown front matter) has a Zod schema in `_tools/schemas/`, listed in `_tools/schemas/index.ts`. `npm run check` validates them, and CI runs it with `npm run typecheck` on every PR.

## For people who use Jungly

- Russian texts for users address them with «вы» and use no gendered forms for the user.
- Accessibility target for every UI: WCAG AAA, plus the W3C guidance for cognitive accessibility (https://www.w3.org/TR/coga-usable/).
- Every served file starts with the copyright header: `/*! … */` in JS and CSS, `<!-- … -->` in HTML and SVG.

## Privacy

- Data from paid tools (AppTweak, Similarweb, Ahrefs and others) and competitor screenshots stay in private repos. Never put them in a public repo or a public post. Check a repo's visibility with `gh repo view --json visibility`.

## Markets

- Jungly (in Russian, Жунгли) has two builds, global and Russia, each with its own rules, payments and prices. Never assume one setup fits both.
- Personal data of Russian users stays in Russia (152-ФЗ).

## Files every repo has

`CLAUDE.md`, `.claude/jungly-rules.md`, `README.md`, `LICENSE`, `.gitignore`, `.editorconfig`

## Visibility and licenses

- Repos are private unless they need to be public. A public repo holds no internal details.
- LICENSE is "All rights reserved" unless the repo's `CLAUDE.md` names other terms. The holder is Zarema Khalilova (no registered company yet): `Copyright (c) <year> Zarema Khalilova. All rights reserved.`
