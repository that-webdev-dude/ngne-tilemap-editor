# Changelog

## 1.3.1 – 2026-12-22

- Uses `@ngne/core` 0.5.0. The editor draws maps as before; on some GPUs a pixel under a
  translucent tile or layer can differ by one level in a colour channel.
- The generated `ngne-tilemap.ts` is unchanged and supports `@ngne/core` 0.4.0 and 0.5.0.

## 1.3.0 – 2026-12-04

- The export and the generated `ngne-tilemap.ts` support `@ngne/core` 0.4.0 and 0.5.0. Support
  for `ngne` 0.1.0 and `@ngne/core` 0.2.x and 0.3.0 is dropped. A game on one of them moves to
  0.4.0 or 0.5.0 before it takes a new export.
- Project files and the exported tilemaps and atlases are unchanged; `ngne-tilemap.ts` changes
  as below.
- `ngne-tilemap.ts` draws a repeated image layer as one sprite with repeat addressing when the
  image's sides are even along the axes it repeats on, with the same pixels as before; an image
  with an odd side on a repeated axis is still drawn copy by copy. `assetsFor` asks for every
  image with repeat addressing, as `imageAsset(id, url, { address: "repeat" })`: pass
  `@ngne/core`'s `imageAsset` (0.4.0 or 0.5.0). The game preview draws image layers the same
  way.
- `drawTilemap` keeps `options.scale` for a render scale, unchanged. Scale a map with it rather
  than with the scene camera's `zoom`: with `pixelSnap`, a camera zoom of 3 or 5 can draw
  neighbouring tiles a pixel apart, while `options.scale` keeps them together at every
  whole-number scale.

## 1.2.0 – 2026-12-01

### Interface: `@ngne/editor-ui` 0.1.0

- The editor's shell and shared interface now come from `@ngne/editor-ui` 0.1.0, the NGNE editor
  suite's package, pinned exactly: the menu bar and its menus, the map tab strip, the tool rail,
  the context bar, the dock, the Bottom Panel, the status bar, toasts, the command palette and
  shortcut sheet, the update notice and the Open Source Licences dialog. Themes, layout, recent
  commands and the offline cache carry over from earlier versions.
- A new Help menu, last in the menu bar: Keyboard Shortcuts… (still on `?`) moves there from
  the Edit menu, and Help → About NGNE Tilemap Editor… shows the editor's version, licence and
  engine version, with links to the repository and the changelog and a Copy version info button.
  About works with no project open.
- The bottom region is named "Bottom Panel", in title case, wherever the editor names it (for
  example when it fails to render).
- A control other than a text field, activated with the pointer, gives the keyboard focus back
  to the viewport, so tool and view keys work at once; a tool chosen with the pointer on the tool
  rail does the same.
- In development builds, the gallery route shows the package's gallery of components.

### Licences

- The third-party notices, and the Open Source Licences dialog, list the Aseprite Render Library
  (MIT): the `.ngsprite` import composites a frame's cels with the cel opacity rule taken from
  it. Earlier releases (1.0.0, 1.0.1 and 1.1.0) shipped this code without its notice.

### Known limitations

- Desktop Chrome or Edge with WebGPU only; other browsers are unverified. The viewport is not
  operable by screen reader.
