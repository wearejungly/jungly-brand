# Canvas and anchor points

Every character is drawn on one 64 × 64 grid. The container sets the anchor points, and the other parts attach to them, so any plant fits any container.

![The grid with its zones and anchor points on a pot](canvas.svg)

## Anchor points

Each container sets two points, listed in [containers](../containers/).

- **Soil** is where the plant's base attaches. Its line splits the grid into the plant zone above and the container zone below.
- **Face** is the middle point between the eyes, on the container front.

The accessory has a fixed box in the top right corner, from (48, 1) to (63, 16), outside the plant.

## Face layout

All positions are measured from the face point.

| Part | Position |
|---|---|
| Eyes | 4 left and 4 right |
| Brows | 2.5 above |
| Mouth | 3.5 below |
| Cheeks | 7.4 left and right, 3 below |

## Layers

From back to front:

1. Plant
2. Container
3. Roots seen through glass, in a lighter tone
4. Face
5. Accessory

A plant part may come in front of the container only where it leaves the face clear.

## Fit

Each use crops a square around the whole drawing, with 1 unit of space on each side, so a tile shows the character centered.
