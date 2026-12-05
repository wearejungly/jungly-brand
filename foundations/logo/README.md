# Logo

One symbol for both apps, with a wordmark per market: Jungly for the global app, Жунгли for Russia.

![Jungly logo](lockup-jungly.svg)

![Жунгли logo](lockup-jungly-ru.svg)

## Parts

- **Symbol:** the heart plant in a coral pot, smiling, on a coral light tile. It is a character built from the [character parts](../../characters/), so it follows their style.
- **Wordmark:** the name in Nunito 900, capitalized, tracked in by 2%. The letters are outlined, so the files don't need the font.
- **Lockup:** the symbol, then the wordmark. The gap is a quarter of the symbol, and the wordmark's capitals are centered on it.

All files are drawn by `npm run logo` from the character parts, the palette and the font files. Don't edit them by hand.

| File                                        | Use                                                               |
| ------------------------------------------- | ----------------------------------------------------------------- |
| `lockup-jungly.svg`, `lockup-jungly-ru.svg` | the default, on light backgrounds                                 |
| `lockup-*-dark.svg`                         | on dark backgrounds                                               |
| `symbol.svg`                                | where the name is already nearby: avatars, favicons, small spaces |
| `app-icon.svg`                              | app stores, which round the corners themselves                    |
| `symbol-plain.svg`                          | the character alone, without its tile                             |
| `wordmark-*.svg`                            | the name alone, where the symbol is already shown                 |

## Rules

- Use the wordmark for the market: Jungly everywhere except Russia, Жунгли in Russia. Never both side by side.
- Keep clear space around the logo of at least a quarter of the symbol's height on every side.
- Smallest sizes: the symbol 24 px, the lockup 32 px tall.
- Backgrounds: paper, surface, sand and stone in light; night and surface in dark. Not on coral or pink, where the tile disappears, and not on busy photos.
- The wordmark is lettering, not part of a drawing, so the no-text rule for characters doesn't apply to it. The symbol itself stays free of text.

## Don't

- Recolor, stretch, rotate or outline any part.
- Change the plant, the pot or the face, or add an accessory.
- Set the name in another font or retype it in Nunito instead of using the files.
- Change the gap or the size ratio between the symbol and the wordmark.
