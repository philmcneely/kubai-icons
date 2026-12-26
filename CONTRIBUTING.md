# Contributing to Kubai Icons

Thanks for helping with Kubai Icons. This repository holds an agent skill, the open-source icon library drawn with it, and the website. You can make the skill better, add or fix library icons, improve the packages and the website, or add an example to the skill's gallery.

Everyone taking part follows the [code of conduct](CODE_OF_CONDUCT.md). Security issues never go in a public issue; see [SECURITY.md](SECURITY.md).

## The icon library

The library is built from `icons/` (one ES module per object) and `badges/`. Everything else in `packages/` and `site/` is generated from them or consumes them.

```bash
npm install
node tools/check.mjs --only my-icon --with folder,mail,download   # contact sheets in check-out/lib
npm run validate                                                  # names, metadata, markup
npm run build                                                     # all packages
npm test
npm run site:dev                                                  # the website
```

Rules for library pull requests:

1. **Follow `PROMPT.md` and `docs/authoring.md`.** Every item of the checklist in section 10 of `PROMPT.md` must pass; the format, naming and badge rules are in the authoring guide.
2. **One object per file, named for what is drawn.** Search the website first; an object the set already has won't be merged twice. Badged and slashed versions come from `variants` and `off`, not from new files.
3. **Badges only where a product needs them.** A folder takes most badges; an arrow takes none.
4. **Your own work.** No brand logos or trademarks, and nothing traced or copied from other icon sets.
5. **Credit.** Add `by: '<your GitHub handle>'` to the definition; it is kept in the icon's metadata.
6. **Show it.** Attach `sheet.png`, `frames.png`, `sizes.png` and `variants.png` from `tools/check.mjs`. CI renders the icons you touched again and uploads the sheets.
7. **Add a changeset** (`npx changeset`) for any change to a published package: a new icon is a minor change, a redraw a patch, a rename or removal a major one.

### The Swift package

`packages/swift` draws the same icons natively in SwiftUI. Its icon data comes from the build, and its tests replay the web runtime's motion frame by frame, so a change to an icon or to the motion code can break them. CI runs them on macOS. To run them yourself you need Xcode and Chrome:

```bash
node tools/build.mjs --only swift                  # the package's icon data and name enums
node tools/swift-reference.mjs                     # the web motion, in packages/swift/.build
cd packages/swift && KUBAI_MOTION_REFERENCE=$PWD/.build swift test
```

Open `packages/swift/Package.swift` in Xcode to try the icons in its previews.

### The Go packages

