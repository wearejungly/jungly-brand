# Type

Jungly sets all text in Nunito, a rounded typeface that matches the characters and covers Latin and Cyrillic.

## Typeface

- **Nunito**, weights 500 to 900, in [fonts/](fonts/) as two files split by alphabet: `nunito-latin.woff2` and `nunito-cyrillic.woff2`.
- If it doesn't load, the system's rounded font comes next. The full fallback list is in [type.yml](type.yml).
- Body text is 600, bold in running text is 800, headings are 900.

The font files are under the [SIL Open Font License](fonts/OFL.txt), not this repo's LICENSE.

## Loading

Use [fonts.css](fonts.css), generated from the `files` in [type.yml](type.yml). Each file holds one alphabet, so each needs its own `unicode-range`. Without the ranges, the file declared last covers all text and the other alphabet falls back to a system font.

## Scale

| Step    | Size             | Weight | Line height | Use                               |
| ------- | ---------------- | ------ | ----------- | --------------------------------- |
| display | 2rem (34 px)     | 900    | 1.1         | One big title per screen          |
| title   | 1.412rem (24 px) | 900    | 1.2         | Screen and card titles            |
| heading | 1.176rem (20 px) | 900    | 1.25        | Section headings                  |
| body    | 1rem (17 px)     | 600    | 1.5         | Running text                      |
| label   | 0.941rem (16 px) | 800    | 1.3         | Buttons, chips, tabs              |
| small   | 0.882rem (15 px) | 600    | 1.45        | Secondary text, the smallest size |

Sizes are in rem, so all text follows the reader's text size setting. 1rem is 17 px by default, the iOS body size. The scale is also in [type.yml](type.yml).

## Rules

- Nothing is smaller than small.
- Keep lines of running text to about 70 characters.
- Display gets letter spacing of -0.01em (`tracking` in type.yml). Other steps keep the font's own spacing.
- No text in all caps.
- Secondary text uses the muted color from the [palette](../colors/). It passes AAA on every surface except stone, so on stone use ink.
- A number and its unit stay on one line, joined by a no-break space (3 cm, 20 °C).
- Russian and English use the same scale.
