# Character style

Flat color with a thin dark outline. The face line is twice as thick, so the face reads first.

![A monstera in the character style](example.svg)

All numbers are in units of the 64 × 64 character grid.

## Line

- **The outline** is ink `#2a2118`, width 0.8, with round joins and caps.
- **Only outer shapes get it**, such as leaves, pot, rim, flowers and trunk. Cuts in a leaf's edge, like a monstera's splits, are part of the outer shape, so they are ink 0.8 too.
- **Inner details get no ink.** Veins, highlights and shine stay light lines or light fills.
- **Line parts like stems** are a green line 2 on top of an ink line 3.6, so they get the same 0.8 edge.

## Face

- **Always ink**, on a part that stays bright in light and dark themes.
- **Face lines are 1.6**, twice the outline. This covers the mouth, brows, and eyes drawn as lines.
- **Eyes as dots** are filled ink circles, radius 1.5.
- **Cheeks** are pink `#ff6f9f` at 50% opacity.

## Fill

- Flat color, no gradients.
- Colors come from the Jungly palette (to be documented in `foundations/`, until then the MVP app's colors).

## Background

- No white edge around stickers. The ink outline keeps the character apart from any background, in light and dark themes.
- No text in drawings.

## Why this style

We compared three styles on one monstera. A has flat fills with no outline (the MVP), B adds an ink outline to the same fills, and C is an ink line with one accent. B reads best at small sizes, and it needs no sticker edge. C was dropped because it loses pot color, which is a slot.

![One monstera in styles A, B and C at tile, sticker and illustration sizes](compare-styles.png)

In the app's plant list, B makes each plant stand apart from its tile, and the small avatars stay clear.

![The plant list in A and B](compare-list.png)

Then we picked the line width. Outline 0.8 with face lines 1.6 makes the plants a little lighter and the face a little stronger than 0.9 with 1.5.

![Outline 0.9 with face 1.5, next to outline 0.8 with face 1.6](compare-lines.png)
