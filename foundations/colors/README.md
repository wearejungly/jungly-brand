# Colors

Warm paper, dark green ink, a deep jungle green for the brand, and bright hues that each mean one thing.

![The Jungly palette](palette.svg)

Values live in [colors.yml](colors.yml). `npm run check` fails if a text color drops below WCAG AAA, and `npm run palette` redraws the image.

## What each hue means

| Hue | Means |
|---|---|
| jungle | Brand color, healthy plants, leaves |
| sky | Water, watering |
| coral | Dry, needs care |
| sun | Too much light or heat |
| lilac | Too little light |
| pink | Flowers, cheeks |
| red | Danger only |

An action takes the color of what it does. "Watered" is sky.

## Steps

| Step | Use |
|---|---|
| soft | Tiles, chips, backgrounds |
| light | Veins, highlights |
| bright | Leaves, pots, fills |
| rim | Pot rims, darker parts |
| deep | Text, icons, buttons with white text |

Deep text passes AAA (7:1) on its own soft step and on paper. White text on deep passes too.

## Neutrals

- **Paper** is the background.
- **Sand** and **stone** are quiet surfaces and bands.
- **Edge** is for control borders (3:1 or more on paper).
- **Ink** is for text, outlines and faces.

## Pots and tiles

- Any hue can be a pot. Its tile is the same hue's soft step.
- A pot's hue must differ from the plant's main color, so a green plant never gets a jungle pot.
