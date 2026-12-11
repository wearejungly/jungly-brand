# Character style

Flat color with a thin dark outline. The face line is twice as thick, so the face reads first.

![A monstera in the character style](example.svg)

All numbers are in units of the 64 × 64 character grid.

## Line

- **The outline** is ink, width 0.8, with round joins and caps.
- **Only outer shapes get it**, such as leaves, pot, rim, flowers and trunk. Cuts in a leaf's edge, like a monstera's splits, are part of the outer shape, so they are ink 0.8 too.
- **Inner details get no ink.** Veins, highlights and shine stay light lines or light fills.
- **Soil seen through glass is its own shape**, so its top edge is ink 0.8.
- **Line parts like stems** are a green line 2 on top of an ink line 3.6, so they get the same 0.8 edge.

## Face

- **Always ink**, on a part that stays bright in light and dark themes.
- **Face lines are 1.6**, twice the outline. This covers the mouth, brows, and eyes drawn as lines.
- **Eyes as dots** are filled ink circles, radius 1.5.
- **Cheeks** are pink rim at 50% opacity. On a pink pot they are pink deep at 50%, so they still show.

## Fill

- Flat color, no gradients.
- Glass and water are the only see-through fills. Their values are in [containers](../containers/).
- Colors come from the [Jungly palette](../../foundations/colors/). Leaves are jungle bright and rim.

## Background

- No white edge around stickers. The ink outline keeps the character apart from light backgrounds. On a dark one, ink barely shows, so the tile or the colors carry the shape.
- Characters keep the same colors in both themes. Only the tile behind them changes.
- No text in drawings.
