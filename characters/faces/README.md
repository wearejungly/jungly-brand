# Faces

A face is two parts, eyes with brows and a mouth, on the face point of the [canvas](../canvas/). Variants are named by their look, so stickers and content can use any of them. The default table below picks them from the plant's state.

## Eyes and brows

| <img src="eyes/dots.svg" width="80" alt=""> | <img src="eyes/flat.svg" width="80" alt=""> | <img src="eyes/squint.svg" width="80" alt=""> | <img src="eyes/dots-worried.svg" width="80" alt=""> | <img src="eyes/flat-worried.svg" width="80" alt=""> | <img src="eyes/squint-worried.svg" width="80" alt=""> |
| ------------------------------------------- | ------------------------------------------- | --------------------------------------------- | --------------------------------------------------- | --------------------------------------------------- | ----------------------------------------------------- |
| dots                                        | flat                                        | squint                                        | dots-worried                                        | flat-worried                                        | squint-worried                                        |

## Mouths

| <img src="mouths/smile.svg" width="80" alt=""> | <img src="mouths/frown.svg" width="80" alt=""> | <img src="mouths/open.svg" width="80" alt=""> |
| ---------------------------------------------- | ---------------------------------------------- | --------------------------------------------- |
| smile                                          | frown                                          | open                                          |

Each SVG has the face point at (0, 0), so a part goes on a container by moving it to that container's face point. Cheeks come with every face, as the [style](../style/) says.

## Default table

Light picks the eyes, and watering picks the mouth. A dry plant also gets worried brows.

|                      | Watering fine | Dry                   | Just watered |
| -------------------- | ------------- | --------------------- | ------------ |
| **Light fine**       | dots, smile   | dots-worried, frown   | dots, open   |
| **Too little light** | flat, smile   | flat-worried, frown   | flat, open   |
| **Too much light**   | squint, smile | squint-worried, frown | squint, open |

The table is also in [faces.yml](faces.yml), where `npm run check` makes sure every state has a face.
