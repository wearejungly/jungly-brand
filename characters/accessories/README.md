# Accessories

An accessory shows one care state at a time, in the accessory box at the top right of the [canvas](../canvas/), from (48, 1) to (63, 16). Variants are named by their look, so stickers and content can use any of them. The default table below picks one from the plant's care state.

| <img src="moon-stars.svg" width="64" alt=""> | <img src="greenhouse.svg" width="64" alt=""> | <img src="trowel.svg" width="64" alt=""> | <img src="bottle.svg" width="64" alt=""> | <img src="hanging-lamp.svg" width="64" alt=""> |
|---|---|---|---|---|
| moon-stars | greenhouse | trowel | bottle | hanging-lamp |

Each SVG is the 15 × 15 box, so it goes on the character by moving it to (48, 1). It is the top layer, in front of the plant.

## Default table

When several care states apply, the first one in this order wins.

| Order | Care state | Accessory |
|---|---|---|
| 1 | Resting season | moon-stars |
| 2 | In a greenhouse cover | greenhouse |
| 3 | Settling after repotting | trowel |
| 4 | Time to feed | bottle |
| 5 | Under a grow lamp | hanging-lamp |

The table is also in [accessories.yml](accessories.yml).

## Size

Below 96 px the box is too small to read, so characters smaller than that show no accessory.
