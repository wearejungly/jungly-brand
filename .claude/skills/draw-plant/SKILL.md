---
name: draw-plant
description: Draw a new plant shape for the Jungly character library in characters/plants/, or redraw one. Use when a species needs a shape the library doesn't have, or when a shape doesn't read as its plant.
---

# Draw a plant shape

Plant shapes are drawn by hand, one SVG each, and listed in `characters/plants/plants.yml`. Apps map their species to a shape. Follow these steps for every new or redrawn shape.

## 1. Check the library first

Render the existing shapes on the pot at list size. A new shape is worth adding only if none of them reads as the plant.

## 2. Find a reference

- Use a photo of the houseplant species, not the genus. A genus photo often shows a wild or rare species.
- Good sources are the species' Wikidata image (P18, on Wikimedia Commons) and POWO.
- Photos are references only. Never commit them to this repo or any public place.

## 3. Name what makes it this plant

Write down 2 or 3 features that set it apart from the shapes next to it in the library: the leaf shape, how the leaves sit, one pattern. Draw those faithfully. Simplify everything else.

## 4. Draw

**Grid.** 64 × 64. The plant's base is at (32, 44), the pot's soil point, or a little higher behind the rim. Draw for the pot at scale 1; other containers scale the plant (see [containers](../../../characters/containers/)). Keep the plant inside the grid. Parts may hang over the pot's sides, but never into the face area, x 22 to 42 and y 46 to 58.

**Few, big pieces.**

- 3 to 5 main leaves or parts.
- A pattern is 2 or 3 marks per leaf at most.
- Overlap leaves unevenly and vary their angles and sizes. Avoid mirror symmetry and even spacing: they make a plant look generated.

**Leaf proportions.** Width as a share of length.

| Leaf   | Width | Notes                         |
| ------ | ----- | ----------------------------- |
| Oval   | 0.38  |                               |
| Round  | 0.5   |                               |
| Heart  | 0.46  | two lobes at the base         |
| Arrow  | 0.42  | two pointed lobes at the back |
| Split  | 0.5   | cuts from the edge            |
| Strap  | 0.13  | long, blunt tip               |
| Sword  | 0.15  | long, sharp tip               |
| Fleshy | 0.34  | thick, pointed                |

**Pairings that don't work.** Wide leaves standing up in a tight fan read as a blob. Strap or sword leaves in a round tree crown read as sparks.

**Line**, as in the [character style](../../../characters/style/).

- Outer shapes get ink, width 0.8, round joins. Splits and cuts are ink 0.8 too.
- Veins and highlights are jungle light, width 1.2, with no ink.
- Stems are jungle rim, width 2, on ink, width 3.6.

**Colors**, from the [palette](../../../foundations/colors/).

- Leaves are jungle bright and jungle rim. Use the darker one for leaves further back.
- Light marks are jungle light.
- Colored leaves use a bright step: pink, coral, sun or lilac. Poinsettia's are red; elsewhere red means danger.
- Flowers are pink or sun. Trunks are earth bright.

**Layers.** The whole shape sits behind the container, so parts that hang down go beside the pot, not over it. List the parts back to front.

Every SVG starts with the copyright header and has a `<title>`. No text in the drawing.

## 5. Check

- Render the shape on the pot with the default face, at full size and at 56 px, next to the rest of the library.
- At 56 px it must still read as its plant.
- It must look like part of the set: the same line, the same weight, about the same amount of detail.
- Add it to `plants.yml` with a `look` line. If the drawing doesn't end at (32, 44), add its [base point](../../../characters/plants/README.md#base-point) as `base`.
- Render it on the mount, in the jar, in the terrarium and in the aquarium. It must stand in the middle of the cut top, join the jar's stem and touch the soil.
- Run `npm run generate`, then `npm run check`.
