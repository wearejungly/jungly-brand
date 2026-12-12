# jungly-brand

How Jungly looks. Apps, websites, stickers and content build their visuals from this repo.

| Path           | What                                                                 |
| -------------- | -------------------------------------------------------------------- |
| `foundations/` | Brand-wide basics: colors, type, logo, UI                            |
| `characters/`  | The plant characters: a constructor of parts, picked by plant data   |
| `lib/`         | The package code: the character builder and the generated brand data |

## In code

Apps, websites and content install the package and bundle what they use. Nothing loads from this repo at runtime.

```sh
npm install @wearejungly/brand
```

```js
import "@wearejungly/brand/tokens.css"; // colors and type as CSS variables, light and dark
import "@wearejungly/brand/fonts.css"; // Nunito
import "@wearejungly/brand/ui.css"; // optional: buttons, chips, glass and the other UI parts
import { character, colors, ui } from "@wearejungly/brand";

el.innerHTML = character({ plant: "split", potHue: "coral", watering: "dry", size: 96 });
```

- `character()` returns an SVG string. Plant data picks the props: see [characters/](characters/). Its tile follows the theme when the page loads `tokens.css` and stays light elsewhere. `characterLayers()` returns the drawing without the `<svg>` element, to place it inside your own.
- `tokens.css` sets `--bg`, `--surface`, `--raised`, `--ink`, `--muted`, `--edge`, each hue's `--<hue>-soft` and `--<hue>-deep` (both follow the theme) and `--<hue>-light`, `-bright`, `-rim`, `-edge`, plus `--font` and `--type-<step>` for `font:`. The UI tokens (radius, space, shadows, glass, blobs) are listed in [foundations/ui/](foundations/ui/).
- `ui.css` styles the UI parts with `j-` classes, for example `<button class="j-button" data-hue="sky">`.
- Files are under `@wearejungly/brand/foundations/…` and `@wearejungly/brand/characters/…`, for example the logo at `foundations/logo/lockup-jungly.svg`.

Releases are listed in [CHANGELOG.md](CHANGELOG.md). To release, raise the version in `package.json` and the changelog in a PR, then push the tag `v<version>` from `main`: the release workflow publishes it.

## Brand book

The brand book is one HTML page with every part, color and type step, plus examples in use. It lives in `book/`, built with [Astro](https://astro.build) from the repo's own files, so it never drifts from them.

- `npm run book` checks the data and builds the page into `book/dist/`, ready to publish or deploy.
- `npm run book:dev` serves it while you work on it, restarting when a brand file changes.

## Using the files

You may use them unchanged to refer to Jungly. Everything else needs permission. See [LICENSE](LICENSE).
