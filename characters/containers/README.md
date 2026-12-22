# Containers

The growing medium picks the container. Five containers cover every medium, and each sets the soil and face points on the [canvas](../canvas/).

|                                             | Container | Media                    | Soil     | Face     | Plant scale |
| ------------------------------------------- | --------- | ------------------------ | -------- | -------- | ----------- |
| <img src="pot.svg" width="96" alt="">       | Pot       | Soil and every loose mix | (32, 44) | (32, 51) | 1           |
| <img src="jar.svg" width="96" alt="">       | Jar       | Water                    | (32, 30) | (32, 47) | 0.67        |
| <img src="mount.svg" width="96" alt="">     | Mount     | Mount                    | (32, 31) | (32, 44) | 0.7         |
| <img src="terrarium.svg" width="96" alt=""> | Terrarium | Closed terrarium         | (32, 53) | (32, 37) | 0.65        |
| <img src="aquarium.svg" width="96" alt="">  | Aquarium  | Aquarium                 | (32, 54) | (32, 45) | 1           |

Points, scales and the full list of media are in [containers.yml](containers.yml).

## Plant scale

Plants are drawn for the pot, at scale 1. On other containers the plant's [base point](../plants/#base-point) sits on the soil point and the plant is scaled around it, so its top stays inside the grid.

## Colors

Hues come from the [palette](../../foundations/colors/).

- **Pot** takes its hue from the pot color slot, with the bright step for the body and the rim step for the rim. The drawing shows coral.
- **Mount** uses earth bright for the side and earth light for the cut top.
- **Glass** in the jar, the terrarium and the aquarium is sky soft at 30%. It covers the whole inside, in front of the plant, the water and the soil.
- **Water** is sky bright at 55%, so roots and stems show through.
- **Soil** in the terrarium and the aquarium is earth light, with an ink line on top.
- The jar and the aquarium are open at the top, with no line across it.

Only the pot takes a pot color.

## Tiles

The tile behind the character is the soft step of one hue, or its dark soft in the dark theme.

| Container                | Tile                      |
| ------------------------ | ------------------------- |
| Pot                      | The pot color's soft step |
| Jar, terrarium, aquarium | Sky soft                  |
| Mount                    | Earth soft                |

The tile hue is also in [containers.yml](containers.yml).

## Plant and face

- On the **pot**, the plant sits behind the rim.
- On the **mount**, the plant is drawn in front of the mount, so its base sits in the middle of the cut top.
- In the **jar**, the plant stands in the water. Its stem runs down the middle as one line to y 52, and three short roots in earth light spread from there, 6 units long.
- In the **terrarium**, the plant grows on the soil inside, and the face sits on the glass in front of it.
- In the **aquarium**, the plant grows from the soil through the water, and it may grow out above the tank. The face sits on the glass in front of it.
