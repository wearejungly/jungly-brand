# Colors

Warm cream paper, dark brown ink, a deep jungle green for the brand, and bright hues that each mean one thing in chips, icons and buttons. Every text color passes WCAG AAA.

![The Jungly palette](palette.svg)

Values live in [colors.yml](colors.yml). `npm run palette` redraws the image. `npm run check` fails if a text color drops below WCAG AAA or the image is out of date.

## What each hue means

In chips, icons and buttons, each hue means one thing. The meanings are in [colors.yml](colors.yml) and on the image above. An action takes the color of what it does, so "Watered" is sky.

## Steps

| Step   | Use                             |
| ------ | ------------------------------- |
| soft   | Tiles, backgrounds              |
| light  | Veins, highlights, button fills |
| bright | Leaves, pots, fills             |
| rim    | Pot rims, darker parts          |
| edge   | Button edges and floors         |
| deep   | Text, icons, chips              |

Deep text passes AAA (7:1) on its own soft step and on paper. White text on deep passes too. Ink passes AAA on light, so buttons use ink text. Edge is 3:1 or more on paper, surface and sand. The dark theme has its own soft and deep, below.

## Neutrals

- **Paper** is the background, **surface** is cards and sheets on it.
- **Sand** and **stone** are quiet surfaces and bands.
- **Edge** is for control borders (3:1 or more on paper).
- **Muted** is for secondary text. It passes AAA on paper, surface, sand and stone.
- **Ink** is for text, outlines and faces.

## Dark theme

The dark theme keeps every hue and swaps only what sits behind and on top of text. Its ground is plum, not black.

- **Night** is the page, **surface** and **raised** are cards and sheets on it.
- **Text** is for text and icons, **muted** for secondary text, **edge** for control borders (3:1 or more on night). Text and muted pass AAA on night, surface and raised.
- Each hue has a **dark soft** for tiles and a **dark deep** for text and chips. Dark deep passes AAA on dark soft, night, surface and raised.
- Light, bright, rim and edge stay the same, so characters and buttons look the same in both themes.

## Pots and tiles

- Any hue except red and earth can be a pot. Its tile is the same hue's soft step. Other containers have fixed tiles, listed in [containers](../../characters/containers/).
- Pot colors are decoration and carry no meaning.
- A pot's hue must differ from the plant's main color, so a green plant never gets a jungle pot.
