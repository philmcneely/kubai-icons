# kubai-icons-style

## 0.33.2

### Patch Changes

- Redraw the line icon `check-check` larger, so it no longer looks smaller than the icons beside it: a full check in front and a shorter one after it. ([#328](https://github.com/kubai087/kubai-icons/pull/328))

## 0.33.1

### Patch Changes

- Redraw 5 line icons: the notes of `file-audio` and `file-music` have slanted oval heads and a wide flag or beam, and `file-music` is two beamed notes; `ampersand` runs in one even curve; the sockets of `puzzle` are shallower, with rounded corners; the arrow of `database-backup` is larger and turns anticlockwise like `cloud-backup`. ([#323](https://github.com/kubai087/kubai-icons/pull/323))

## 0.33.0

### Minor Changes

- Spacing now moves the separate parts of an icon closer together, not only the gaps cut round overlapping parts, so `--spacing`, `crisp` and `sharp` change many more icons. At the tightest setting a cut gap is 1.25 instead of 1.5 (at a width of 2 on the 24 grid). With flat line ends, slightly slanted lines (the feet of an A, the sides of the layers) are now cut level or upright, and the points of a Z end in line with its bars. A gap no longer leaves a thin strip of the stroke behind it, or shaves a part that already stands clear (the cloud behind a bolt, the calendar behind a clock, groups of people). Icons at the default spacing with round ends are drawn as before. The style engine is now version 0.2.0. ([#317](https://github.com/kubai087/kubai-icons/pull/317))

## 0.32.1

### Patch Changes

- Line icons drawn sharp no longer break where strokes meet (style engine 0.1.1): the beam of `scale`, the flat edge of `protractor`, the rim of `school-bell`, the fork of `forklift`, the foot of the 2 in `superscript` and about 60 others are closed, and the plus, minus and x of filled badges have arms of one length. In the round style, `protractor` and `file-pie-chart` lose a small bump at heavy strokes. ([#315](https://github.com/kubai087/kubai-icons/pull/315))

## 0.32.0

### Minor Changes

- Line icons can be drawn from round to sharp. `npx kubai-icons-style 50`, a new package with its own license, redraws the line icons a project uses (0 round, 100 sharp, or `neutral`, `crisp`, `sharp`), writes them to `src/kubai-line` and points the project's imports at it, with the same names and props; `round` puts everything back. The line icon `calendar-search` no longer has a break at its lower left corner. The arcs of `cast`, `podcast`, `radio-tower` and `antenna` are evenly spaced, and the filled `triangle-ruler` has a larger hole. The small gear of `user-cog` and `user-round-cog` is solid, with clear teeth and a hole, and the handle of `teapot` is open. ([#305](https://github.com/kubai087/kubai-icons/pull/305))
