# Canvas and anchor points

Every character is drawn on one 64 × 64 grid. The container sets the anchor points, and the other parts attach to them, so any plant fits any container.

![The grid with its zones and anchor points on a pot](canvas.svg)

## Anchor points

Each container sets two points, listed in [containers](../containers/).

- **Soil** is where the plant's base attaches. Its line splits the grid into the plant zone above and the container zone below. The terrarium and the aquarium are the exceptions, since their plants grow inside the glass.
- **Face** is the middle point between the eyes, on the container front.

The accessory has a fixed box in the top right corner, from (48, 1) to (63, 16). Below 96 px no [accessory](../accessories/) shows.

## Face layout

All positions are measured from the face point.

| Part   | Position                      |
| ------ | ----------------------------- |
| Eyes   | 4 left and 4 right            |
| Brows  | 2 to 2.8 above, over the eyes |
| Mouth  | 3.5 below                     |
| Cheeks | 7.4 left and right, 3 below   |

## Layers

From back to front:

1. Plant, with its roots
2. Container, from back to front: water, soil, glass, outline
3. Face
4. Accessory

A plant part may come in front of the container only where it leaves the face clear. On the mount the whole plant comes in front, so it stands on the cut top. In the terrarium and the aquarium the face sits on the glass, in front of the plant.

## Fit

Each use crops a square around the whole drawing, with 1 unit of space on each side, so a tile shows the character centered.
