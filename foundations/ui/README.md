# UI

Playful and calm: a cream ground with three soft blobs, frosted glass on what floats, chunky buttons you press into a floor, and the plant's words in a green bubble. Text keeps AAA contrast on all of it.

Values live in [ui.yml](ui.yml) and become CSS variables in `tokens.css`. The parts are in [ui.css](ui.css), plain CSS classes for any framework. `npm run check` fails if text on glass or on a blob drops below AAA.

## Ground

- The page is paper with three soft blobs: sun at the top right, jungle on the right, sky at the bottom left (`.j-blobs`).
- The blobs are pale enough for plain text on top. In the dark theme they turn into each hue's dark soft.

## Layers

- Long lists are solid surface cards with the quiet soft shadow (`.j-card`), so photos stand out and scrolling stays smooth.
- Floating layers (tab bars, round icon buttons, sheets) are frosted glass with the float shadow (`.j-glass.j-float`). A few cards that sit on the ground can be glass too (`.j-card.j-glass`).
- Glass is opaque enough for AAA text over anything, even a black or white photo. It turns solid for people who turn off transparency.

## Shape and space

- One big radius for cards (`--radius-card`), a smaller one for bubbles, and round pills for buttons, tags and chips.
- Generous space, so each card and control reads on its own: `--space-cards` between cards, `--space-card` inside one, `--space-buttons` between buttons, `--space-chips` between chips, `--space-rows` between rows, `--space-section` above a section heading.
- Anything tapped is at least `--target` (44 px) in both directions.

## Buttons

- A button is chunky: a light fill, a darker edge and a floor of the same edge under it. Pressed, it drops onto its floor (`.j-button`).
- A common action is sand with the neutral edge. Any other takes the hue of what it does (`data-hue="sky"` for watering), with ink text in both themes. Danger is red.
- Labels are one or two words on one line. A row of buttons wraps instead of breaking a label.
- A button that doesn't apply now stays in place, greyed out (`disabled`).

## The plant's words

- What a plant says sits in a green bubble with a tail toward the plant (`.j-quote`).
- The bubble is only for the plant's own words, never for anything people edit.

## Tags, badges, chips

| Part  | What it is                                   | Class      |
| ----- | -------------------------------------------- | ---------- |
| tag   | an icon and a word about the plant           | `.j-tag`   |
| badge | an icon only, in a glass circle on a picture | `.j-badge` |
| chip  | a choice you press                           | `.j-chip`  |

- Each kind of tag takes the hue of what it means, the same on its tag, badge and filter chip. Tags are white with the hue on the word, the icon and the border.
- A chosen chip turns ink, so the choice shows without color. Chips never use a dropdown: all options show at once.
- Where a meaning matters for safety, shape tells it too, not only color.
