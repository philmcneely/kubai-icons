# kubai-icons-react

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

- Republish `kubai-icons-react`. Version 0.23.0 did not reach npm, so this release ships the same code as 0.23.0. ([#225](https://github.com/kubai087/kubai-icons/pull/225))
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

## 0.19.0

### Minor Changes

- Add six home icons to the layered style: `air-conditioner`, `bed-double`, `door-open`, `garage`, `heater` and `lamp-ceiling`, plus `air-conditioner-off`, `heater-off` and `lamp-ceiling-off`. ([#167](https://github.com/kubai087/kubai-icons/pull/167))
  
  The `bed` icon now sinks and springs back on hover, as if someone lay down, instead of sliding its blanket to the foot.

### Patch Changes

- Updated dependencies:
  - kubai-icons@0.19.0

## 0.18.2

### Patch Changes

- Redraw paperclip leaning to the right with rounded wire ends, and round the wire ends of link-2, which used to end in a notch. Return looping line icons such as more-horizontal and more-vertical to their rest pose when their motion is detached. They used to stay on a frame with only one dot lit. ([#164](https://github.com/kubai087/kubai-icons/pull/164))
- Updated dependencies:
  - kubai-icons@0.18.2

## 0.18.1

### Patch Changes

- Redraw video, phone, phone-call, school-bell, megaphone, plunger and whistle so each object reads as one piece instead of separate shapes stacked together, and move the badges of phone-plus, phone-x, phone-clock, phone-right and phone-lock to the upper right corner, clear of the mouthpiece. ([#162](https://github.com/kubai087/kubai-icons/pull/162))
- Updated dependencies:
  - kubai-icons@0.18.1

## 0.18.0

### Minor Changes

- Add 153 line icons and 300 two-tone icons. The new line icons are interface icons, with files, interface, layout, development and devices growing most; the two-tone set grows across every category. See them on the [line](https://icons.kubai.design/icons/sets/line) and [two-tone](https://icons.kubai.design/icons/sets/duotone) set pages. Each takes the layered icon's name where one exists, so the styles switch by import path. ([#159](https://github.com/kubai087/kubai-icons/pull/159))

### Patch Changes

- Clean up how line icons are cut and joined. Badge variants now trim the strokes behind the mark by a clear space instead of cutting a round notch, so no curled ends are left (the filled variants keep the notch); cuts behind a part in front or a slash no longer leave scraps or short hooks; line ends that met another stroke no longer poke through it at light weights; and `thumbs-up`, `thumbs-down` and `boxing-glove` are each drawn as one whole hand or glove. Thinner, sparser lines in two-tone icons such as `move`, `hash` and `sigma` keep them clear at 16 px. ([#159](https://github.com/kubai087/kubai-icons/pull/159))
- Rework the hover motion of about 110 icons so each acts out what its object really does. Doors, lids, covers and flaps now open on their hinges, planets and globes turn about their axis, layout panels slide in and out of the window, and every scan icon sweeps the same scan bar. Wrenches turn clockwise and side-view vehicles drive forward. Icons that used a generic bounce or pulse now make their own action, such as `trash` lifting its lid and `eye` glancing left and right. Badge variants in one family now move alike, and `undo` and `redo` no longer jump back on the last frame. Keyframes that keep moving the same way now run through without stopping, so motions such as `mail` opening and a two-tone ball rolling no longer stutter midway. ([#159](https://github.com/kubai087/kubai-icons/pull/159))
- Updated dependencies:
  - kubai-icons@0.18.0

## 0.17.0

### Patch Changes

- Updated dependencies:
  - kubai-icons@0.17.0

## 0.16.1

### Patch Changes

- Updated dependencies:
  - kubai-icons@0.16.1

## 0.16.0

### Minor Changes

- Add the line style: 1,285 icons on a 24 grid in rounded strokes, each with a hover motion that acts out what it means. Import them from a `line` path, with the same names as the layered icons where both exist: `kubai-icons/line`, `kubai-icons-react/line`, `kubai-icons-vue/line`, `<kubai-icon icon-style="line">`, and `svg-line/` in `kubai-icons-static`. `strokeWidth` (`stroke-width` on the web component) takes any width above 0, default 2, and `variant` takes `outline`, `line-duo`, `fill` or `solid-tint`. The lines follow `color`; the light tone and the tint are mixed toward `--kl-bg` (white), or set with `--kl-light` and `--kl-fill`. `lineStill()` returns a standalone SVG of a line icon in fixed colours. ([#141](https://github.com/kubai087/kubai-icons/pull/141))

### Patch Changes

- Updated dependencies:
  - kubai-icons@0.16.0

## 0.15.0

### Minor Changes

- Add six weather icons: `zap`, `clouds`, `cloud-sun-rain`, `cloud-moon-rain`, `windsock` and `snowman`, plus `zap-off`. ([#138](https://github.com/kubai087/kubai-icons/pull/138))

### Patch Changes

- Updated dependencies:
  - kubai-icons@0.15.0

## 0.14.0

### Minor Changes

- Add ten digital device icons: `action-camera`, `graphics-card`, `fitness-band`, `ring-light`, `foldable-phone` and `handheld-console`, plus four retro ones: `brick-phone`, `vhs-tape`, `cd-player` and `pda`. Draw `music` as one shape, so its stems and heads join without an outline between them. Fix the layering of `harp` and `saxophone`, where a part behind showed past the part in front. ([#134](https://github.com/kubai087/kubai-icons/pull/134))

### Patch Changes

- Updated dependencies:
  - kubai-icons@0.14.0

## 0.13.1

### Patch Changes

- Add 7 two-tone icons: terminal, code, brackets, umbrella, cloud-rain, cloud-snow and backpack. ([#118](https://github.com/kubai087/kubai-icons/pull/118))

- Add 5 two-tone icons: user-round, images, playlist, id-badge and radio. ([#118](https://github.com/kubai087/kubai-icons/pull/118))

- Add 12 two-tone icons: circle-minus, circle-dot, checkbox, plus-square, more-horizontal, loader, appearance, rotate-ccw, log-in, sidebar, zoom-in and zoom-out. ([#108](https://github.com/kubai087/kubai-icons/pull/108))

- Add 12 two-tone icons: undo, redo, arrow-left-right, arrow-up-down, align-left, align-center, align-right, table, message-circle, messages-square, app-window and columns. ([#118](https://github.com/kubai087/kubai-icons/pull/118))

- Add 12 two-tone icons: indent, outdent, type, heading, bold, underline, maximize, minimize, hash, notebook, cloud-upload and unlink. ([#118](https://github.com/kubai087/kubai-icons/pull/118))

- Add 9 two-tone icons: text-cursor, text-size, panel-bottom, rows, layout-dashboard, kanban, folders, notepad and headset. ([#118](https://github.com/kubai087/kubai-icons/pull/118))

- Add 8 two-tone icons: chart-donut, chart-column-stacked, chart-gantt, chart-candlestick, presentation, alarm-clock, password and lock-keyhole. ([#118](https://github.com/kubai087/kubai-icons/pull/118))

- Add 11 two-tone icons: pause, stop, skip-forward, skip-back, audio-lines, picture-in-picture, subtitles, save, battery-medium, battery-low and mouse. ([#118](https://github.com/kubai087/kubai-icons/pull/118))

- Add 10 two-tone icons: tablet, usb, plug, disc, speaker, router, banknote, meh, frown and laugh. ([#118](https://github.com/kubai087/kubai-icons/pull/118))

- Add 58 two-tone device and media icons: monitor, desktop, smartphone, watch, gamepad, bluetooth, cpu, hard-drive, sd-card, sim-card, webcam, signal, volume, repeat, shuffle, film, clapperboard, vinyl, equalizer, cast, live, focus, scan-barcode, scan-qr, scan-text, remote, power-bank, nfc, antenna, walkie-talkie, game-console, phone-vibrate, tablet-smartphone, e-reader, server-rack, memory-stick, polaroid, slideshow, joystick, music-player, piano, turntable, film-reel, projector-screen, flip-phone, vr-headset, bot, drone, crt-monitor, retro-computer, typewriter, music-library, paper-shredder, drum, jukebox, aperture, ethernet-port and camera-retro. ([#130](https://github.com/kubai087/kubai-icons/pull/130))

- Add 59 two-tone food, nature, health and science icons: pill, pills, first-aid, hospital-cross, bandage, syringe, heart-pulse, beaker, flask, test-tube, bunsen-burner, telescope, ufo, pi, sigma, mug, coffee, cup-soda, wine, beer, cocktail, milk, bottle, baby-bottle, pizza, cake, ice-pop, ice-cream, cookie, chocolate-bar, cheese, burger, fries, popcorn, soup, noodles, salt-shaker, pancake, candy, cherry, muffin, chef-hat, utensils, bread, tree, tree-pine, leaf, sprout, mountain, volcano, planet, waves, flower, cactus, mushroom, paw, beehive, birdhouse and wind-turbine. ([#130](https://github.com/kubai087/kubai-icons/pull/130))

- Add 58 two-tone icons from the remaining functional categories: links, lists, text, file types, git, layout, weather, security, education and more. ([#130](https://github.com/kubai087/kubai-icons/pull/130))

- Add 50 two-tone home and tool icons: door, bed, sofa, chair, lamp, fridge, washing-machine, microwave, bath, light-switch, plant, cooking-pot, candle, hanger, toaster, oven, wardrobe, fireplace, hospital, factory, warehouse, floor-lamp, soap, doorbell, building-office, toothbrush, iron, rolling-pin, spatula, comb, bucket, barn, kettle, office-chair, standing-desk, window-frame, hammer, wrench, screwdriver, ruler, toolbox, ladder, paintbrush, paint-roller, nail, hard-hat, tape-measure, drill, spirit-level and nut-bolt. ([#130](https://github.com/kubai087/kubai-icons/pull/130))

- Add 12 two-tone icons that need slopes or points: star, send, moon, map, trophy, cloud-lightning, triangle-alert, navigation, compass, sparkles, droplet and hourglass. ([#124](https://github.com/kubai087/kubai-icons/pull/124))

- Add 11 two-tone icons that need slopes or points: battery-charging, moon-star, tag, megaphone, crown, gem, plane, flag-triangle, traffic-cone, award and mouse-pointer-click. ([#124](https://github.com/kubai087/kubai-icons/pull/124))

- Add 12 two-tone chart, media and text icons: star-half, trending-up, trending-down, chart-line, chart-area, activity, fast-forward, rewind, eject, italic, chart-funnel and chart-radar. ([#124](https://github.com/kubai087/kubai-icons/pull/124))

- Add 5 two-tone tool icons: sticky-note, gauge, eraser, wand and shapes. ([#124](https://github.com/kubai087/kubai-icons/pull/124))

- Add 59 two-tone icons for transport, travel and sports: car, car-front, bus, truck, ship, train, subway, tram, police-car, taxi, helicopter, sailboat, submarine, cable-car, hot-air-balloon, tractor, camper-van, fire-truck, trailer, fuel, ev-charger, gas-can, steering-wheel, traffic-light, toll-booth, luggage, passport, parking, tent, anchor, lifebuoy, signpost, route, road, lighthouse, binoculars, castle, pyramid, museum, igloo, street-lamp, lantern, thermos, beach-umbrella, fire-hydrant, hiking-boot, basketball, soccer-ball, tennis-ball, dumbbell, medal, target, golf-flag, dice, skateboard, podium, playing-cards, badminton and toy-robot. ([#130](https://github.com/kubai087/kubai-icons/pull/130))
- Updated dependencies:
  - kubai-icons@0.13.1

## 0.13.0

### Minor Changes

- Add the two-tone style: 92 solid icons on a 16 grid, a light body with accents in the brand colour, each with a hover motion that acts out what it means. Import them from a `duotone` path with the same names and props as the layered icons, so switching style is one import: `kubai-icons/duotone`, `kubai-icons-react/duotone`, `kubai-icons-vue/duotone`, and `svg-duotone/` in `kubai-icons-static`. The primary follows `color`; the light tone is the primary at 40% over white, or `--kd-b`. ([#96](https://github.com/kubai087/kubai-icons/pull/96))

### Patch Changes

- Updated dependencies:
  - kubai-icons@0.13.0

## 0.12.0

### Minor Changes

- Add six candy and sweets icons: `candy-cane`, `chocolate-bar`, `gumball-machine`, `candy-jar`, `pudding` and `cotton-candy`. ([#92](https://github.com/kubai087/kubai-icons/pull/92))

### Patch Changes

- Updated dependencies:
  - kubai-icons@0.12.0

## 0.11.0

### Minor Changes

- Add nine retro and retro-futurist icons: `flip-phone`, `digital-pet`, `cassette-player`, `jukebox`, `toy-robot`, `monorail`, `claw-machine`, `jetpack` and `plasma-ball`. ([#89](https://github.com/kubai087/kubai-icons/pull/89))

### Patch Changes

- Updated dependencies:
  - kubai-icons@0.11.0

## 0.10.0

### Minor Changes

- Add six pet icons: `pet-bowl`, `yarn-ball`, `bird-cage`, `litter-box`, `pet-food-bag` and `cat-tree`. ([#87](https://github.com/kubai087/kubai-icons/pull/87))

### Patch Changes

- Updated dependencies:
  - kubai-icons@0.10.0

## 0.9.0

### Minor Changes

- Add six office icons: `filing-cabinet`, `paper-shredder`, `coffee-machine`, `water-cooler`, `office-chair` and `standing-desk`. ([#83](https://github.com/kubai087/kubai-icons/pull/83))

### Patch Changes

- Smoother hover motion. Pulses and swings now slow to a stop instead of ending at full speed (every icon that uses `bump`, the arrows, and `barcode`, `scan-qr`, `dial-pad`, `spell-check`, `battery-backup`, `battery-empty`, `rotary-phone`, `pancake`, `modem`, `smart-bulb`, `stacking-rings`, `mars-rover`, `ufo`, `sewing-machine`, `compass` and `mushroom`). `retro-computer` switches on more gently. The chevrons, `columns`, `rows`, `code`, `file-code` and `pi` move further on hover, so the change is easier to see. ([#83](https://github.com/kubai087/kubai-icons/pull/83))
  
  Cleaner details: marks either meet the edges they sit near or keep well clear of them in `smart-lock` (four keys pressed in turn), `parking-meter`, `ev-charger`, `turtle`, `sewing-machine`, `log-in`, `log-out`, `fingerprint`, `ring`, `pants`, `screw`, `fireplace`, `locker`, `music-player`, `battery-backup`, `atom`, `safe`, `battery-charging`, `currency-dollar`, `image`, `file-image`, `sundial`, `history`, `drone`, `turntable`, `spirit-level`, `barn`, `candy`, `protractor`, `roller-skate`, `piano`, `presentation`, `signature`, `clipboard-paste`, `dishwasher`, `flask`, `game-console`, `library`, `filter`, `lightbulb`, `mirror`, `radio`, `split`, `whiteboard`, `blood-bag`, `book`, `smart-bulb`, `baseball-cap`, `blood-pressure`, `briefcase`, `cutting-board`, `dog`, `egg`, `fan`, `game-cartridge`, `razor`, `stopwatch`, `thumbs-up`, `thumbs-down`, `vote` and `wristwatch`. `scan-face`, `ear` and `curtains` use the standard line widths.
  
  Clean joints: where parts meet there is now one outline, with no spike, notch or stray outline poking out, in `ointment`, `cookie`, `ladybug`, `corn` (now with a stalk), `cheese`, `croissant`, `pyramid`, `pencil`, `highlighter` and `tractor`. Parts that stick out of the shape behind them keep their outline instead of losing it, notably the fuselage of `plane`, the slice of `chart-pie` and `pizza`, the arms of `armchair` and `sofa`, and the bars of `dumbbell`, `binoculars` and `crib`; the card rising from `trash` is outlined too, and the inside of the bin no longer shows a bare sliver above it.
  
  Better centred: `nail`, `spatula`, `tag`, `tree-palm`, `banana`, `broom`, `carrot`, `mic-vocal`, `ointment`, `ear`, `spray-can`, `axe`, `barcode-scanner`, `chisel`, `crutch`, `dental-chair`, `drill`, `flashlight`, `hammer`, `kettle`, `tags`, `tape-roll`, `toothbrush`, `badminton`, `matchbox`, `smart-lock`, `sled`, `croissant`, `blood-bag`, `yoga-mat`, `cursor`, `rain-barrel`, `watering-can` and `ambulance` sit in the middle of the canvas; `mop`, `hearing-aid` and `whisk` are a little shorter, so they no longer run past the keyline.
- Updated dependencies:
  - kubai-icons@0.9.0

## 0.8.0

### Minor Changes

- Add nine garden and backyard icons: `fence`, `birdhouse`, `greenhouse`, `beehive`, `seed-packet`, `rain-barrel`, `rake`, `grill` and `wind-chime`. ([#80](https://github.com/kubai087/kubai-icons/pull/80))

### Patch Changes

- Updated dependencies:
  - kubai-icons@0.8.0

## 0.7.0

### Minor Changes

- Add nine camping icons: `lantern`, `thermos`, `cooler`, `matchbox`, `camp-stove`, `sleeping-bag`, `picnic-basket`, `hammock` and `carabiner`. ([#67](https://github.com/kubai087/kubai-icons/pull/67))

### Patch Changes

- Updated dependencies:
  - kubai-icons@0.7.0

## 0.6.0

### Minor Changes

- Add five icons: `shipping-label`, `cars`, `car-crash`, `control-unit` and `crash-sensor`. ([#62](https://github.com/kubai087/kubai-icons/pull/62), thanks [@LukiPrince](https://github.com/LukiPrince))

### Patch Changes

- Updated dependencies:
  - kubai-icons@0.6.0

## 0.5.1

### Patch Changes

- Education icons: keep marks clear of the edges. The pencil case's zip sits lower and its pencils come out of the opened zip; the locker's latch and vents stand clear of the door's edges; the book spines are a little taller around their labels; the school bus drops the roof lamps that crowded its roof and windows. ([#56](https://github.com/kubai087/kubai-icons/pull/56))
- Updated dependencies:
  - kubai-icons@0.5.1

## 0.5.0

### Minor Changes

- Add eight icons for school and early learning: `alphabet-blocks`, `book-stack`, `locker`, `pencil-case`, `pencil-cup`, `school-bus`, `seesaw` and `stacking-rings`. `book-stack`, `locker` and `pencil-case` also come with badges. ([#53](https://github.com/kubai087/kubai-icons/pull/53))

### Patch Changes

- Updated dependencies:
  - kubai-icons@0.5.0

## 0.4.1

### Patch Changes

- Keep keyholes still on hover. The padlock (`lock`) now only lifts and swings its shackle, and `lock-keyhole` only presses its cylinder in; neither turns its keyhole. ([#50](https://github.com/kubai087/kubai-icons/pull/50))
- Updated dependencies:
  - kubai-icons@0.4.1

## 0.4.0

### Minor Changes

- Add nine icons for Apple devices, macOS and the classic Mac: `item-tracker`, `wireless-charger`, `dock`, `option`, `usb-c-port`, `eject`, `retro-computer`, `bomb` and `wristwatch`. ([#48](https://github.com/kubai087/kubai-icons/pull/48))
  
  Each icon's metadata in `icons.json` now carries `since`, the version it was first released in.

### Patch Changes

- Updated dependencies:
  - kubai-icons@0.4.0

## 0.3.1

### Patch Changes

- Close the faint gap between an icon's fill and its outline at small sizes on low-density screens. ([#42](https://github.com/kubai087/kubai-icons/pull/42))
- Updated dependencies:
  - kubai-icons@0.3.1

## 0.3.0

### Minor Changes

- Add a merged build for `<script>` tags on a CDN at `dist/cdn/element.js`. The shared code is one file and each icon is one more, so the first icon on a page needs two sequential downloads instead of six or more. ([#38](https://github.com/kubai087/kubai-icons/pull/38))

### Patch Changes

- Updated dependencies:
  - kubai-icons@0.3.0

## 0.2.2

### Patch Changes

- Correct the lock icons so the keyhole stays upright once open, and draw the DNA helix with its strands crossing as a right-handed helix does. ([#36](https://github.com/kubai087/kubai-icons/pull/36))
- Updated dependencies:
  - kubai-icons@0.2.2

## 0.2.1

### Patch Changes

- Ship one type declaration for all icon modules instead of one per icon, which removes about 2,900 files from each package. ([#29](https://github.com/kubai087/kubai-icons/pull/29))
- Updated dependencies:
  - kubai-icons@0.2.1

## 0.2.0

### Minor Changes

- First release of the icon library: per-icon ES modules, React and Vue components, a web component and standalone SVG files. ([#8](https://github.com/kubai087/kubai-icons/pull/8))

### Patch Changes

- Updated dependencies:
  - kubai-icons@0.2.0
