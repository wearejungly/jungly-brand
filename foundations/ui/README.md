# UI

Playful and calm: a cream ground with three soft blobs, frosted glass on what floats, chunky buttons you press into a floor, flat chips, and the plant's words in a green bubble. Text keeps AAA contrast on all of it.

Values live in [ui.yml](ui.yml) and become CSS variables in `tokens.css`. The parts are in [ui.css](ui.css), plain CSS classes for any framework. `npm run check` fails if text on glass or on a blob drops below AAA.

## Ground

- The page is paper with three soft blobs: sun at the top right, jungle on the right, sky at the bottom left (`.j-blobs`).
- The blobs are pale enough for plain text on top. In the dark theme they turn into each hue's dark soft.

## Layers

- Long lists are solid surface cards with the quiet soft shadow (`.j-card`), so photos stand out and scrolling stays smooth.
- Floating layers (tab bars, sheets) are frosted glass with the float shadow (`.j-glass.j-float`). A few cards that sit on the ground can be glass too (`.j-card.j-glass`).
- Glass is for what sits on an interesting background: the ground with its blobs, a picture or a photo. A button on the ground can be glass (`.j-button.j-glass`), and so can a chip that tells on a picture (`.j-chip.j-glass`).
- Glass is opaque enough for AAA text over anything, even a black or white photo. It turns solid for people who turn off transparency.

## Shape and space

- One big radius for cards (`--radius-card`), a smaller one for bubbles, a small one for fields (`--radius-field`), and round pills for buttons and chips.
- Generous space, so each card and control reads on its own: `--space-cards` between cards, `--space-card` inside one, `--space-buttons` between buttons, `--space-chips` between chips, `--space-rows` between rows, `--space-section` above a section heading.
- Anything tapped is at least `--target` (44 px) in both directions.

## What a part looks like says what it does

| Look                            | What it does               | Part                        |
| ------------------------------- | -------------------------- | --------------------------- |
| raised, on a floor              | does something when tapped | button (`.j-button`)        |
| flat, a border in its own color | a choice, or opens a tip   | chip you tap (`.j-chip`)    |
| flat, a soft fill and no border | only tells                 | chip that tells (`.j-chip`) |
| underlined text                 | a small step aside         | link (`.j-link`)            |

Buttons and chips come as text, an icon and text, or an icon only. An icon only is round (`.j-round`) and has its name in `aria-label`. A link always has words.

## Buttons

- A button is chunky: a light fill, a darker edge and a floor of the same edge under it. Pressed, it drops onto its floor (`.j-button`).
- A common action is sand with the neutral edge. Any other takes the hue of what it does (`data-hue="sky"` for watering), with ink text in both themes. Danger is red.
- Labels are one or two words on one line. A row of buttons wraps instead of breaking a label.
- A button that doesn't apply now stays in place, greyed out (`disabled`).
- An icon-only button is a circle as tall as a button: close, back, settings, add.
- A glass button (`.j-button.j-glass`) sits on the ground and lets the blobs show through its fill, blurred. It keeps its edge and floor, and its text keeps AAA over the paper and every blob.

## The plant's words

- What a plant says sits in a chat bubble in its tile color, its one small corner toward the plant, with a big quote mark in its pot color, outlined like the character (`.j-quote`). `data-hue` gives the plant's hue; without it the bubble is green.
- The text is ink, italic and regular weight: the plant's voice, quieter than the screen's labels. No border and no shadow.
- The bubble is only for the plant's own words, never for anything people edit.

## Chips

- A chip is flat. On a `button`, a link, a `label` or a checkbox, radio or switch role, it has a border in its own color and the full tap target. Anywhere else it only tells: a soft fill, no border and smaller.
- A chip takes the hue of what it means (`data-hue`), the same wherever that meaning shows: on the plant card, on a picture, in a filter.
- A chosen chip fills with its color, so the choice shows without color too. Chips never use a dropdown: all options show at once.
- On a picture or a photo, a chip that tells is glass (`.j-chip.j-glass`): near-white with its color on the icon and text, a thin rim and a soft shadow. It has no blur, since a grid holds dozens.
- Where a meaning matters for safety, shape tells it too, not only color.

## Links

- A link is underlined ink text with the full tap height (`.j-link`), on an `a` or a `button`: help, Later, Show more. It never does the screen's main thing: that is a button.
- An icon before the words is fine when it helps; the words are always there.
- Links stay ink in every hue, so they never read as a choice or a state.
- A link inside a sentence (`.j-link.j-inline`) stays in the line, in the sentence's type, with no extra height.

## Fields and hints

| Part  | What it is                                      | Class      |
| ----- | ----------------------------------------------- | ---------- |
| field | where people type or pick from a list           | `.j-field` |
| label | a field's name, or the name of a group of chips | `.j-label` |
| hint  | a short muted line under what it explains       | `.j-hint`  |

- A field is as tall as a button, so a field and its button line up in a row. Put `.j-field` on the `input`, `select` or `textarea`, or on a box around an icon and an input, like a search.
- Every field has a label above it, never only a placeholder. A field in a row with its own add button may keep the label for screen readers only.
- A hint says why something is the way it is or what happens next, in one or two short sentences. Link it to its field or group with `aria-describedby`.
- A hint sits right under what it explains: as close to its field as the label is. Elsewhere its layout sets the space around it.
- Placeholders and hints are muted, with AAA contrast like all text.
