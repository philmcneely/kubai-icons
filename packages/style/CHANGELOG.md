# kubai-icons-style

## 0.35.2

### Patch Changes

- Make the hover motion of the alignment icons show which side they align to. The aligned side now stays still while the lines change length smoothly at their free ends, without a jump, a wind-up or a bounce; in `align-justify` both ends stay on the margins and a word gap opens between them. The line icons for aligning, distributing and stretching objects move the same way. ([#355](https://github.com/kubai087/kubai-icons/pull/355))

## 0.35.1

### Patch Changes

- Fix seven line icons in the sharp style: `factory-ai` keeps its size at every stroke width, `navigation` and `location-arrow` sit closer to the centre, and `factory`, `git-conflict`, `pencil-scribble` and `star-tilt` keep their inner spacing. ([#353](https://github.com/kubai087/kubai-icons/pull/353))
- Ship `THIRD-PARTY-NOTICES.txt` with every package: the copyright and permission notices of Lucide and Feather, which some line icons follow. The licenses of the packages stay the same. ([#353](https://github.com/kubai087/kubai-icons/pull/353))

## 0.35.0

### Minor Changes

- Add 35 line icons: `star-tilt`, `clock-dot`, `pencil-scribble`, `locate-2`, `pocket-compass`, `workflow-steps`, `cube-2`, `git-conflict`, `bot-visor`, `gem-emerald`, `hang-tag`, `mouse-wired`, `d-pad`, `conference-camera`, `book-spine`, `sparkle-rays`, `backspace`, `cursor-arrow`, `pin-tilt`, `aspect-ratio`, `carousel`, `carousel-vertical`, `ungroup-shapes`, `apps`, `layout-sidebar`, `layout-header`, `layout-masonry`, `shutter`, `film-play`, `camera-rotate`, `steering-wheel-2`, `id-photo`, `rubber-stamp`, `external-link-circle` and `chaise-longue`. ([#350](https://github.com/kubai087/kubai-icons/pull/350))

### Patch Changes

- Redraw five line icons: `factory` with a tapered chimney and smoke, `flask` with a wavy surface and a bubble, `navigation` and `location-arrow` with a fold down the middle, and `gamepad-directional` with wider keys that read as buttons. Refine the corners and proportions of 47 more, such as `clock`, `star`, `upload`, `download`, `map-pin`, `sun`, `pencil`, `workflow` and the `layout-*` icons, along with their badged, slashed and AI versions. ([#350](https://github.com/kubai087/kubai-icons/pull/350))

## 0.34.0

### Minor Changes

- Add 165 line icons for AI features: an object with a four-point sparkle in one corner, named `<object>-ai`, such as `file-text-ai`, `mail-ai`, `message-square-ai`, `mic-ai`, `terminal-ai` and `workflow-ai`. They cover writing, pictures, sound and film, chat, knowledge, development, data and daily life. See them all at https://icons.kubai.design/icons/ by searching for "ai". ([#337](https://github.com/kubai087/kubai-icons/pull/337))

### Patch Changes

- Even out the visual size and centring of 692 layered icons: slim, slanted and pointed objects are larger, a few oversized ones are smaller, and off-centre ones are moved to the middle, with content lines at the same width. 41 of them, such as `pencil`, `thermometer`, `git-commit` and `wifi`, also have a wider or bolder drawing. ([#337](https://github.com/kubai087/kubai-icons/pull/337))
  
  Clean up the hover motion of 30 layered icons, such as `screwdriver`, `syringe`, `cooler`, `school` and `turntable`: parts no longer overlap, come loose or leave slivers behind. The letter in `mail-open` and the ballot in `vote` are now white, like the paper in `mail` and `inbox`.
- Redraw the line icon `check-check` larger, so it no longer looks smaller than the icons beside it: a full check in front and a shorter one after it. ([#328](https://github.com/kubai087/kubai-icons/pull/328))
- Redraw about 70 line icons for even spacing, size and inner space. The letters and figures of `heading-1` to `heading-6`, `case-upper`, `case-sensitive`, `letters`, `spell-check` and others follow the proportions of a geometric rounded typeface, and the bar of the letter A reaches both legs; `italic`, `strikethrough`, `quote` and `section` are redrawn. `hand`, `pointer`, `hand-tap` and `hand-grab` have square palms with a level base and a thumb as wide as the fingers; `boxing-glove` is one outline and `brush-cleaning` has a square head. Narrow parts such as the plates of `dumbbell` and the straps of `wristwatch` are more open inside. The arrow of `screen-share` and the cross of `screen-share-off` reach the corner of the screen's frame. The marks inside `charger`, `smartphone-charging`, `two-factor` and `cpu` are larger, and so are `speaker`, `undo` and `redo`. ([#337](https://github.com/kubai087/kubai-icons/pull/337))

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
