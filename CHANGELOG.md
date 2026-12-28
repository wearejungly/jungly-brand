# Changelog

Changes to the `@wearejungly/brand` package. Versions follow [semver](https://semver.org): removing or renaming a token, part or export is a major change.

## 1.13.0

- New plant shape `anthurium` (two red heart-shaped flowers with a yellow spike each, over two heart-shaped leaves), for _Anthurium_.
- New plant shape `echeveria` (a round rosette of wide green leaves with short tips), for _Echeveria_.
- `coleus` is redrawn: three pointed oval red leaves with green edges.

## 1.12.0

- New plant shape `zz-plant` (three thick stems with pairs of small pointed oval leaves and one leaf at each tip), for _Zamioculcas zamiifolia_.
- New plant shape `money-tree` (two trunks twisted into a braid, each ending in a hand of five big pointed oval leaves), for _Pachira_.

## 1.11.0

- New plant shape `spruce` (a small dense cone of three green tiers with scalloped edges and light needle marks), for _Picea glauca_ 'Conica'.

## 1.10.0

- New plant shape `ribbon-plant` (a star of five long pointed green leaves with cream edges on top of a bare stem), for _Dracaena sanderiana_, also sold as lucky bamboo.

## 1.9.0

- New plant shape `calla` (one big pink funnel-shaped flower with a yellow spike inside, and two broad pointed leaves), for _Zantedeschia_.

## 1.8.0

- New plant shape `cryptanthus` (a low star of narrow pointed pink leaves, each with a green stripe down the middle), for _Cryptanthus_.

## 1.7.0

- New plant shape `poinsettia` (a big star of pointed red bracts with small yellow flowers in the middle and green leaves between them), for _Euphorbia pulcherrima_.

## 1.6.0

- New plant shape `rubber-plant` (two big oval leaves on a straight stem, with a red new leaf on top), for _Ficus elastica_.

## 1.5.0

- Each plant has a base point, `BRAND.plants[…].base`, the point where it meets what it grows in. On the mount plants now stand in the middle of the cut top, in the terrarium and the aquarium they touch the soil, and in the jar they join the stem. Plants in a pot don't move.
- New accessories `bottle` (fertilizer), `scissors` (pruning), `magnifier` (a closer look), `spot` (keep it in one place) and `idea` (a tip).

## 1.4.0

- New plant shapes `amaryllis` (a tall bare stalk with big round flowers on top) and `holiday-cactus` (chains of flat oval segments arching over the pot, with pink flowers at the tips), for Christmas cactus and its relatives.

## 1.3.0

- `.j-quote` looks new: no border, a chat bubble in the plant's tile color with one small corner toward the plant, and a big quote mark in its pot color, outlined like the characters, in place of the tail. The text is italic and regular weight. `data-hue` gives the plant's hue; without it the bubble stays green.
- `data-hue` also sets `--hue-bright`, a hue's pot color. New token `--quote-mark`, the quote mark's color without a hue. `.j-quote` no longer uses `--quote-edge`.

## 1.2.0

- New `.j-button.j-glass`: a button on the ground lets the blobs show through its fill, blurred, and keeps its edge and floor. New tokens `--glass-fill-light` and `--glass-fill-dark` say how much of the fill shows.
- New `.j-chip.j-glass`: a chip that tells on a picture or a photo, near-white glass with its color on the icon and text. New token `--glass-chip`.

## 1.1.0

- New `.j-link`: underlined ink text with the full tap height, for a small step aside (help, later, more), on an `a` or a `button`. With `.j-inline` it sits inside a sentence, in its type, with no extra height.

## 1.0.0

How a part looks now says what it does: a button is raised, a chip you can tap is flat with a border, a chip that only tells is flat without one.

- Removed `.j-tag` and `.j-badge`: use `.j-chip`. On a `span` it only tells (a soft fill, no border, smaller); on a `button`, link, `label` or a checkbox, radio or switch role it is a choice with a border in its own color.
- New `.j-round` for an icon only: a round button as tall as a button (`.j-button.j-round`), or a round chip.
- A chip's border is its own color instead of the neutral edge. A chosen chip with `data-hue` fills with that hue instead of ink.
- Round icon buttons are chunky buttons now, not glass.
- Removed `--glass-photo` and `glass.photo`: only badges used them.

## 0.5.0

- New parts in `ui.css`: text fields (`.j-field`), labels (`.j-label`) and hints (`.j-hint`). Focus rings on fields are 3px ink, like the other parts.
- New `--radius-field` token.

## 0.4.0

- New UI foundations in `foundations/ui/`: radius, space, shadows, glass, the blobs behind the page and the plant's quote bubble, as CSS variables in `tokens.css`.
- New `ui.css` (`@wearejungly/brand/ui.css`) with plain CSS parts: chunky buttons, cards, glass, the quote, tags, badges and chips. `data-hue` picks a part's hue.
- Each hue has a new `edge` step (`--<hue>-edge`) for button edges and floors.
- Buttons are a hue's light step with ink text, instead of deep with white text.

## 0.3.0

- The neutrals are warmer: cream paper, brown ink, beige sand and stone, and a plum night in the dark theme. Each hue's dark soft step is re-picked for the plum night. Character outlines, faces and the logo use the new ink. Token names are the same.

## 0.2.0

- The Жунгли logo files are renamed from `*-zhungli*.svg` to `*-jungly-ru*.svg` (`lockup-jungly-ru.svg`, `lockup-jungly-ru-dark.svg`, `wordmark-jungly-ru.svg`, `wordmark-jungly-ru-dark.svg`). The drawings are the same. Imports of the old paths break.

## 0.1.1

- The npm page links to the repository, its issues and keywords.

## 0.1.0

- First release: `character()` and `characterLayers()`, the brand data as `BRAND`, `colors` and `type`, `tokens.css`, `fonts.css`, and the brand's SVG, YAML and font files.
