# jungly-brand

The Jungly brand system that apps, websites, stickers and content draw from. Layout: [README.md](README.md).

@.claude/jungly-rules.md

The line above loads the shared Jungly rules. This file holds only what is specific to this repo.

## Commands

- `npm run check`: validate data files against `_tools/schemas/`, check the palette image and logo files, and build the brand book
- `npm run typecheck`: check all TypeScript
- `npm run palette`: redraw `foundations/colors/palette.svg` from `colors.yml`
- `npm run logo`: redraw `foundations/logo/` from the character parts, palette and font
- `npm run book`: check the data and build the brand book into `book/dist/` (gitignored)
- `npm run book:dev`: serve the brand book, restarting when a brand file changes

## Rules

- This repo is public. No internal details, plans, metrics or paid-tool data. Reference images from other brands stay out: link to them instead.
- LICENSE holds the brand usage terms: anyone may use the files unchanged to refer to Jungly, all other rights reserved.
- Characters are built from parts, one item per slot, and plant data picks every slot except the accessory, which is free space with rules in `characters/accessories/`. The user picks nothing.
- The brand describes plant states (`watering: dry`), never an app's field names. Each app maps its own data.
- Plant shapes are drawn by hand with the `draw-plant` skill (`.claude/skills/draw-plant/`), not generated.
- Face parts are named by their look. The default table in `characters/faces/faces.yml` maps plant states to them.
- Drawings carry no text, so they serve every language and both Jungly and Жунгли.
- Every SVG starts with the copyright header comment.
- The brand book in `book/` is the one part with a build step (Astro). Logic stays in `book/src/book.ts`, markup in the `.astro` files, and rule text comes from the READMEs.
- The zhungli repos (`Zmoki/zhungli`, `Zmoki/zhungli-stickers`) are the MVP: a source to review, not the standard.