- On the RTX 4060 reference machine, one cold load of 10 took 2.5 s, over the 2 s budget, most
  of it before the window showed the editor; the median load is 0.8 s
  ([ENGINE.md §6](docs/ENGINE.md#6-budgets-and-spikes)). Its cause is not identified.
- The initial overview build after a map opens has one main-thread task of 20.1 / 18.0 ms
  (Intel UHD / RTX 4060) against its 16 ms budget, accepted by the owner for 1.2.0
  ([ENGINE.md §6](docs/ENGINE.md#6-budgets-and-spikes), [SPEC.md §14](docs/SPEC.md#14-performance));
  its cause is not identified.
- Paste of a full 256 × 256 layer runs as one main-thread task of 19.0–21.0 ms; no budget
  covers it.
- Markers and collision shapes are drawn above all tile layers, ignoring layer order and opacity
  (`@ngne/core` 0.4.0 has no line or polygon primitives).
- Maps beyond 65,536 cells per layer, 16 layers or 2,000 markers open with a warning and are not
  held to the budgets. Orthogonal maps only.
- Not in 1.2.0: layer tint and blend modes, terrain and tile probabilities, automapping, tile
  objects, TMX import and TMJ export, map PNG export, marker rotation.
- The engine gaps the editor works around are listed with their measured costs in
  [ENGINE.md §7](docs/ENGINE.md#7-engine-gaps).

## 1.1.0 – 2026-11-20

- Uses `@ngne/core` 0.4.0. The editor draws maps as before.
- The viewport keeps at most 2 frames waiting on the GPU, where a pan at the live-tier threshold
  kept up to 4 and a paint stroke up to 3. While the GPU is behind, a pan or a paint stroke waits
  for it instead of sending a frame at every display refresh, and the next frame shows the map as
  it is by then.
- The generated `ngne-tilemap.ts` is unchanged and compiles against `@ngne/core` 0.4.0 as well
  as `ngne` 0.1.0 and `@ngne/core` 0.2.2 and 0.3.0. In a game on `@ngne/core` 0.4.0, maps
  drawn at a whole-number render scale look the same as before; at other scales a tile edge can
  land up to one pixel away from where earlier engines drew it.
- Files the editor writes name `ngne-tilemap-editor 1.1.0` as their generator, so the first
  export after the update rewrites the JSON files and `ngne-tilemap.ts` of an export folder once.

### Known limitations

- Desktop Chrome or Edge with WebGPU only; other browsers are unverified. The viewport is not
  operable by screen reader.
- The initial overview build after a map opens has one main-thread task of 20.1 / 18.0 ms
  (Intel UHD / RTX 4060) against its 16 ms budget, accepted by the owner for 1.1.0
  ([ENGINE.md §6](docs/ENGINE.md#6-budgets-and-spikes), [SPEC.md §14](docs/SPEC.md#14-performance));
  its cause is not identified.
- Paste of a full 256 × 256 layer runs as one main-thread task of 19.0–21.0 ms; no budget
  covers it.
- Markers and collision shapes are drawn above all tile layers, ignoring layer order and opacity
  (`@ngne/core` 0.4.0 has no line or polygon primitives).
- Maps beyond 65,536 cells per layer, 16 layers or 2,000 markers open with a warning and are not
  held to the budgets. Orthogonal maps only.
- Not in 1.1.0: layer tint and blend modes, terrain and tile probabilities, automapping, tile
  objects, TMX import and TMJ export, map PNG export, marker rotation.
- The engine gaps the editor works around are listed with their measured costs in
  [ENGINE.md §7](docs/ENGINE.md#7-engine-gaps).

## 1.0.1 – 2026-11-16

- Uses `@ngne/core` 0.3.1.
- The overview uploads its chunks to the GPU as raw pixels instead of drawing them into a canvas
  first: building the overview after a map opens and rebuilding it after a layer change take
  less time.
- The web app manifest has an `id` of its own (`/ngne-tilemap-editor/`), so the editor installs
  as an app beside the NGNE Sprite Editor served from the same site. An app installed from 1.0.0
  keeps working and receives updates, but Chrome now treats the editor as a different app:
  uninstall it and install the editor again to receive later changes to its name, icons and file
  handling, and to avoid a second copy.
- Terrain painting and terrain fill are rewritten from the specification. On complete terrain
  sets the results are unchanged; on incomplete sets the brush can adjust the cells around a
  stroke differently, and further out, than before. The Tiled-captured test cases give the same
  results as before.
- The generated `ngne-tilemap.ts` describes `findLayer` and `setCell` by their behaviour; its
  code is restructured with the same API and behaviour.
- Files the editor writes name `ngne-tilemap-editor 1.0.1` as their generator, so the first
  export after the update rewrites the JSON files and `ngne-tilemap.ts` of an export folder once.
- Open Source Licences: the third-party notices give the version of each upstream and every file
  that uses it, and also list UZIP.js, react-merge-refs and smooth-ui, whose code reaches the app
  inside bundled packages.

### Known limitations

- Desktop Chrome or Edge with WebGPU only; other browsers are unverified. The viewport is not
  operable by screen reader.
- Performance rows over budget on reference hardware, accepted by the owner for 1.0.1
  ([ENGINE.md §6](docs/ENGINE.md#6-budgets-and-spikes), [SPEC.md §14](docs/SPEC.md#14-performance)):
    - the initial overview build after a map opens has one task of 28.6 / 23.2 ms (Intel UHD /
      RTX 4060) against 16 ms; its cause is not identified;
    - a pan at the live-tier threshold keeps up to 4 GPU frames in flight against 2;
      `@ngne/core` 0.3.1 gives the editor no way to wait for submitted work.
- Paste of a full 256 × 256 layer runs as one main-thread task of 18.5–22.0 ms; no budget
  covers it.
- Markers and collision shapes are drawn above all tile layers, ignoring layer order and opacity
  (`@ngne/core` 0.3.1 has no line or polygon primitives).
- Maps beyond 65,536 cells per layer, 16 layers or 2,000 markers open with a warning and are not
  held to the budgets. Orthogonal maps only.
- Not in 1.0.1: layer tint and blend modes, terrain and tile probabilities, automapping, tile
  objects, TMX import and TMJ export, map PNG export, marker rotation.
- The engine gaps the editor works around are listed with their measured costs in
  [ENGINE.md §7](docs/ENGINE.md#7-engine-gaps).

## 1.0.0 – 2026-11-13

First release. The file formats `.ngtilemap` v1, `ngne-tilemap` v1 and the export folder are
frozen ([FORMAT.md](docs/FORMAT.md)). Tagging `v1.0.0` and deploying to GitHub Pages are the
owner's actions.

### M0 — Foundation

- Scaffold on the sprite editor's stack, design system and app shell, with the sprite editor's
  core copied under provenance and a drift report.
- Cell store with the 8 flip and rotation orientations; project model with invariants.
- Commands, transactions and one undo history per project within a memory budget.
- Menus, keymap, command palette, shortcut sheet and preferences.

### M1 — Viewport

- NGNE WebGPU viewport in two tiers: live quads up to 65,536 visible cells, composited chunk
  textures for overview.
- Pan, zoom, fit, grid, overlay and status bar; background worker; CPU compositor and map
  thumbnails; tileset packing shared with the export.

### M2 — Tile tools

- Current stamp from a tileset, the map or the clipboard; stamp brush, eraser, bucket fill and
  rectangle and ellipse fill.
- Stamp flip and rotation, capture from the map; rectangle select, magic wand, select same tile;
  cut, copy, paste and delete of cells.

### M3 — Tilesets

- Tileset import from grid PNGs, sprite-editor projects (`.ngsprite`) and `ngne-sprite-atlas`
  files, with stable project-owned tile IDs and animations from tags and atlases.
- Tilesets panel, tileset commands and properties.
- Update Tileset from Source with fingerprint remapping and a dialog for ambiguous and missing
  tiles.
- Tile collision editor (rectangle, ellipse, polygon) with Show Collision; tile animation editor.

### M4 — Maps, layers and markers

- Several maps per project as tabs; Maps panel, New Map, Map Properties, Resize / Offset Map.
- Tile, marker, image and group layers with visibility, lock, opacity, offset and parallax;
  Layers panel.
- Rectangle, point, ellipse, polygon and polyline markers with select, create, edit points,
  nudge and clipboard.
- Properties panel for the project, maps, layers, tilesets, tiles and markers: six property
  types, classes, mixed values.

### M5 — Terrain

- Corner, edge and mixed terrain sets reproducing Tiled's terrain filler, checked against Tiled
  1.12.2 goldens.
- Terrains panel, terrain brush with full-tile mode, lines and symmetry, and terrain fill mode for
  the bucket and shape fill.

### M6 — Persistence

- `.ngtilemap` reader and writer with migrations.
- Save, Save As, Open, Open Recent, Revert, file drop and download fallback; autosave to
  IndexedDB, crash recovery and session restore.

### M7 — Export, runtime and preview

- Export folder: repacked atlases, `ngne-tilemap` v1 tilemaps, images and the generated
  import-free runtime `ngne-tilemap.ts` (MIT-0); Export dialog, Export Again and Export on Save;
  unchanged files are not rewritten.
- Runtime data functions and `drawTilemap`, compiled against `ngne` 0.1.0 and `@ngne/core` 0.2.2
  and 0.3.0, with an engine-contract check and a weekly check of the newest engine.
- Export conformance: a fixture game draws every orientation as the editor's compositor does.
- Game preview in the dock through the same runtime; minimap.

### M8 — TMJ import

- Import of Tiled maps (`.tmj`) with embedded, `.tsj` and `.tsx` tilesets and templates, with an
  import report; update of a converted image-collection tileset from source.

### M9 — Hardening and release

- Golden path and E2E regression suite; performance record on reference hardware; GPU frames in
  flight measured.
- Accessibility and interface audit; installable PWA with offline use, `.ngtilemap` file handling
  and update toast.
- README, user guide, changelog, documentation link check, README commands job and the GitHub
  Pages workflow.
- The build ships `licences.txt`: this project's licence, the third-party notices and the
  licence of every bundled npm package and of the bundler. View → Open Source Licences… shows
  it in a dialog, offline too.
- The third-party notices moved to `THIRD_PARTY_NOTICES.md`.

### Known limitations

- Desktop Chrome or Edge with WebGPU only; other browsers are unverified. The viewport is not
  operable by screen reader.
- Performance rows over budget on reference hardware, accepted by the owner for 1.0.0
  ([ENGINE.md §6](docs/ENGINE.md#6-budgets-and-spikes), [SPEC.md §14](docs/SPEC.md#14-performance)):
    - the initial overview build after a map opens has one task of 29.0 / 35.3 ms (Intel UHD /
      RTX 4060) against 16 ms, the first texture upload of NGNE 0.3.0;
    - a pan at the live-tier threshold keeps up to 4 GPU frames in flight against 2; NGNE 0.3.0
      gives the editor no way to wait for submitted work;
    - with 2,000 markers, a pan at the live-tier threshold takes 10.6 ms p95 on Intel UHD against
      10 ms.
- Paste of a full 256 × 256 layer runs as one main-thread task of 18–24 ms; no budget covers it.
- Markers and collision shapes are drawn above all tile layers, ignoring layer order and opacity
  (NGNE 0.3.0 has no line or polygon primitives).
- Maps beyond 65,536 cells per layer, 16 layers or 2,000 markers open with a warning and are not
  held to the budgets. Orthogonal maps only.
- Not in 1.0.0: layer tint and blend modes, terrain and tile probabilities, automapping, tile
  objects, TMX import and TMJ export, map PNG export, marker rotation.
- The engine gaps the editor works around are listed with their measured costs in
  [ENGINE.md §7](docs/ENGINE.md#7-engine-gaps).
