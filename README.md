# jungly-brand

How Jungly looks. Apps, websites, stickers and content build their visuals from this repo.

| Path | What |
|---|---|
| `foundations/` | Brand-wide basics: colors, type, shapes |
| `characters/` | The plant characters: a constructor of parts, picked by plant data |

## Brand book

The brand book is one HTML page with every part, color and type step, plus examples in use. It lives in `book/`, built with [Astro](https://astro.build) from the repo's own files, so it never drifts from them.

- `npm run book` checks the data and builds the page into `book/dist/`, ready to publish or deploy.
- `npm run book:dev` serves it while you work on it, restarting when a brand file changes.

## Using the files

You may use them unchanged to refer to Jungly. Everything else needs permission. See [LICENSE](LICENSE).
