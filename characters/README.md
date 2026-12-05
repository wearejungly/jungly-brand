# Plant characters

A Jungly plant character is put together from parts, like a constructor. Each slot holds one part at a time, and the plant's data picks it.

| Slot                      | Picked by                                                       |
| ------------------------- | --------------------------------------------------------------- |
| [Plant shape](plants/)    | Species, mapped by each app                                     |
| [Container](containers/)  | Growing medium (soil, water, mount, terrarium, aquarium)        |
| Pot color                 | The plant itself, so it keeps one color. Only the pot takes one |
| [Eyes and brows](faces/)  | Light, with worried brows when dry                              |
| [Mouth](faces/)           | Watering                                                        |
| [Accessory](accessories/) | Free space for whatever the moment needs, never the care state  |

Every slot has a fixed anchor point, so any part fits with any other.

Parts follow the [character style](style/) and sit on the [canvas](canvas/).

Draft. Each slot gets its own folder with its variants as the work goes on.
