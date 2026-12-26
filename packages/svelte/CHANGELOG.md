# kubai-icons-svelte

## 0.35.2

### Patch Changes

- Make the hover motion of the alignment icons show which side they align to. The aligned side now stays still while the lines change length smoothly at their free ends, without a jump, a wind-up or a bounce; in `align-justify` both ends stay on the margins and a word gap opens between them. The line icons for aligning, distributing and stretching objects move the same way. ([#355](https://github.com/kubai087/kubai-icons/pull/355))
- Updated dependencies:
  - kubai-icons@0.35.2

## 0.35.1

### Patch Changes

- Ship `THIRD-PARTY-NOTICES.txt` with every package: the copyright and permission notices of Lucide and Feather, which some line icons follow. The licenses of the packages stay the same. ([#353](https://github.com/kubai087/kubai-icons/pull/353))
- Updated dependencies:
  - kubai-icons@0.35.1

## 0.35.0

### Minor Changes

- Add 35 line icons: `star-tilt`, `clock-dot`, `pencil-scribble`, `locate-2`, `pocket-compass`, `workflow-steps`, `cube-2`, `git-conflict`, `bot-visor`, `gem-emerald`, `hang-tag`, `mouse-wired`, `d-pad`, `conference-camera`, `book-spine`, `sparkle-rays`, `backspace`, `cursor-arrow`, `pin-tilt`, `aspect-ratio`, `carousel`, `carousel-vertical`, `ungroup-shapes`, `apps`, `layout-sidebar`, `layout-header`, `layout-masonry`, `shutter`, `film-play`, `camera-rotate`, `steering-wheel-2`, `id-photo`, `rubber-stamp`, `external-link-circle` and `chaise-longue`. ([#350](https://github.com/kubai087/kubai-icons/pull/350))
- Add 7 icon categories: Clothing & Beauty, Power & Connectivity, Music & Audio, Animals, Kitchen, Buildings, and Games & Toys. Icons move to them from the larger categories, so an icon's `category` may differ from the last release, and Sports & Games is now Sports. Icon names and imports stay the same. ([#344](https://github.com/kubai087/kubai-icons/pull/344))

### Patch Changes

- Redraw five line icons: `factory` with a tapered chimney and smoke, `flask` with a wavy surface and a bubble, `navigation` and `location-arrow` with a fold down the middle, and `gamepad-directional` with wider keys that read as buttons. Refine the corners and proportions of 47 more, such as `clock`, `star`, `upload`, `download`, `map-pin`, `sun`, `pencil`, `workflow` and the `layout-*` icons, along with their badged, slashed and AI versions. ([#350](https://github.com/kubai087/kubai-icons/pull/350))
- Updated dependencies:
  - kubai-icons@0.35.0

## 0.34.0

### Minor Changes

- Add 165 line icons for AI features: an object with a four-point sparkle in one corner, named `<object>-ai`, such as `file-text-ai`, `mail-ai`, `message-square-ai`, `mic-ai`, `terminal-ai` and `workflow-ai`. They cover writing, pictures, sound and film, chat, knowledge, development, data and daily life. See them all at https://icons.kubai.design/icons/ by searching for "ai". ([#337](https://github.com/kubai087/kubai-icons/pull/337))

### Patch Changes

- Redraw 62 two-tone icons to match how the line icons draw the same things. Arrows have larger heads in proportion to their shafts: solid triangles in `download`, `upload`, `log-in`, `external-link`, `undo`, `rotate-cw`, `sync`, `repeat` and `shuffle`, open heads in `move`, `reply` and others printed on a tile. `map-pin` and its variants are map pins, and `phone` is a telephone handset, as in the other styles (`smartphone` is the mobile phone). `megaphone`, `square-pen`, `phone-off` and `file-audio` are redrawn, and the marks inside `file-video`, `charger`, `cpu` and others are larger. ([#337](https://github.com/kubai087/kubai-icons/pull/337))
- Even out the visual size and centring of 692 layered icons: slim, slanted and pointed objects are larger, a few oversized ones are smaller, and off-centre ones are moved to the middle, with content lines at the same width. 41 of them, such as `pencil`, `thermometer`, `git-commit` and `wifi`, also have a wider or bolder drawing. ([#337](https://github.com/kubai087/kubai-icons/pull/337))
  
  Clean up the hover motion of 30 layered icons, such as `screwdriver`, `syringe`, `cooler`, `school` and `turntable`: parts no longer overlap, come loose or leave slivers behind. The letter in `mail-open` and the ballot in `vote` are now white, like the paper in `mail` and `inbox`.
- Redraw the line icon `check-check` larger, so it no longer looks smaller than the icons beside it: a full check in front and a shorter one after it. ([#328](https://github.com/kubai087/kubai-icons/pull/328))
- Redraw about 70 line icons for even spacing, size and inner space. The letters and figures of `heading-1` to `heading-6`, `case-upper`, `case-sensitive`, `letters`, `spell-check` and others follow the proportions of a geometric rounded typeface, and the bar of the letter A reaches both legs; `italic`, `strikethrough`, `quote` and `section` are redrawn. `hand`, `pointer`, `hand-tap` and `hand-grab` have square palms with a level base and a thumb as wide as the fingers; `boxing-glove` is one outline and `brush-cleaning` has a square head. Narrow parts such as the plates of `dumbbell` and the straps of `wristwatch` are more open inside. The arrow of `screen-share` and the cross of `screen-share-off` reach the corner of the screen's frame. The marks inside `charger`, `smartphone-charging`, `two-factor` and `cpu` are larger, and so are `speaker`, `undo` and `redo`. ([#337](https://github.com/kubai087/kubai-icons/pull/337))
- Updated dependencies:
  - kubai-icons@0.34.0

## 0.33.1

### Patch Changes

- Redraw 5 line icons: the notes of `file-audio` and `file-music` have slanted oval heads and a wide flag or beam, and `file-music` is two beamed notes; `ampersand` runs in one even curve; the sockets of `puzzle` are shallower, with rounded corners; the arrow of `database-backup` is larger and turns anticlockwise like `cloud-backup`. ([#323](https://github.com/kubai087/kubai-icons/pull/323))
- Updated dependencies:
  - kubai-icons@0.33.1

## 0.33.0

### Patch Changes

- Updated dependencies:
  - kubai-icons@0.33.0

## 0.32.1

### Patch Changes

- Line icons drawn sharp no longer break where strokes meet (style engine 0.1.1): the beam of `scale`, the flat edge of `protractor`, the rim of `school-bell`, the fork of `forklift`, the foot of the 2 in `superscript` and about 60 others are closed, and the plus, minus and x of filled badges have arms of one length. In the round style, `protractor` and `file-pie-chart` lose a small bump at heavy strokes. ([#315](https://github.com/kubai087/kubai-icons/pull/315))
- Updated dependencies:
  - kubai-icons@0.32.1

## 0.32.0

### Minor Changes

- Line icons can be drawn from round to sharp. `npx kubai-icons-style 50`, a new package with its own license, redraws the line icons a project uses (0 round, 100 sharp, or `neutral`, `crisp`, `sharp`), writes them to `src/kubai-line` and points the project's imports at it, with the same names and props; `round` puts everything back. The line icon `calendar-search` no longer has a break at its lower left corner. The arcs of `cast`, `podcast`, `radio-tower` and `antenna` are evenly spaced, and the filled `triangle-ruler` has a larger hole. The small gear of `user-cog` and `user-round-cog` is solid, with clear teeth and a hole, and the handle of `teapot` is open. ([#305](https://github.com/kubai087/kubai-icons/pull/305))

### Patch Changes

- Updated dependencies:
  - kubai-icons@0.32.0

## 0.31.1

### Patch Changes

- Redraw the line arrows `arrow-up`, `arrow-down`, `arrow-left`, `arrow-right` and the four diagonal arrows, with their circle and square versions, with a larger head and a shorter shaft; they read as a spear before. Redraw `square-pen` with a box that opens at the top right and a larger pencil reaching out of it; the box used to have its corner cut away on the diagonal. ([#293](https://github.com/kubai087/kubai-icons/pull/293))
- Updated dependencies:
  - kubai-icons@0.31.1

## 0.31.0

### Minor Changes

- Add `brush`, `search-ai`, `compass-3`, `settings-hexagon` and `plus-small` in the line style. `plus` and `minus` sit in the square (20 across) instead of reaching the live area, and `plus-small` is 16 across, the pair of `x-small`. The three grip icons draw their dots 6 apart, gathered in the middle. `rotate-cw`, `rotate-ccw` and `sync` leave a wider gap between the arrowhead and the arc. Redraw `pipette` with a straight tube, a wider collar and a shorter bulb. ([#288](https://github.com/kubai087/kubai-icons/pull/288))

### Patch Changes

- Updated dependencies:
  - kubai-icons@0.31.0

## 0.30.0

### Minor Changes

- Size open line icons by the shape they imply: `text-size` and `maximize` sit in the square again instead of reaching the live area, and `x` is 18 across. Add `x-small`, a 14-wide x for tags and fields, in the line style. The big T in `text-size` now has hooks and a foot like `type`, and the 2 in `superscript`, `subscript` and `heading-2` turns into its diagonal without a corner. ([#282](https://github.com/kubai087/kubai-icons/pull/282))

### Patch Changes

- Updated dependencies:
  - kubai-icons@0.30.0

## 0.29.0

### Minor Changes

- Add the cloud-sync family in every style: cloud upload, download, check, x, alert, sync, backup, lock, cog and off, each mark the same size and set on the cloud's bottom edge. Add `adult-content`, an 18 on a disc, in every style, and a `backup` badge for the layered cloud. The line cloud is taller, and the line `sync`, `rotate-cw` and `rotate-ccw` leave a single clear gap before each arrowhead. ([#279](https://github.com/kubai087/kubai-icons/pull/279))

### Patch Changes

- Move the arrows of the two-tone `upload`, `download`, `inbox-arrow-down`, `screen-share`, `log-in` and `log-out` along their direction on hover. They used to grow from a flat line, which squashed the arrowhead. ([#279](https://github.com/kubai087/kubai-icons/pull/279))
- Balance the line icons optically: circles grow to the same area as squares, open icons such as `type`, `maximize` and `x` reach the live area, details drawn on an outline no longer poke past its outer edge, and the heart, speaker cone, folded corners and diagonal arrows are redrawn. ([#279](https://github.com/kubai087/kubai-icons/pull/279))
- Updated dependencies:
  - kubai-icons@0.29.0

## 0.28.2

### Patch Changes

- Redraw the line style on larger keylines with more open counters: shapes fill more of the 24 grid, details keep at least 2 clear of their outline, and every icon now reaches a common visual size. Names, grid and stroke widths are unchanged. ([#260](https://github.com/kubai087/kubai-icons/pull/260))
- Updated dependencies:
  - kubai-icons@0.28.2

## 0.28.1

### Patch Changes

- Enlarge the lens of the line `search`, `search-check`, `search-x`, `search-slash`, `zoom-in` and `zoom-out` to the size of `search-code`, so the magnifier icons match.
- Updated dependencies:
  - kubai-icons@0.28.1

## 0.28.0

### Minor Changes

- The line icons in the MyGo and NSGo modules now come in all four variants and at any stroke width, as on the web: `Variant` picks `line.Outline`, `line.LineDuo`, `line.Fill` or `line.SolidTint`, and `StrokeWidth` takes any width above 0. `FillColor` sets the solid-tint areas and `Light` now also the line-duo light parts. The line and two-tone icons take `BadgeColor`, and line icons `SemanticBadge`, like the layered icons. `Fill: true` still works. The gap where the two arrows of `shuffle` cross is now a filled shape, so NSGo draws it too; the icon looks the same on the web. ([#252](https://github.com/kubai087/kubai-icons/pull/252))

### Patch Changes

- Updated dependencies:
  - kubai-icons@0.28.0

## 0.27.0

### Minor Changes

- Add six communication icons to the layered style, each a white mark on a round tile: `circle-send` (a paper plane that flies off and glides back in), `circle-phone` (a handset that rattles as its sound arcs spread), `circle-video` (a camera whose hood opens wider), `circle-mail` (an envelope whose flap pops open), `circle-chat` (two speech bubbles, the second line typed out on hover) and `circle-mic` (a microphone whose capsule swells). ([#248](https://github.com/kubai087/kubai-icons/pull/248))

### Patch Changes

- Redraw `combination-lock` in all three styles with three code dots in place of the dial, which read as a power button at small sizes. On hover the dots are keyed in one after another, then the shackle swings open. The two-tone `key-round` is shorter and stouter, and the layered `key` and `key-round` shafts end at the head's outline instead of drawing their own outline across the head. ([#248](https://github.com/kubai087/kubai-icons/pull/248))
- The layered icons in the MyGo and NSGo modules now draw the inner highlight along the top edge of bodies, as a band of white cut to the shape, and cast the drop shadow from the parts that cast it on the web rather than from the whole icon, so each part's shadow falls on the parts below it and corner badges cast none. The npm packages themselves are unchanged. ([#248](https://github.com/kubai087/kubai-icons/pull/248))
- Updated dependencies:
  - kubai-icons@0.27.0

## 0.26.0

### Minor Changes

- Add the line and two-tone icons, with their hover motion, to the Go modules for MyGo and NSGo, in the new `line` and `duotone` packages next to the layered `kubai` package. Line icons come at a stroke width of 2, outline or fill. In NSGo, which draws no masks, their cutouts are clip paths, so they work on any background. The npm packages are unchanged. ([#246](https://github.com/kubai087/kubai-icons/pull/246), from [#243](https://github.com/kubai087/kubai-icons/pull/243), thanks [@Peek-A-Booo](https://github.com/Peek-A-Booo))

### Patch Changes

- Updated dependencies:
  - kubai-icons@0.26.0

## 0.25.0

### Minor Changes

- Add Go modules for two native UI frameworks: Kubai Icons for MyGo (`github.com/kubai087/kubai-icons/packages/mygo`), the port by @houko now maintained in this repository, and Kubai Icons for NSGo (`github.com/kubai087/kubai-icons/packages/nsgo`). Both draw the layered icons and their hover motion natively, and are released with these packages at the same version. The npm packages themselves are unchanged. ([#240](https://github.com/kubai087/kubai-icons/pull/240))

### Patch Changes

- Updated dependencies:
  - kubai-icons@0.25.0

## 0.24.2

### Patch Changes

- Redraw the layered hand icons (`hand`, `hand-grab`, `pointer`, `hand-coins`, `hand-heart`, `thumbs-up`, `thumbs-down`) as one outline instead of separate pieces, and stop the head lifting away from the shoulders on hover in the layered and two-tone people icons (`users-round`, `users`, `user`, `user-round`, `shield-user`, `user-check`, `contact-book`, `contact`). ([#235](https://github.com/kubai087/kubai-icons/pull/235))
- Updated dependencies:
  - kubai-icons@0.24.2

## 0.24.1

### Patch Changes

- Redraw the line icons `hand`, `hand-grab`, `hand-tap` and `pointer` with a round palm: the heel now curves into the thumb, which leans out from the first finger, and the raised hand has longer fingers. ([#233](https://github.com/kubai087/kubai-icons/pull/233))
- Updated dependencies:
  - kubai-icons@0.24.1

## 0.24.0

### Minor Changes

- Add six security icons to the layered style: `combination-lock`, `key-card`, `passkey`, `security-key`, `shield-user` and `vault`. ([#230](https://github.com/kubai087/kubai-icons/pull/230))
  
  Add six two-tone icons: `brick-wall`, `combination-lock`, `key-round`, `locker`, `security-key` and `smart-lock`.
  
  Add six line icons: `combination-lock`, `item-tracker`, `paper-shredder`, `scan-fingerprint`, `security-key` and `smart-lock`.
  
  The two-tone and line `key-card`, `passkey`, `shield-user` and `vault` now take their category and search words from the layered icons of the same name.
  
  The line `lock`, `lock-keyhole`, `lock-off`, `shield-lock`, `two-factor` and `file-lock` now swing their shackle open on one leg on hover, as a real padlock opens, instead of lifting it straight up.

### Patch Changes

- Updated dependencies:
  - kubai-icons@0.24.0

## 0.23.1

### Patch Changes

- Updated dependencies:
  - kubai-icons@0.23.1

## 0.23.0

### Minor Changes

- Add `trigger: 'auto'`: the motion plays from the closest interactive element around the icon (a button, link, tab, menu item, switch or `[data-kubai-trigger]`), so hovering anywhere on the control plays it. Icons outside such an element, inside `[data-kubai-still]`, and state glyphs (`check`, `circle`, `dot`, `chevron-*`, `chevrons-*`, `loader*`) stay still. The new `triggerHost(el, icon, trigger)` from `kubai-icons` and `kubai-icons/runtime` returns the element a trigger binds to. ([#211](https://github.com/kubai087/kubai-icons/pull/211), thanks [@Innei](https://github.com/Innei))
  
  A disabled parent (`:disabled` or `aria-disabled="true"`) no longer plays the motion with `trigger: 'parent'` or `'auto'`.
- Add four icons to the layered style: `ruby-text` (with `ruby-text-off`), `flashcards` (with plus, check, clock and sparkle badges), `text-split` and `file-pdf`. `file-pdf` was submitted by @hissincn. ([#213](https://github.com/kubai087/kubai-icons/pull/213))

### Patch Changes

- Updated dependencies:
  - kubai-icons@0.23.0

## 0.22.0

### Minor Changes

- Add six beauty and salon icons to the layered style: `barber-pole`, `cream-jar`, `hair-clipper`, `makeup-brush`, `pump-bottle` and `stone-stack`. ([#206](https://github.com/kubai087/kubai-icons/pull/206))
  
  Add six two-tone icons: `cream-jar`, `lipstick`, `mirror`, `nail-polish`, `perfume` and `ring-light`.
  
  Add six line icons: `comb`, `hair-dryer`, `lipstick`, `nail-polish`, `perfume` and `ring-light`.

### Patch Changes

- Updated dependencies:
  - kubai-icons@0.22.0

## 0.21.1

### Patch Changes

- Fix layered icons jumping by a fraction of a pixel in Safari 26 when their hover motion starts and ends. The runtime no longer sets `will-change: transform` on the icon while it moves, so the icon is always drawn on the same layer. ([#198](https://github.com/kubai087/kubai-icons/pull/198))
- Updated dependencies:
  - kubai-icons@0.21.1

## 0.21.0

### Minor Changes

- Add animated, tree-shakable icon components for Solid 1.9+. ([#170](https://github.com/kubai087/kubai-icons/pull/170), thanks [@smile-alive](https://github.com/smile-alive))

### Patch Changes

- Updated dependencies:
  - kubai-icons@0.21.0

## 0.20.1

### Patch Changes

- Fix layered icons cut off at the edge of their shadow and highlight: `skateboard`, `island`, `sled`, `dna` and `swimmer` lost the ends of thick strokes, and small parts lost the outer edge of their shadow, because the filters sized their region from the shape without its stroke. ([#190](https://github.com/kubai087/kubai-icons/pull/190))
- Line icons: a part reshaped with `gx`/`gy` now keeps its shape while the whole icon moves (`on: "all"`). Before, the whole-icon pass wrote the part's rest path back every frame, so `folder`'s front line never folded toward the bottom edge on hover. ([#185](https://github.com/kubai087/kubai-icons/pull/185))
- Updated dependencies:
  - kubai-icons@0.20.1

## 0.20.0

### Minor Changes

- Add `kubai-icons-svelte`: animated, tree-shakable icon components for Svelte 5 and SvelteKit. ([#172](https://github.com/kubai087/kubai-icons/pull/172), thanks [@smile-alive](https://github.com/smile-alive))

### Patch Changes

- Updated dependencies:
  - kubai-icons@0.20.0
