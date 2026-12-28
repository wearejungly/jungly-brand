# Plant shapes

The plant slot holds one shape per plant, drawn by hand in the [character style](../style/). Each app maps its species to a shape. The list with what each shape shows is in [plants.yml](plants.yml).

|                                                                    |                                                                |                                                                |                                                            |                                                              |
| ------------------------------------------------------------------ | -------------------------------------------------------------- | -------------------------------------------------------------- | ---------------------------------------------------------- | ------------------------------------------------------------ |
| <img src="leafy.svg" width="96" alt=""><br>leafy                   | <img src="trailing.svg" width="96" alt=""><br>trailing         | <img src="split.svg" width="96" alt=""><br>split               | <img src="heart.svg" width="96" alt=""><br>heart           | <img src="arrow.svg" width="96" alt=""><br>arrow             |
| <img src="upright.svg" width="96" alt=""><br>upright               | <img src="tree.svg" width="96" alt=""><br>tree                 | <img src="palm.svg" width="96" alt=""><br>palm                 | <img src="prayer.svg" width="96" alt=""><br>prayer         | <img src="coleus.svg" width="96" alt=""><br>coleus           |
| <img src="succulent.svg" width="96" alt=""><br>succulent           | <img src="cactus.svg" width="96" alt=""><br>cactus             | <img src="orchid.svg" width="96" alt=""><br>orchid             | <img src="flowering.svg" width="96" alt=""><br>flowering   | <img src="herbs.svg" width="96" alt=""><br>herbs             |
| <img src="flytrap.svg" width="96" alt=""><br>flytrap               | <img src="sundew.svg" width="96" alt=""><br>sundew             | <img src="pitcher.svg" width="96" alt=""><br>pitcher           | <img src="sprout.svg" width="96" alt=""><br>sprout         | <img src="dracaena.svg" width="96" alt=""><br>dracaena       |
| <img src="holiday-cactus.svg" width="96" alt=""><br>holiday-cactus | <img src="amaryllis.svg" width="96" alt=""><br>amaryllis       | <img src="rubber-plant.svg" width="96" alt=""><br>rubber-plant | <img src="poinsettia.svg" width="96" alt=""><br>poinsettia | <img src="cryptanthus.svg" width="96" alt=""><br>cryptanthus |
| <img src="calla.svg" width="96" alt=""><br>calla                   | <img src="ribbon-plant.svg" width="96" alt=""><br>ribbon-plant | <img src="spruce.svg" width="96" alt=""><br>spruce             | <img src="zz-plant.svg" width="96" alt=""><br>zz-plant     | <img src="money-tree.svg" width="96" alt=""><br>money-tree   |
| <img src="anthurium.svg" width="96" alt=""><br>anthurium           | <img src="echeveria.svg" width="96" alt=""><br>echeveria       |                                                                |                                                            |                                                              |

Each shape is drawn for the pot at scale 1. [Containers](../containers/) set the scale for the others.

New shapes follow the drawing rules in the [draw-plant skill](../../.claude/skills/draw-plant/SKILL.md).

## Base point

The base point is where the plant meets what it grows in. It sits on the container's soil point, so the plant stands in the middle of the mount's cut top and on the soil under glass. It is (32, 44) unless `base` in [plants.yml](plants.yml) says otherwise.

- One stem or trunk, or several from one spot: the point where it ends.
- Leaves with no stem that meet in one spot: that spot.
- Leaves that don't meet: between the lowest and the highest leaf bottom, so the plant sits around the point.

In the pot the rim hides the base, so every plant stays where it is drawn.