`packages/mygo` (for [MyGo](https://github.com/egoist/mygo)) and `packages/nsgo` (for [NSGo](https://github.com/nsgo-dev/nsgo)) are Go modules. Their icon data is generated from the icons here by `packages/go/generate.mjs`, which also holds the runtime code both share (`packages/go/shared`) and turns masks into clip paths for NSGo (`packages/go/masks.mjs`). A pull request that only changes icons does not need to touch them: CI generates the data afresh and runs both packages' tests, and each release's version pull request commits the data. To run them yourself you need Node and Go 1.27.5:

```bash
node packages/go/generate.mjs                      # both packages; --target mygo or nsgo for one
(cd packages/mygo && go test ./...)
(cd packages/nsgo && go test ./...)
```

For the line and two-tone icons, edit the shared motion code in `packages/go/flat` and the generator in `packages/go/flat.mjs`. NSGo draws no masks, so for it the generator turns each mask shape into a cut that `packages/go/flat/cut.go` draws as clip paths on every frame. The generated copies live in each module’s `internal/flat` alongside its hand-written `view.go`. Go CI records the web motion once and compares both modules against it. To run the same line and two-tone checks locally, use the Swift reference generator with Chrome installed:

```bash
export KUBAI_MOTION_REFERENCE="$(mktemp -d)"
node tools/swift-reference.mjs "$KUBAI_MOTION_REFERENCE" --skip-layered
(cd packages/mygo && go test -count=1 ./internal/flat)
(cd packages/nsgo && go test -count=1 ./internal/flat)
```

If an icon uses a character the MyGo glyph table lacks, the generator stops; add the glyph in `packages/mygo/gen/glyphs` and run `go run ./gen/glyphs > ../go/glyphs.json` there. `nsgo test -target macos ./examples/gallery` in `packages/nsgo` runs the NSGo gallery's test on macOS and saves screenshots.

Changes to the Go packages come as pull requests from forks, like any other, and are reviewed before they are merged.

Request an icon you need with the icon request form instead of a pull request if you don't plan to draw it. If you already have an icon but don't want to open a pull request, use the [submission page](https://icons.kubai.design/icons/submit/).

## The skill

### Setup

Nothing to install. Open `index.html` in a browser to see the gallery. The scripts need Node.js 18 or later, and the self-checks Chrome, Chromium or Edge (set `CHROME` if it isn't found):

```bash
node scripts/check.mjs --only 文件夹,邮件     # self-check, screenshots in check-out/
node scripts/export.mjs --only 文件夹         # static SVG, files in export/
node styles/duotone/check.mjs --only folder  # two-tone style, files in styles/duotone/check-out/
node styles/line/check.mjs --only lock       # line style, files in styles/line/check-out/
```

`scripts/media.mjs` also needs `ffmpeg` and `img2webp`. Both output folders are ignored by git.

### Improving the skill

The skill is `PROMPT.md`, `SKILL.md`, the engine and the scripts, plus the two-tone solid style in `styles/duotone/` and the line style in `styles/line/` (each with its rules in `GUIDE.md`). The most useful contributions make the next icon come out right on the first try.

- **A rule left you guessing.** Open a skill feedback issue first. Quote the rule, name the icon you were drawing, and say what you had to decide yourself. A screenshot helps. Rule changes start from evidence like this.
- **Run a blind test.** Give a fresh agent session nothing but `SKILL.md` and `PROMPT.md`, ask for a few icons the set doesn't have, and report every place it had to guess. This is how most of the current rules were found.
- **Fix a script or the engine.** Bugs in `check.mjs`, `export.mjs`, `media.mjs` or the engine: an issue with the command you ran and its output, or a pull request with the fix.

Rules for skill pull requests:

1. **Discuss first** for anything larger than a fix: a new rule, a changed rule, or an engine change.
2. **Keep every rule a hard requirement.** Write what to do and where it applies, not history or reasoning. `PROMPT.md` and `SKILL.md` stay in Simplified Chinese; please don't submit translations of them.
3. **Check the whole set.** A rule or engine change must not change existing icons unless that is the point. Run `node scripts/check.mjs` without `--only` and attach before and after screenshots of anything that moved.
4. **Keep the docs in step.** If an option or a step changes, update `SKILL.md`, both READMEs and this file in the same pull request.

### Adding an example to the gallery

Icons you design with the skill can join the skill's gallery (`src/icons.js`), credited to you.

Rules for icon pull requests:

1. **One feature, one everyday object.** Check `ORDER` in `src/app.js` first; an icon for a feature the set already covers won't be merged.
2. **Follow `PROMPT.md` completely.** Every item of the checklist in section 10 must pass. If a rule had to bend, say which and why.
3. **Use the engine as it is.** An icon pull request doesn't change `src/engine.js`. If your icon needs an engine change, open an issue first.
4. **Your own work.** No brand logos or trademarks, and nothing traced or copied from other icon sets.
5. **Name and credit.** Name the icon in Simplified Chinese like the others, and add `by: '<your GitHub handle>'` to its definition. The gallery shows it when someone hovers your icon.
6. **Append, don't rebalance.** Add the name to the end of `ORDER`. Leave the README counts and the gallery's column counts alone; they are updated when icons are merged.
7. **At most three icons per pull request,** one commit per icon.
8. **Show it.** Attach `frames.png`, `size-24.png` and `palettes.png` from:

   ```bash
   node scripts/check.mjs --only 你的图标 --with 文件夹,邮件,下载
   node scripts/check.mjs --only 你的图标 --accent #F59E0B
   ```

Not every icon will be merged, even a good one. The gallery is meant to read as one set, so the final call on fit stays with the maintainer, and you may be asked for changes.

## Before opening a pull request

```bash
npm run validate && npm run build && npm test   # library changes
node scripts/check.mjs                          # skill changes; must print `No script errors.`
node styles/duotone/check.mjs                   # two-tone style changes; findings.md must list no findings
node styles/line/check.mjs                      # line style changes; findings.md must list no findings
```

For a change to `packages/swift`, also run its tests (see [The Swift package](#the-swift-package)).

CI runs both, builds every package and the website, and renders contact sheets. Fill in the checklist in the pull request template.

## Conventions

- **Comments** explain the code to its reader. Keep discussion and history in the pull request.
- **README media.** When an icon shown in the README animations changes, rerun `node scripts/media.mjs` and commit the new files in `assets/`.
- **Commits.** One change per commit, with a short imperative subject, for example "Keep the compass needle level at rest".

## Releasing

For maintainers. How to version a change and write its release notes is in [docs/releasing.md](docs/releasing.md).

### Packages

The npm packages are versioned together with Changesets. Merging to `master` opens or updates a "Version packages" pull request; merging that pull request publishes to npm through `.github/workflows/release.yml`, using npm trusted publishing. The website deploys from `master` through `.github/workflows/deploy-pages.yml`.

### The skill

A skill release ships zips built from a committed revision: the standard skill, and a copy for skill marketplaces that read `version`, `display_name`, `display_name_en`, `description_zh` and `description_en` at the top of the frontmatter instead of under `metadata`.

A third zip, `-workbuddy.zip`, is for the listing on [WorkBuddy](https://open.workbuddy.cn), which wants a single `SKILL.md` at the root of the zip, one level of folders, an `author` and at most 3 MB. The script moves the files, rewrites the paths in them and turns the `SKILL.md` of each style into `STYLE.md`; the example prompts and the author shown on the listing are in `scripts/pack.mjs`.

1. In a pull request, raise `metadata.version` in `SKILL.md`, and update the other metadata fields if the name or description changed.
2. After it merges, build the zips from `master`:

   ```bash
   node scripts/pack.mjs
   ```

3. Publish them:

   ```bash
   gh release create v<version> dist/kubai-icons-v<version>.zip dist/kubai-icons-v<version>-platform.zip
   ```

4. Upload `dist/kubai-icons-v<version>-workbuddy.zip` on WorkBuddy (发布管理 → 技能 → 更新版本) and submit it for review.

## Licensing

The repository holds four parts under four licences; see [LICENSING.md](LICENSING.md).

- Contributions to the icons and packages (`icons/`, `badges/`, `packages/` except `packages/style/`) are accepted under the [MIT License](licenses/LICENSE-ICONS).
- Contributions to the style engine (`packages/style/`) are accepted under section 6 of the [Kubai Style Engine License](licenses/LICENSE-ENGINE).
- Contributions to the website (`site/`, `tools/`, `tests/`, `docs/`) are accepted under the terms in [LICENSE-SITE](licenses/LICENSE-SITE).
- Contributions to the skill are accepted under the [Kubai Icons License](LICENSE): by submitting one, you grant Kubai087 the rights described in its section 8, and a merged gallery icon becomes one of the skill's examples. The grant isn't exclusive: an icon you designed is still yours to use anywhere else.
