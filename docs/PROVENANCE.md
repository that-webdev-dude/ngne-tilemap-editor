# Provenance

Where this repository's code, tests, data and specifications come from: the upstreams it uses,
the files copied from the NGNE Sprite Editor whole or in part, the files whose comments, tests or
specs named Tiled's source, the clean-room rewrites, the licence audits and the owner's
decisions. Records name roles and dates. The notices the app ships are in
[THIRD_PARTY_NOTICES.md](../THIRD_PARTY_NOTICES.md); the history of files that once followed
Tiled's source is in the README (Licence).

## Upstreams

| Upstream | Source and version | Files used and their licence | Class | Use |
| -------- | ------------------ | ---------------------------- | ----- | --- |
| libtiled | `src/libtiled` of <https://github.com/mapeditor/tiled>, tag `v1.12.2` | `wangset.h`, `wangset.cpp`, `tilelayer.cpp`: BSD-2-Clause | Permissive | Derived and noticed: the layout of terrain IDs, the terrain-set analysis, the default terrain colours, the orientation tables. Its map reader and writer, global tile ID mapper, renderer, and map, map object and tileset classes were consulted for facts of the published file formats and of rendering; no code was taken from them and the notices do not list them (Owner decisions, 2026-11-13) |
| qjsonparser | `src/plugins/json/qjsonparser/json.cpp` of Tiled, tag `v1.12.2` | `json.cpp`: permissive notice of Girish Ramakrishnan | Permissive (Owner decisions, 2026-11-15) | Derived and noticed: the JSON text of the test fixtures |
| Tiled, the editor application | `src/tiled` of <https://github.com/mapeditor/tiled>; Tiled 1.12.2 | GPL-2.0-or-later | Copyleft: behaviour only | Behaviour from Tiled's user manual (<https://doc.mapeditor.org/en/stable/>) and from output captured by running Tiled 1.12.2 (capture folder `ngne-captures/tiled-1.12.2`). Earlier versions of some files followed its source (README, Licence); files that named its source are listed in "Tiled source named or read" |
| Zingl's Bresenham algorithms | <https://github.com/zingl/Bresenham>, commit `ce9002f` | `bresenham.c`, `plotOptimizedEllipse` and `plotEllipseRect`: MIT | Permissive | Derived and noticed: the ellipse outline, the inscribed ellipse and the reference ellipse of te-019 |
| Aseprite Document Library | <https://github.com/aseprite/aseprite>, v1.3.18.6, commit `331e898` | `src/doc/blend_funcs.cpp`: MIT (`src/doc/LICENSE.txt`) | Permissive | Derived and noticed, through the sprite editor's `blend.ts` |
| Aseprite Render Library | <https://github.com/aseprite/aseprite>, v1.3.18.6, commit `331e898` | `src/render/render.cpp`: MIT (`src/render/LICENSE.txt`) | Permissive | Derived and noticed, through the sprite editor's `compositeFrame.ts`: a cel's opacity in a composite, the product of the cel's and the layer's opacity |
| Aseprite, the application | <https://github.com/aseprite/aseprite> | End-User License Agreement | Restricted: not read | Format names only (`.aseprite.json` in the sprite core). The sprite editor's pending Aseprite record, its magic wand, does not reach this repository: its `wand.ts` was not copied, and `selectionMode.ts` holds no Aseprite code (2026-11-16 pre-classification) |
| pixman | <https://gitlab.freedesktop.org/pixman/pixman>, 0.46.4 | `pixman/pixman-combine32.h`, `MUL_UN8` and `DIV_UN8`: MIT | Permissive | Derived and noticed, through the sprite editor's `blend.ts` |
| NGNE Sprite Editor | The owner's repository (`se/`, SUITE §1), commits `ea5c91d`, `4987001`, `3c55bf9`, `6e12e50`, `d0ba9b8` | MIT, the owner's | Owner's own | Files copied whole or in part (the next two sections); `blend.ts` brings the Aseprite Document Library and pixman notices, `compositeFrame.ts` the Aseprite Render Library notice |
| cluster-renderer | The owner's earlier repository, private and unpublished; reaches the app inside `@ngne/core` 0.5.0 | MIT, as used in the engine | Owner's own | Six engine modules, recorded in the engine repository (Owner decisions, 2026-11-16) |
| UZIP.js | <https://github.com/photopea/UZIP.js>, licence file at commit `9507109` | MIT | Permissive | Inside the bundled `fflate` 0.8.3, whose source says part of its code is similar to UZIP.js; noticed |
| react-merge-refs | <https://github.com/gregberge/react-merge-refs>, licence file at commit `f81b2fa` | MIT | Permissive | Inside the bundled `use-callback-ref` 1.3.3, whose README says its `mergeRefs` is based on it; noticed |
| smooth-ui | <https://github.com/smooth-code/smooth-ui> (archived), licence file at commit `ad2e9a2` | MIT | Permissive | Inside the bundled `aria-hidden` 1.2.6, whose README says it is based on smooth-ui's modal dialogs; noticed |
| NGNE Editor UI | `@ngne/editor-ui` 0.1.0 from npm, tag `v0.1.0` of the owner's ngne-editor-ui repository | MIT, the owner's: the same holder and text as this project's `LICENSE` | Owner's own | Bundled: the shell, primitives, focus, messages, commands and keys, overlay registry, PWA, About and licences, and colour maths, which this editor held as copies from the sprite editor until they moved into the package. Its own `docs/PROVENANCE.md` records its copies and its upstreams; `licences.txt` lists it with its licence. No notices entry (same holder and licence) |
| react-remove-scroll-bar licence text | The stand-in text of `@ngne/editor-ui` 0.1.0's licence helper (`PACKAGE_STAND_IN_TEXTS`), the `LICENSE` of <https://github.com/theKashey/react-remove-scroll-bar> at commit `7301c160`; SHA-256 `09efcc711d2dedb09857bc6b7e4330f1d67e2f3541cd121018c64995f40fccfd` | MIT | Permissive | The package ships no licence file; the build takes this text, which `licences.txt` labels `[@ngne/editor-ui/licence-texts/react-remove-scroll-bar.txt]` (Owner decisions, 2026-11-13) |

## Files copied from the sprite editor

Files copied from ngne-sprite-editor (`se/` = `..\ngne-sprite-editor`, SUITE §1), one row per
file, sorted by path. Kinds as DESIGN §3: **verbatim** files are byte-identical to the `se/`
file at the recorded commit and carry its SHA-256; **adapt** files were copied and then
changed only as the row states. `scripts/drift.ts` reports later changes in `se/` to verbatim
rows. The copies of the shell and the shared interface were deleted when the editor moved onto
`@ngne/editor-ui` 0.1.0 (#19) and have no row: their code is the package's (Upstreams).

| Path | `se/` path | Kind | Commit | SHA-256 | Change |
| ---- | ---------- | ---- | ------ | ------- | ------ |
| `.gitattributes` | `.gitattributes` | verbatim | `ea5c91d` | `23302dd90b8bb74b44d365fafef8df20f809b61cb347023951ecf60a88a29651` | |
| `.github/workflows/ci.yml` | `.github/workflows/ci.yml` | adapt | `ea5c91d` | | `npm ci --ignore-scripts`; E2E needs `check`; `--pass-with-no-tests`; a `runtime-compat` job; golden path `te-063-golden-path.spec.ts`; README commands `npm ci --ignore-scripts`, `npm run build`, `npm test` |
| `.github/workflows/deploy.yml` | `.github/workflows/deploy.yml` | adapt | `ea5c91d` | | Base `/ngne-tilemap-editor/` (SUITE §7); `npm ci --ignore-scripts`; built by `npm run build`, the pinned vite, instead of `npx vite build`; comment names the owner's actions |
| `.gitignore` | `.gitignore` | adapt | `ea5c91d` | | Workflow-file references removed |
| `.npmrc` | `.npmrc` | verbatim | `ea5c91d` | `be85cc462e740587626bbcbb1c3ed1c40b26e62ec072e8cbd2768f23915c28e6` | |
| `.prettierignore` | `.prettierignore` | adapt | `ea5c91d` | | Workflow-file references removed |
| `.prettierrc.json` | `.prettierrc.json` | verbatim | `ea5c91d` | `d04a16899ab54acc7f6594035de866d26c4abf39686192b3994abdd132351e27` | |
| `LICENSE` | `LICENSE` | verbatim | `ea5c91d` | `4d21bde6e4b9d15aafd5e507b3222205aa1ed73c3546650c524a3bf75685305a` | |
| `eslint.config.js` | `eslint.config.js` | adapt | `ea5c91d` | | `src/core/sprite` imports only itself, `fflate` and `fast-png`; only `src/core` imports `src/core/sprite` (DESIGN §3.1) |
| `index.html` | `index.html` | adapt | `ea5c91d` | | Title and description (SUITE §1); favicon `icons/icon-192.png` (TE-066) |
| `package.json` | `package.json` | adapt | `ea5c91d` | | Name, version `1.3.1` (TE-067), description; dependencies of SUITE §5 (`@ngne/core` 0.5.0, `@ngne/editor-ui` 0.1.0, no `gifenc`); `drift` script |
| `playwright.config.ts` | `playwright.config.ts` | verbatim | `ea5c91d` | `c54d185e32b18fb3e05cee6fd7c72f924ec93eaaf51d5f36ceaf32d84b03b7a6` | |
| `scripts/check-links.mjs` | `scripts/check-links.mjs` | adapt | `ea5c91d` | | Reads the tracked paths from the git index file (versions 2–4) instead of running `git ls-files`; HTML tags and links in headings, closing hashes, code fences, reference definitions and link labels read by linear scans instead of backtracking regular expressions, with the same results; `check` and `destination` split into helpers |
| `scripts/icons.ts` | `scripts/icons.ts` | adapt | `ea5c91d` | | The mark is a 2 × 2 tile grid (its lines, the top-left tile painted) instead of "N" (SUITE §1); the drift test is `te-066-pwa.test.ts` |
| `src/app/autosave/autosave.ts` | `src/app/autosave/autosave.ts` | adapt | `ea5c91d` | | One project per window: one tracker over the session store's history; snapshots of `project.json`, changed maps' entries and changed tileset and image pixels, taken by the page and written by the worker (`backend.ts`); changes learned from `touched` (a project-wide step that changes cells, layers, tilesets or structure rewrites every map); no float, composites or reference sources; map thumbnails of the first 4 maps, one per task after the capture; a mark when a snapshot is stored |
| `src/app/autosave/dialogs.ts` | `src/app/autosave/dialogs.ts` | adapt | `ea5c91d` | | Entries list a project's map count and map thumbnails; Recover and Discard resolve an outcome (`opened`, `gone`, `failed`) |
| `src/app/autosave/install.ts` | `src/app/autosave/install.ts` | adapt | `ea5c91d` | | The worker backend, this editor's session store, the file workflows' saves and `run`; also starts the session state (`sessionState.ts`) |
| `src/app/autosave/recovery.ts` | `src/app/autosave/recovery.ts` | adapt | `ea5c91d` | | Lock prefix `ngne-tilemap-editor-page:`; a recovered project replaces the window's (refused while it has unsaved changes), runs as a file operation and closes the dialog; "open in another window" |
| `src/app/commands/planned.commands.ts` | `src/app/commands/planned.commands.ts` | adapt | `ea5c91d` | | The menus and items of DESIGN §5; the Open Recent submenu holds a placeholder item until TE-047 |
| `src/app/export/dialogs.ts` | `src/app/export/dialogs.ts` | adapt | `ea5c91d` | | The project instead of a document: `ExportOverwriteRequest` names the project being exported (`project`) and the folder's owner (`owner`, null without a marker); `ExportDialogRequest` (`export`, shown by `exportProject`) names the project by ID, has the preview store of the files (`preview`, `ExportPreviewState`) and sets the export name (`setExportName`, an undo step) and Export on save (`setExportOnSave`) instead of the bundle settings and pivot; `store` views the overwrite question and `exportStore` the Export dialog; no frame PNG request (`FramePngRequest`, `framePng`) |
| `src/app/export/export.commands.ts` | `src/app/export/export.commands.ts` | adapt | `ea5c91d` | | Export… (Ctrl+E) and Export Again (Ctrl+Shift+X, DESIGN §10.3) on this editor's export pipeline (`exportProject.ts`); no frame PNG, sprite sheet or PNG sequence commands; the Export on Save step takes no document |
| `src/app/export/exportFolders.ts` | `src/app/export/exportFolders.ts` | adapt | `ea5c91d` | | Database `ngne-tilemap-editor-export`, records keyed by project ID; a record holds the folder only, without `confirmed`: whether a folder is the project's is its marker's (SPEC §10.2, FORMAT §5) |
| `src/app/file/dialogs.ts` | `src/app/file/dialogs.ts` | adapt | `ea5c91d` | | The project instead of a document; adds the Save / Discard / Cancel question (`save-changes`) of New Project, Open and Close Project and the New Project request (`new-project`); `confirmDiscard` (Revert) unchanged |
| `src/app/file/file.commands.ts` | `src/app/file/file.commands.ts` | adapt | `ea5c91d` | | The commands of the one project: `file.newProject` (Ctrl+Alt+N), Open, Save, Save As, Revert, `file.closeProject` (no key; Alt+W is Close Map); no floating selection |
| `src/app/file/fileName.ts` | `src/app/file/fileName.ts` | adapt | `ea5c91d` | | Takes the project's name; the fallback stem is the new project's name (`DEFAULT_PROJECT_NAME`, "Untitled") instead of "Sprite"; the extension is `.ngtilemap` through `core/project` |
| `src/app/file/install.ts` | `src/app/file/install.ts` | adapt | `ea5c91d` | | Guards unload while the open project is dirty (no floating selection); a drop without a project file but with a `.ngsprite` is left to the tileset import while a project is open (no Import PNG); one with a `.tmj`, or a `.json` other than an atlas, goes to Import Tiled Map |
| `src/app/file/recent.commands.ts` | `src/app/file/recent.commands.ts` | adapt | `ea5c91d` | | Files start at File menu order 125; Clear Recent Files replaces the planned placeholder `file.openRecent.none` |
| `src/app/file/recentFiles.ts` | `src/app/file/recentFiles.ts` | adapt | `ea5c91d` | | Database `ngne-tilemap-editor-recent` (SUITE §7); comments cite this editor's SPEC |
| `src/app/file/workflows.ts` | `src/app/file/workflows.ts` | adapt | `ea5c91d` | | One project per window instead of tabs of documents: New Project, Open, Close Project ask Save / Discard / Cancel before the project goes; Revert keeps the views of the maps still there; bytes written and read in the worker (`projectCodec.ts`); `onSaved` steps take no document (Export on Save, TE-054); no floating selection; idle also waits for a tileset import or update |
| `src/app/keymap/contextState.ts` | `src/app/keymap/contextState.ts` | adapt | `ea5c91d` | | Contexts `gesture` and `markers` (DESIGN §10.1), held in the store of `@ngne/editor-ui`'s `createKeyContextStore` and switched by its `setKeyContext`; the store is the editor UI instance's `sources.keyContextState` (`src/app/editorUi.ts`) |
| `src/app/overlay/draw.ts` | `src/app/overlay/draw.ts` | adapt | `ea5c91d` |  | `fillRects` only (the cell grid needs no clip); `DeviceRect` from `gridLines.ts` |
| `src/app/overlay/grid.commands.ts` | `src/app/overlay/grid.commands.ts` | adapt | `ea5c91d` |  | `view.grid` toggles the `grid` view preference (SPEC §3) and takes Ctrl+G (DESIGN §10.3); no pixel grid, no document settings |
| `src/app/overlay/grid.overlay.ts` | `src/app/overlay/grid.overlay.ts` | adapt | `ea5c91d` |  | One layer, `cell-grid` at order 300, from the cell size of the active map; the grid preference's colour and opacity; no pixel grid |
| `src/app/overlay/gridLines.ts` | `src/app/overlay/gridLines.ts` | adapt | `ea5c91d` |  | Axes from the map's corner and the scale (map pixels, cells); cell lines only, from 4 device pixels per cell; no pixel grid or outline helpers |
| `src/app/overlay/mountOverlay.ts` | `src/app/overlay/mountOverlay.ts` | adapt | `ea5c91d` |  | Session store of the project; the canvas is sized by the viewport host (no NGNE canvas observation or stretching); probe adds the canvas |
| `src/app/overlay/overlayController.ts` | `src/app/overlay/overlayController.ts` | adapt | `ea5c91d` |  | Active map, its geometry and view as the redraw key; cursor carries map position and cell; no stretched mapping; theme is the grid ink, `--accent`, `--danger`, and `--text`, `--bg-panel` and `--font-ui` for marker names |
| `src/app/overlay/types.ts` | `src/app/overlay/types.ts` | adapt | `ea5c91d` |  | Frame carries the map, a cell mapping and the cursor's cell; theme is the grid ink, `--accent`, `--danger`, and `--text`, `--bg-panel` and `--font-ui` for marker names |
| `src/app/platform/exportFiles.ts` | `src/app/platform/exportFiles.ts` | adapt | `ea5c91d` | | Picker id `ngne-tilemap-export`; the single-file save (`chooseFile`, `ExportFileHandle`, `PNG_FILE`) and `ExportFolderHandle.isSame` left out, as no export here uses them; `ExportFolderHandle.read` added (the marker and the unchanged-file comparison of SPEC §10.2), with `getFile` on the internal native file handle it uses; comments cite this editor's SPEC, without the sprite editor's GIF note |
| `src/app/platform/projectFiles.ts` | `src/app/platform/projectFiles.ts` | adapt | `ea5c91d` | | Picker types "NGNE tilemap project" (`application/zip`, `.ngtilemap`) and picker id `ngne-tilemap-project` (SUITE §7); comments without the sprite editor's ticket ids |
| `src/app/preferences/preferences.commands.ts` | `src/app/preferences/preferences.commands.ts` | adapt | `ea5c91d` | | Comment cites DESIGN §10.3 |
| `src/app/preferences/preferences.ts` | `src/app/preferences/preferences.ts` | adapt | `ea5c91d` | | Storage key `ngne-tilemap-editor.preferences`; sections `checkerboard`, `grid` (colour `"theme"` or 0xRRGGBB, opacity in percent), `highlight` (opacity in percent, default 25) and `autosave` instead of the sprite editor's grid, onion and import defaults; `ColourChoice` and the `percent` range |
| `src/app/pwa/launchQueue.ts` | `src/app/pwa/launchQueue.ts` | adapt | `ea5c91d` | | One project per window: a launch is opened as a drop is, its first `.ngtilemap` (`launchedProject`) through `openFiles` (Save / Discard / Cancel when dirty), instead of every file in a tab; launches queue whole; idle also follows the session store and the tileset workflow |
| `src/app/pwa/sw.ts` | `src/app/pwa/sw.ts` | adapt | `ea5c91d` | | The worker is `@ngne/editor-ui`'s `installServiceWorker` with the id `ngne-tilemap-editor`, from which the cache names, the worker messages and the older-windows key `ngne-tilemap-editor-older-windows` derive; ticket ID in the comment |
| `src/app/selection/antsGeometry.ts` | `src/app/selection/antsGeometry.ts` | adapt | `ea5c91d` | | Axes in cells (device pixels per cell, the map's cells as the length); `DeviceRect` and `DeviceSize` from this editor's modules |
| `src/app/selection/boundaryCache.ts` | `src/app/selection/boundaryCache.ts` | adapt | `ea5c91d` | | Cell masks (the model's `Region`) instead of `BitMask`; shared with the pending selection of a gesture |
| `src/app/selection/ringPainter.ts` | `src/app/selection/ringPainter.ts` | adapt | `ea5c91d` | | Ring around a cell mask: `RingView` in cells, `cellAxes` per axis (cells need not be square); bounds a `CellRect` |
| `src/app/selection/selectionAnts.overlay.ts` | `src/app/selection/selectionAnts.overlay.ts` | adapt | `ea5c91d` | | The active map's tile selection, or a selection tool's pending one (`pendingSelection.ts`), from this editor's session store; order 500 |
| `src/app/selection/tools/selectionMode.ts` | `src/app/selection/tools/selectionMode.ts` | adapt | `ea5c91d` | | Tiled's modifiers (Shift add, Ctrl subtract, Ctrl+Shift intersect); commands on the stroke's map; right click clears |
| `src/app/selection/transform/handles.ts` | `src/app/selection/transform/handles.ts` | adapt | `ea5c91d` | | Handles of marker and collision-shape boxes (DESIGN §3.3): an axis-aligned `ShapeBox` instead of a turned `FreeTransform`, so no turn ring (`ROTATE_REACH`, `ANGLE_SNAP`, `rotateBoxTo` dropped, `hitBox` has no `rotate`); `scaleBox` takes the point as the caller snapped it, without the whole-pixel rounding, the 1 px minimum or the side limit, and a side dragged past the opposite one turns the box over (a box of size 0 grows from any handle) |
| `src/app/state/history.commands.ts` | `src/app/state/history.commands.ts` | adapt | `ea5c91d` | | Reads the history of the app's one project; no floating selection; a step for another map shows that map's tab first (SPEC §3) |
| `src/app/state/session.ts` | `src/app/state/sessions.ts` | adapt | `ea5c91d` | | One `ProjectSession` with its `History` per window (SPEC §3, §10.1) instead of a list of documents: `replace`, `touch`, `revision`; no views, saved state or reference sources |
| `src/app/state/status.ts` | `src/app/state/status.ts` | adapt | `ea5c91d` |  | Cursor is the cell under the pointer (DESIGN §8.7); the fields that read it register from `*.status.ts` modules |
| `src/app/tabs/tabs.commands.ts` | `src/app/tabs/tabs.commands.ts` | adapt | `ea5c91d` | | Previous Map and Next Map in the Map menu, through the open map tabs; Close Map (Alt+W) |
| `src/app/tabs/tabs.ts` | `src/app/tabs/tabs.ts` | adapt | `ea5c91d` | | Tabs hold the open maps of the one project (`mapTabsStore`): no file workflows, palette swatch or reference images; closing a tab hides the map; the active map is always open; a deleted map's tab comes back in place on undo |
| `src/app/testing/testHooks.ts` | `src/app/testing/testHooks.ts` | adapt | `ea5c91d` | | Takes the editor UI instance: exposes the session, key-context, preference and view-preference stores, the instance's bottom region (as the bottom-panel store), recent commands and command registry; `assertInvariants` on the project; `viewport`, the probe of the viewport host (frames, textures, renderer count) |
| `src/app/tools/activeTool.ts` | `src/app/tools/activeTool.ts` | adapt | `ea5c91d` |  | Its own store keeps the selected tool per layer kind (`tile`, `marker`, `none`; DESIGN §6) and the option values; `select` and `hold` take only tools of the active layer's set; `kind` and `offered` added; no editor store |
| `src/app/tools/appPipeline.ts` | `src/app/tools/appPipeline.ts` | adapt | `ea5c91d` |  | On the session and status stores; stroke cells to the viewport (`strokeCells.ts`); no stroke while the pan key is held; failures reported as a toast naming the tool (`reportStrokeError`, SPEC §3); no composites, echo, playback or symmetry grab |
| `src/app/tools/attachToolPointer.ts` | `src/app/tools/attachToolPointer.ts` | adapt | `ea5c91d` |  | Cursor state `overMap` instead of `overDocument`; a right press joining a left drag (a chorded move) arms the context-menu cancel; no grab cursor; probe without the grab |
| `src/app/tools/gesture.commands.ts` | `src/app/tools/gesture.commands.ts` | adapt | `ea5c91d` |  | Comment cites DESIGN §10.1 and this editor's gestures |
| `src/app/tools/hand/hand.tools.ts` | `src/app/tools/hand/hand.tools.ts` | adapt | `ea5c91d` |  | No `hold`: Space pans through `view.panHold` (TE-014); comment cites SPEC §4.3 |
| `src/app/tools/options.ts` | `src/app/tools/options.ts` | adapt | `ea5c91d` |  | `ToolOptions` defined here instead of in the editor store |
| `src/app/tools/pipeline.ts` | `src/app/tools/pipeline.ts` | adapt | `ea5c91d` |  | Cells instead of pixels (SPEC §4.1): samples carry the cell and the cells crossed since the one before (`lineCells`); paint target is the active tile layer (`paintTarget.ts`) and its transaction, clipped to the map and to the paintable tile layers; a right press during a left drag aborts; the stroke ends when the project, history, active map or layer changes; `cellsChanged`, `navigating`; `onError` gets the stroke's tool; no live composite, colours, grab, `latestSample` or `claims` |
| `src/app/tools/planned.tools.ts` | `src/app/tools/planned.tools.ts` | adapt | `ea5c91d` |  | The slots of DESIGN §6 with the keys of DESIGN §10.3 and the layer kinds of their set |
| `src/app/tools/toolRegistry.ts` | `src/app/tools/toolRegistry.ts` | adapt | `ea5c91d` | | The editor's one tool registry, made by `@ngne/editor-ui`'s `createToolRegistry` and filled by its `registerToolModules`; it is the editor UI instance's `sources.tools`; tool module paths sorted by code unit with a named compare function; workflow-file references removed |
| `src/app/tools/tools.commands.ts` | `src/app/tools/tools.commands.ts` | adapt | `ea5c91d` |  | Select and hold commands are enabled only while the active layer's set holds the tool; the registry refreshes on the tool state |
| `src/app/tools/types.ts` | `src/app/tools/types.ts` | adapt | `ea5c91d` |  | Same exports plus `ToolLayerKind`: pointers carry map position, cell and crossed cells; `PaintStroke` writes cells of a tile layer, or of another paintable tile layer of the map (`paintableLayers`); `ToolContext` has the session, map and layer instead of the document and colour; `layers` on tools and planned slots; `readouts` on tools; no `claims` or `latestSample` |
| `src/app/tools/zoom/zoom.tools.ts` | `src/app/tools/zoom/zoom.tools.ts` | adapt | `ea5c91d` |  | Comment cites SPEC §4.3 |
| `src/app/view/coordinates.ts` | `src/app/view/coordinates.ts` | adapt | `ea5c91d` |  | Client, device, map and cell spaces from the view's centre and zoom (zoom in CSS pixels per map pixel, TE-013); map positions within 1e-9 of a whole pixel are that pixel |
| `src/app/view/navigate.ts` | `src/app/view/navigate.ts` | adapt | `ea5c91d` |  | Views are centre and zoom; navigation works on the map's origin on the canvas and converts back; pan limit and pixel-exact origin as the sprite editor's |
| `src/app/view/pointerNavigation.ts` | `src/app/view/pointerNavigation.ts` | adapt | `ea5c91d` |  | Wheel, Shift+wheel, middle drag and Space-held primary drag; the status cursor is the cell under the pointer |
| `src/app/view/view.commands.ts` | `src/app/view/view.commands.ts` | adapt | `ea5c91d` |  | Adds `view.panHold` (Space, hold); the commands refresh with the viewport's size |
| `src/app/view/viewNavigation.ts` | `src/app/view/viewNavigation.ts` | adapt | `ea5c91d` |  | Active map of the project session, its view in `MapSession`; `touch` after a change; no document store |
| `src/app/view/viewPolicy.ts` | `src/app/view/viewPolicy.ts` | adapt | `ea5c91d` |  | Only the pan limit, applied on a resize and a change of the active map; maps are not fitted on opening |
| `src/app/view/viewportSize.ts` | `src/app/view/viewportSize.ts` | adapt | `ea5c91d` |  | One store the viewport host reports to; no region probe or link |
| `src/app/view/zoom.ts` | `src/app/view/zoom.ts` | adapt | `ea5c91d` |  | Steps 1/32 and 1/16 added below (SPEC §4.1); `fitZoom` in map pixels without rounding |
| `src/app/worker/autosave/snapshotStorage.ts` | `src/app/autosave/snapshotStorage.ts` | adapt | `ea5c91d` | | Database `ngne-tilemap-editor-autosave` opened in the worker; stores `snapshots`, `entries` (JSON entries by entry name) and `pixels` (`tileset/<id>`, `image/<id>`); one transaction per write, no per-image tasks and no `shouldAbort` (the page hands over a copy) |
| `src/core/history/allocate.ts` | `src/core/history/allocate.ts` | adapt | `ea5c91d` | | `Allocator` returns an `ArrayBuffer`; `allocateWords` for the 32-bit words of a cell patch instead of `allocateBuffer` and `copyRect` for pixels |
| `src/core/history/cellPatch.ts` | `src/core/history/pixelPatch.ts` | adapt | `ea5c91d` | | `cellPatchCommand` over `(index, before, after)` words of one tile layer instead of pixel rectangles of an image; `tileLayerCells` finds the layer; no `pixelPatchCommand` |
| `src/core/history/command.ts` | `src/core/history/command.ts` | adapt | `ea5c91d` | | `Command` over `ProjectSession` with optional `projectBytes` (SPEC §2.2); `Touched` of SPEC §3 (map, layers, cell rectangles, tilesets, structure) defined here with `touchedNothing`; `mergeTouched` keeps one map or none |
| `src/core/history/errors.ts` | `src/core/history/errors.ts` | adapt | `ea5c91d` | | Message says history memory, not pixel memory |
| `src/core/history/history.ts` | `src/core/history/history.ts` | adapt | `ea5c91d` | | One history per project: `markSaved` and `dirty` (SPEC §3), `undoMapId`/`redoMapId`, memory limit and one warning per crossing (SPEC §2.2), a `verify` option that runs `assertInvariants` in development and tests and reverses a failing step; no cel limits or ID generator |
| `src/core/history/index.ts` | `src/core/history/index.ts` | adapt | `ea5c91d` | | Exports of this editor's history: cell patch, `Touched`, memory warning listener, verifier; no chained command or pixel patch |
| `src/core/history/transaction.ts` | `src/core/history/transaction.ts` | adapt | `ea5c91d` | | Target is a tile layer of a map; `begin` snapshots nothing, `set` records `(index, before, after)` on a cell's first write, `commit` stores 12 bytes a cell through `cellPatchCommand`, one patch per tile layer written (other layers of the map by id); no clip mask, no cel creation |
| `src/core/raster/line.ts` | `src/core/raster/line.ts` | adapt | `ea5c91d` |  | `lineCells`, an integer Bresenham line with a `manhattan` option (SPEC §4.1, §4.3), rewritten on 2026-11-13 with no separation recorded (Clean-room records; README, Licence); replaces `linePixels` and `forEachLinePixel`, the sprite editor's line after Zingl's `plotLine`, of which only the `PixelPoint` type and the check that the ends are whole numbers are kept |
| `src/core/selection/boundary.ts` | `src/core/selection/boundary.ts` | adapt | `ea5c91d` | | Cell grid lines of a cell mask over its rectangle instead of a document-sized bit mask |
| `src/core/selection/commands.ts` | `src/core/selection/commands.ts` | adapt | `ea5c91d` | | Commands on `MapSession.tileSelection` of one map of the project (`touched.mapId`); Select None instead of Deselect |
| `src/core/selection/mask.ts` | `src/core/selection/mask.ts` | adapt | `ea5c91d` | | Cell masks: the model's `Region` (a rectangle of cells, one byte a cell) instead of a document-sized bit mask; conversions to and from `core/fill` row spans |
| `src/core/selection/operations.ts` | `src/core/selection/operations.ts` | adapt | `ea5c91d` | | Cell masks over any rectangles of the map; invert and select all over the map's cells |
| `src/core/sprite/animation/expandTag.ts` | `src/core/animation/expandTag.ts` | verbatim | `ea5c91d` | `b72b0e96d9ed95b79d090f436e7b070752fb28438f162fcbccda5ca84cdadf0b` | |
| `src/core/sprite/animation/index.ts` | `src/core/animation/index.ts` | verbatim | `ea5c91d` | `4f38e8b4add97270be649f06776753a8fa0d2d01fee8f27bfdee2f9bbde93897` | |
| `src/core/sprite/animation/playbackClock.ts` | `src/core/animation/playbackClock.ts` | verbatim | `ea5c91d` | `b2d057b570c42f31d91f6cffb436f2287904224ad07eaaedaee7e8959cf30d9b` | |
| `src/core/sprite/cels/celPlan.ts` | `src/core/cels/celPlan.ts` | verbatim | `ea5c91d` | `2270ed7706e8e526ad398919f231af7871fa4417507c5cc4d64f0d5847304a3b` | |
| `src/core/sprite/cels/commands.ts` | `src/core/cels/commands.ts` | verbatim | `ea5c91d` | `2941c46111b22073380bcff2c1cff0b1d0df6faddec62d4e4132ff7a6fee29b8` | |
| `src/core/sprite/cels/errors.ts` | `src/core/cels/errors.ts` | verbatim | `ea5c91d` | `e6078acb719093e9fcd1d584f61d8b7fec5fca1644acfb1d6bf620b63f2fb995` | |
| `src/core/sprite/cels/index.ts` | `src/core/cels/index.ts` | verbatim | `ea5c91d` | `6c3cfcefb0fd14c4c3f3c4a77d081e044158844a2273d983fc55fffc60fac9d4` | |
| `src/core/sprite/cels/orderedMap.ts` | `src/core/cels/orderedMap.ts` | verbatim | `ea5c91d` | `5ef2a6aa640827dab9656019e50d824cf8c16de525e076573b86cb8414e159f2` | |
| `src/core/sprite/composite/blend.ts` | `src/core/composite/blend.ts` | verbatim | `3c55bf9` | `893e5538067fd95e8a8bca7f01aa6a07e03403c47ee93e8e9cf20c5180662c41` | |
| `src/core/sprite/composite/compositeFrame.ts` | `src/core/composite/compositeFrame.ts` | verbatim | `6e12e50` | `5b72aa69f45c37c5d1ba382487e758c44d2dbe59558d961314a08ed7381d5e79` | |
| `src/core/sprite/export/atlasFormat.ts` | `src/core/export/atlasFormat.ts` | verbatim | `d0ba9b8` | `92942a7eeee59da17b8df303215f828a24d331786e7faa5b7bb495b6cb836d8f` | |
| `src/core/sprite/export/errors.ts` | `src/core/export/errors.ts` | verbatim | `ea5c91d` | `2fec68b1cb0e8fc0506ce835a93d05e48549dd5dd85556b84c41d87d0adc864b` | |
| `src/core/sprite/export/names.ts` | `src/core/export/names.ts` | verbatim | `ea5c91d` | `72444f549ec41c31853bf1de84540e03be8343be8afa21940a4a65e17ace6db4` | |
| `src/core/sprite/export/pack.ts` | `src/core/export/pack.ts` | verbatim | `ea5c91d` | `507e618ebddc3bb9363ff5599779c478ae6d9ecdd660986ef82629f03b30fcdc` | |
| `src/core/sprite/export/packErrors.ts` | `src/core/export/packErrors.ts` | verbatim | `ea5c91d` | `73a3f90b75e22dab99784872b7422381f870162391e5639001a46658e19ce471` | |
| `src/core/sprite/export/sprite-runtime.ts` | `src/core/export/sprite-runtime.ts` | verbatim | `ea5c91d` | `fbfd33992aa6896ac8ab6444893175e32e2e42a24ab905ad36c2b8f0c7ad1fa3` | |
| `src/core/sprite/export/validateAtlas.ts` | `src/core/export/validateAtlas.ts` | verbatim | `ea5c91d` | `563a9afac931a269e6cd979f0cd5758259411a7a62b26666a351a1d151ec944f` | |
| `src/core/sprite/frames/commands.ts` | `src/core/frames/commands.ts` | verbatim | `ea5c91d` | `60ccb5066a61eaac2c2ced1bb04db68c77093b645ac0fbc25cd5d5f021bd6f99` | |
| `src/core/sprite/frames/errors.ts` | `src/core/frames/errors.ts` | verbatim | `ea5c91d` | `e48e004b7d9b18ad6d248d9f73d5031743cac9131e2ac999e308438b767ea9b6` | |
| `src/core/sprite/frames/index.ts` | `src/core/frames/index.ts` | verbatim | `ea5c91d` | `54421fcc59da187033e3a900a0162812c2d13f12388a392ea0a48c50c4ea0278` | |
| `src/core/sprite/history/allocate.ts` | `src/core/history/allocate.ts` | verbatim | `ea5c91d` | `7184ba4197f39d9b1cad8b26875b505d04a68a913b4b69676178e60366add57e` | |
| `src/core/sprite/history/chained.ts` | `src/core/history/chained.ts` | verbatim | `ea5c91d` | `dbf232c472a81b500ac50a53667daec1425f6e499023be0b507c6c33670b9418` | |
| `src/core/sprite/history/command.ts` | `src/core/history/command.ts` | verbatim | `ea5c91d` | `be3def30f56f5b67c8afc3bed0bcbbafac15bd6ef191534eec4c4f2c5d590288` | |
| `src/core/sprite/history/errors.ts` | `src/core/history/errors.ts` | verbatim | `ea5c91d` | `8d4592872de46e1c413dc540d797a24ef1281f4164340970c308996a41e85130` | |
| `src/core/sprite/history/history.ts` | `src/core/history/history.ts` | verbatim | `ea5c91d` | `80edff1e6ff56b92bf40e6712d884c75f6c73e28ba42bbe791f1cf731083bacb` | |
| `src/core/sprite/history/index.ts` | `src/core/history/index.ts` | verbatim | `ea5c91d` | `cff5290416419ee7277ea96d9f0fdc81326f251290b9d0fa176e090002a7ca4a` | |
| `src/core/sprite/history/pixelPatch.ts` | `src/core/history/pixelPatch.ts` | verbatim | `ea5c91d` | `f827538a45c03bb8382986604d847f882ce8c48289fbbda78f18a07afbb0e580` | |
| `src/core/sprite/history/transaction.ts` | `src/core/history/transaction.ts` | verbatim | `ea5c91d` | `eee05e1c45bdf7d297e87fb29f443908292109c8d3e326ebb3725e97bba15ff2` | |
| `src/core/sprite/model/createDocument.ts` | `src/core/model/createDocument.ts` | verbatim | `ea5c91d` | `8c3355ca03c6d791093440ffd2d83e3f94542f8d355cd939dacd029742222293` | |
| `src/core/sprite/model/defaultPalette.ts` | `src/core/model/defaultPalette.ts` | verbatim | `ea5c91d` | `c0b9e2d8c49af709d876455c9fd242925021c0d3aa61e5b68e1aa0a033cf693c` | |
| `src/core/sprite/model/defaults.ts` | `src/core/model/defaults.ts` | verbatim | `ea5c91d` | `4533c66242fab7e4312344752a421b8e3b27f967ed96693c2bc30e0cbb89975e` | |
| `src/core/sprite/model/ids.ts` | `src/core/model/ids.ts` | verbatim | `ea5c91d` | `d2048173b54881c59783b9d5c68ee2f3beeffe64db318a4d11feb893895e5f0b` | |
| `src/core/sprite/model/index.ts` | `src/core/model/index.ts` | verbatim | `ea5c91d` | `8f7cfb56bec8728df06e1cb2085d40fe16c017c91a6c7ef31312aaad6982017b` | |
| `src/core/sprite/model/invariants.ts` | `src/core/model/invariants.ts` | verbatim | `ea5c91d` | `685aa5db2462177f37bf38570186a6b1fb3d9da320a98532ad596dd00b0f3ca4` | |
| `src/core/sprite/model/limits.ts` | `src/core/model/limits.ts` | verbatim | `ea5c91d` | `c9b830952556d052cac41fb9f17d6221f2c2c89e83dc213ab065c9725039b4c5` | |
| `src/core/sprite/model/queries.ts` | `src/core/model/queries.ts` | verbatim | `ea5c91d` | `7d448563bfed8d318e4240385f5d64b991e410f0a600b21f37efb72e90efb872` | |
| `src/core/sprite/model/types.ts` | `src/core/model/types.ts` | verbatim | `ea5c91d` | `e33b8b6714ff342562c23b6b963add4207c91093455a40caa9130c46b31f96a8` | |
| `src/core/sprite/pixels/buffer.ts` | `src/core/pixels/buffer.ts` | verbatim | `ea5c91d` | `5ead4f2e13ad8249972242340bbbe8bfd3b71a4bcb5e075ca46cc0276807486d` | |
| `src/core/sprite/pixels/index.ts` | `src/core/pixels/index.ts` | verbatim | `ea5c91d` | `338af67efca2a31a448d4d14188df8ffcbdf4f57580d3ffb55b806d497b2c91f` | |
| `src/core/sprite/pixels/transform.ts` | `src/core/pixels/transform.ts` | verbatim | `ea5c91d` | `7ea0c96485aeccecf1f2a98d55adb84bc2d401d9d7d98e2519b214e700ebe9fd` | |
| `src/core/sprite/png/decode.ts` | `src/core/png/decode.ts` | verbatim | `ea5c91d` | `923b8353b8386415b72751d968f0c3c85030e14a6ff69bdfdf34f1f1af52d612` | |
| `src/core/sprite/png/encode.ts` | `src/core/png/encode.ts` | verbatim | `ea5c91d` | `d50020dd5c13da77885b651e66ce4af26e1f88c7e6fc60998cc1ac344dc1fb62` | |
| `src/core/sprite/png/errors.ts` | `src/core/png/errors.ts` | verbatim | `ea5c91d` | `ca62993364a90980ff960025b2c1e44f70acee4d178d6a329aecc6bcadddcdde` | |
| `src/core/sprite/png/index.ts` | `src/core/png/index.ts` | verbatim | `ea5c91d` | `4b4b9eaae82b94e5ebb1cf20b3d503737d9dd560793f9fec68ecd7d3e4a63a4d` | |
| `src/core/sprite/project/deserialize.ts` | `src/core/project/deserialize.ts` | verbatim | `ea5c91d` | `1470409d9327a147e83fd0fa18dbc105a1f970cb5dc9fef7cf0925ad82ca57cf` | |
| `src/core/sprite/project/docFromJson.ts` | `src/core/project/docFromJson.ts` | verbatim | `ea5c91d` | `1995c6b98feb8184a41518007e5e02c9f5c4a7d0805d94a94858453b471e6831` | |
| `src/core/sprite/project/errors.ts` | `src/core/project/errors.ts` | verbatim | `ea5c91d` | `0c38e297d087bf13acb2355cc1d5eca200e712fdd037e71d23c3de8a816558ba` | |
| `src/core/sprite/project/format.ts` | `src/core/project/format.ts` | verbatim | `d0ba9b8` | `0859796cf74c08c7ecc22f7a3bda487025435ab881936c7de89655869396af7e` | |
| `src/core/sprite/project/json.ts` | `src/core/project/json.ts` | verbatim | `ea5c91d` | `ffb6dfa988fa5062d550a72fa888287e0d090eed73691326228ad845e1b7ed95` | |
| `src/core/sprite/project/manifest.ts` | `src/core/project/manifest.ts` | verbatim | `ea5c91d` | `a086f3c5ea8852cc822fd3c449193977b7cdbdab2e4f9ebd2cc0744dc9e58771` | |
| `src/core/sprite/project/migrations.ts` | `src/core/project/migrations.ts` | verbatim | `ea5c91d` | `7d37d8e4b1a2ef789d878fd3cfe247eae42b4b7513a6543b9dbb2b05a402698c` | |
| `src/core/sprite/project/png.ts` | `src/core/project/png.ts` | verbatim | `ea5c91d` | `7458385e6136b6acd0ea7c0870b56ae825c3d1902f15840af2f5f973b9f3db21` | |
| `src/core/sprite/project/schema.ts` | `src/core/project/schema.ts` | verbatim | `ea5c91d` | `c4b697256a4d319d08e2bc4b644a65d0f4e9585633c6c8bf8c6ed445f23bf3bd` | |
| `src/core/sprite/project/zip.ts` | `src/core/project/zip.ts` | verbatim | `ea5c91d` | `c77aee663b3964e6e2012257dfb9f3fbacf3c685b30ea2c1e58c9fd090b1a7ad` | |
| `src/core/sprite/tags/commands.ts` | `src/core/tags/commands.ts` | verbatim | `ea5c91d` | `39432e0ea2f52efe72d10d9b37e0dc4709d1c1ce34aeff8d6991631c3a538b6f` | |
| `src/core/sprite/tags/errors.ts` | `src/core/tags/errors.ts` | verbatim | `ea5c91d` | `c170d18fa238b0a336594996415b8769df3506216b6b89bc553f1384c372bc62` | |
| `src/core/sprite/tags/follow.ts` | `src/core/tags/follow.ts` | verbatim | `ea5c91d` | `47cf22e4671f43122f3616efbc40720fd4318d7a8f13d41538be09e9dc32504a` | |
| `src/core/sprite/tags/index.ts` | `src/core/tags/index.ts` | verbatim | `ea5c91d` | `53cd62d1e8e1e5e8c601723b38f0bb7f67f20e70ee718c2e51c31d15fe779210` | |
| `src/core/sprite/tags/tagList.ts` | `src/core/tags/tagList.ts` | verbatim | `ea5c91d` | `2645ecaec4b30ada632365a047357c797a1ede9145dee5ebc18d7c1e91ddcdf6` | |
| `src/engine/testing/readCanvas.ts` | `src/engine/testing/readCanvas.ts` | verbatim | `ea5c91d` | `27de8812f006a47624b87f2095afcf25c353461832890a3afea774af1951f7f0` | |
| `src/engine/viewport/checker.ts` | `src/engine/viewport/checker.ts` | adapt | `ea5c91d` | | The image is one block of 16 × 16 squares (`ed:checker`, ENGINE §3) drawn as a grid of quads, not the whole document; `ViewportChecker` is defined here; adds `checkerBlock`, `checkerColourAt`, `checkerMean`; `checkerSpec` takes the checker alone |
| `src/import-meta.d.ts` | `src/import-meta.d.ts` | adapt | `ea5c91d` | | The TE-066 comment on `SERVICE_WORKER` |
| `src/main.tsx` | `src/main.tsx` | adapt | `ea5c91d` | | Renders `App` in a root that sets `<html data-app-ready>` once committed; the service worker start as the sprite editor's, with TE-066 comments |
| `src/raw.d.ts` | `src/raw.d.ts` | verbatim | `ea5c91d` | `b35d4d2d9cf5cfd50c415c801c3f0e0ad000f4bb30009520db02368b12eec131` | |
| `src/ui/App.tsx` | `src/ui/App.tsx` | adapt | `ea5c91d` | | On `@ngne/editor-ui`: `UiRoot` with the editor UI instance (`src/app/editorUi.ts`) and its keymap, `SurfaceHost` for the surfaces, the WebGPU gate (`useWebGpuSupport`, time-limited) and the window-size gate (`useWindowTooSmall`); the shell is `EditorShell`; the gallery route shows the package's gallery (`galleryRoute.tsx`); test hooks of the instance (TE-007); the notices shown as toasts, as `FileWorkflows` shows them (TE-028); file workflows and the pixel-memory warning are left out |
| `src/ui/autosave/RecoveryDialog.tsx` | `src/ui/autosave/RecoveryDialog.tsx` | adapt | `ea5c91d` | | Projects: map count and up to 4 map thumbnails per row; a recovered project closes the dialog |
| `src/ui/autosave/recovery.css` | `src/ui/autosave/recovery.css` | adapt | `ea5c91d` | | Name, details and a row of map thumbnails stacked in the text column |
| `src/ui/autosave/recovery.dialog.tsx` | `src/ui/autosave/recovery.dialog.tsx` | adapt | `ea5c91d` | | Comment names TE-048 |
| `src/ui/colour/ColourPicker.tsx` | `src/ui/colour/ColourPicker.tsx` | adapt | `ea5c91d` | | Edits one colour given by its caller (`value`, `onChange`) instead of the editor store's foreground and background, with either button as the sprite editor's `single` panel; the colour and its HSV live in a store of the panel's own, which follows `value`; `unset` reports the first edit even when it gives `value` (a colour of "None"); no `store` or `single` props (DESIGN §3.3) |
| `src/ui/colour/cancelContextMenu.ts` | `src/ui/colour/cancelContextMenu.ts` | verbatim | `ea5c91d` | `9c1041c45ee133476335ca53e92e1882d5ea79b3d6139c5a665466cc920242af` | |
| `src/ui/colour/colourPicker.css` | `src/ui/colour/colourPicker.css` | verbatim | `ea5c91d` | `99a9d989a8409246bfd017f3e104db21c144428e49d0740f6bf1fa5272af2cd6` | |
| `src/ui/colour/pickerEdits.ts` | `src/ui/colour/pickerEdits.ts` | adapt | `ea5c91d` | | Edits a `ColourStore` (the panel's colour 0xRRGGBBAA with its HSV, `PickerColour`) instead of a colour slot of the editor store: same functions without the `slot` parameter; `ColourStore` and `PickerColour` instead of `EditorStore` |
| `src/ui/colour/pickerMath.ts` | `src/ui/colour/pickerMath.ts` | adapt | `ea5c91d` | | `Hsv` from `@ngne/editor-ui/colour` instead of `core/color` |
| `src/ui/export/AtlasThumbnail.tsx` | `src/ui/export/AtlasThumbnail.tsx` | adapt | `ea5c91d` | | Shows a packed tileset in the Export dialog (DESIGN §3.3): takes `ExportPreviewAtlas` of `core/export` (the PNG the export writes, its size, its distinct rectangles) instead of a `PixelBuffer` and `AtlasMeta`, and has the browser decode the PNG (`createImageBitmap`); the distinct rectangles are found in `core/export` (`preview.ts`) instead of here; a 240 × 160 box, as several show at once; `data-export-atlas` on the `<figure>`, holding the tileset's export name, instead of on the `<canvas>`; the caption and the accessible name name the file |
| `src/ui/export/ExportOverwriteDialog.tsx` | `src/ui/export/ExportOverwriteDialog.tsx` | adapt | `ea5c91d` | | Asked before the first write into a folder that is not the project's (SPEC §10.2): names the project of the folder's marker, or says the folder has none; the request names the project being exported instead of a document |
| `src/ui/export/export.css` | `src/ui/export/export.css` | adapt | `ea5c91d` | | The Export dialog's columns take the file list's share (1 : 1.2); `.export-atlas` gets `max-width: 100%`; rules added for the export name field (`.export-dialog__text`), the file groups and their headings, the row of atlas thumbnails and the "making" line; the file list does not scroll on its own (the dialog's body does); no ID list, warning or frame PNG rules |
| `src/ui/export/export.dialog.tsx` | `src/ui/export/export.dialog.tsx` | adapt | `ea5c91d` | | The Export dialog (`export`, TE-054) and the overwrite question (`export-overwrite`); no frame PNG dialog |
| `src/ui/file/FileWorkflows.tsx` | `src/ui/file/FileWorkflows.tsx` | adapt | `ea5c91d` | | Installs the file workflows, autosave (TE-048) and the launch queue (TE-066); the notice toasts are `App`'s (TE-028) |
| `src/ui/file/file.dialog.tsx` | `src/ui/file/file.dialog.tsx` | adapt | `ea5c91d` | | Adds the Save / Discard / Cancel question and the New Project dialog |
| `src/ui/import/PixelCanvas.tsx` | `src/ui/import/PixelCanvas.tsx` | adapt | `ea5c91d` | | `PixelBuffer` from `core/codec`, which re-exports the `core/sprite` type (only `core/` imports `core/sprite`, DESIGN §3.1) |
| `src/ui/import/SourcePane.tsx` | `src/ui/import/SourcePane.tsx` | adapt | `ea5c91d` | | Grid overlay of the tileset import: the tiles of the form's tile size, margin and spacing as `core/tileset` cuts them (Tiled's grid, SPEC §6.1); no crop rectangle or pointer drawing; `PixelRect` local |
| `src/ui/import/import.css` | `src/ui/import/import.css` | adapt | `ea5c91d` | | The source pane's rules without the crop; the Import Tileset layout (source left, form right), atlas lists, text fields, warnings; no result pane or drop chooser |
| `src/ui/preferences/PreferencesDialog.tsx` | `src/ui/preferences/PreferencesDialog.tsx` | adapt | `ea5c91d` | | Sections Theme, Checkerboard, Grid (Theme / Custom colour, opacity, swatch), Highlight current layer (opacity) and Autosave (DESIGN §3.3); no onion-skin or import sections |
| `src/ui/preferences/preferences.css` | `src/ui/preferences/preferences.css` | adapt | `ea5c91d` | | Adds `.preferences__swatch` and `.preferences__swatch-colour` for the grid colour preview; header comment cites DESIGN §9 |
| `src/ui/shell/regions/BottomPanel.tsx` | `src/ui/shell/regions/Timeline.tsx` | adapt | `ea5c91d` | | In the timeline's place: tabs Tilesets and Terrains (DESIGN §2), panels empty until TE-025 and TE-043 |
| `src/ui/sprite/EmptyState.tsx` | `src/ui/sprite/EmptyState.tsx` | adapt | `ea5c91d` | | Actions New Project, Open, Import Tiled Map, each disabled while its command is; the list is titled "Recent projects"; styles from `./emptyState.css` |
| `src/ui/sprite/PivotGrid.tsx` | `src/ui/sprite/PivotGrid.tsx` | adapt | `ea5c91d` | | Anchor grid of Resize / Offset Map (DESIGN §3.3): the nine anchors are `RESIZE_ANCHORS` of `core/maps` instead of the sprite pivot presets (`ui` does not import `core/sprite`); `Pivot` is declared here and `value` may be null (an offset that is no anchor's: no cell checked); styles from `./pivotGrid.css` instead of `./sprite.css` |
| `src/ui/sprite/emptyState.css` | `src/ui/sprite/sprite.css` | adapt | `ea5c91d` | | Only the `.empty-state` rules, unchanged; the comment names the empty state |
| `src/ui/sprite/pivotGrid.css` | `src/ui/sprite/sprite.css` | adapt | `ea5c91d` | | Only the `.pivot-grid` rules, unchanged; the comment names the anchor grid |
| `src/ui/sprite/pivotGridKeys.ts` | `src/ui/sprite/pivotGridKeys.ts` | adapt | `ea5c91d` | | Counts `RESIZE_ANCHOR_COLUMNS` and `RESIZE_ANCHORS` of `core/maps` instead of the sprite pivot presets |
| `tests/e2e/cleanup-licences.spec.ts` | `tests/e2e/licences.spec.ts` | adapt | `4987001` | | This repo's helpers (`openEditor`, `openMenu`, `menuItem`); opened with no project open; this editor's title and libtiled notice |
| `tests/e2e/harness/te-001-smoke.html` | `tests/e2e/harness/smoke.html` | adapt | `ea5c91d` | | Title and script name |
| `tests/e2e/harness/te-001-smoke.ts` | `tests/e2e/harness/smoke.ts` | adapt | `ea5c91d` | | Ticket ID in the comment; both far edges of the rect read; status read before the renderer is disposed |
| `tests/e2e/harness/te-003-boundary.html` | `tests/e2e/harness/se-006-boundary.html` | adapt | `ea5c91d` | | Ticket name |
| `tests/e2e/harness/te-003-boundary.tsx` | `tests/e2e/harness/se-006-boundary.tsx` | adapt | `ea5c91d` | | Ticket name; `window.te003Repaired` declared; opens a new project first (TE-047); the editor's `EditorShell` in `@ngne/editor-ui`'s `UiRoot` with the editor UI instance |
| `tests/e2e/harness/te-007-chords.html` | `tests/e2e/harness/se-007-keymap.html` | adapt | `ea5c91d` | | Ticket name |
| `tests/e2e/harness/te-007-chords.tsx` | `tests/e2e/harness/se-007-keymap.tsx` | adapt | `ea5c91d` | | Probes of DESIGN §10.3 with the layer-kind and marker-selection conditions; a bottom-panel cell instead of a timeline cell; `?probe` mode for the owner check lists the chords received; on `@ngne/editor-ui`'s `AppShell` and primitives, with an instance of its own (`createEditorUi`) |
| `tests/e2e/harness/te-007-design-keys.ts` | `tests/e2e/se-007-spec-keys.ts` | adapt | `ea5c91d` | | Parses the Key / Context / Action / Source table of DESIGN §10.3: this editor's contexts, the layer-kind and marker-selection conditions, digit ranges, `[ ]`; pure, for the browser |
| `tests/e2e/support/wait.ts` | `tests/e2e/se-006-support.ts`, `se-012-support.ts`, `se-022-support.ts` | adapt | `ea5c91d` | | `openShell` → `openApp` on `data-app-ready`; `afterFrames` as is; `framesSubmitted` and `stableSize` added |
| `tests/e2e/te-001-smoke.spec.ts` | `tests/e2e/se-001-smoke.spec.ts` | adapt | `ea5c91d` | | App start on `data-app-ready`, title and the shell's seven regions in `#root`; engine version 0.5.0; TE-001 harness and both far edges |
| `tests/e2e/te-003-boundary.spec.ts` | `tests/e2e/se-006-boundary.spec.ts` | adapt | `ea5c91d` | | This shell's regions; the bottom panel, the Maps section and the dock splitter checked in place of the timeline, palette, tool rail and empty state |
| `tests/e2e/te-003-notices.spec.ts` | `tests/e2e/se-006-notices.spec.ts` | adapt | `ea5c91d` | | Product name checked; the WebGPU-required notice only, no fixed-time waits |
| `tests/e2e/te-003-support.ts` | `tests/e2e/se-006-support.ts` | adapt | `ea5c91d` | | This shell's regions; waits through `openApp`; axe helper for serious and critical violations; only the helpers TE-003 uses |
| `tests/e2e/te-007-chords.spec.ts` | `tests/e2e/se-007-keymap.spec.ts` | adapt | `ea5c91d` | | DESIGN §10.3 table; the bottom panel for the `panel` context; gesture and marker cases; `[`, `]` keys |
| `tests/e2e/te-007-design-keys.ts` | `tests/e2e/se-007-spec-keys.ts` | adapt | `ea5c91d` | | Reads docs/DESIGN.md for the parser in `harness/te-007-design-keys.ts` |
| `tests/e2e/te-007-focus.spec.ts` | `tests/e2e/se-007-focus.spec.ts` | adapt | `ea5c91d` | | Two cases: Shift+F6 from outside every region, and which element of a region takes the focus |
| `tests/e2e/te-007-menus.spec.ts` | `tests/e2e/se-007-menus.spec.ts` | adapt | `ea5c91d` | | DESIGN §5 menus and items checked in full; Hide Bottom Panel from the menu; no planned-item takeover or late-close cases |
| `tests/e2e/te-007-support.ts` | `tests/e2e/se-007-support.ts` | adapt | `ea5c91d` | | One project per window: `rename` runs on the app's history, no `openSession`; `settleTimers` |
| `tests/e2e/te-007-undo.spec.ts` | `tests/e2e/se-007-undo.spec.ts` | adapt | `ea5c91d` | | On the app's project; a transaction on a tile layer of a map |
| `tests/e2e/te-008-palette.spec.ts` | `tests/e2e/se-064-command-palette.spec.ts` | adapt | `ea5c91d` | | This editor's commands (`file.newProject` first, Undo on the app's project); probes `te008.*`; no document, New Sprite or search cases; the recent commands by their key and across a reload only |
| `tests/e2e/te-008-preferences.spec.ts` | `tests/e2e/se-064-preferences.spec.ts` | adapt | `ea5c91d` | | This editor's sections (Theme, Checkerboard, Grid, Highlight current layer, Autosave) and the grid swatch; the view preferences of SPEC §3 added |
| `tests/e2e/te-008-sheet.spec.ts` | `tests/e2e/se-064-shortcut-sheet.spec.ts` | adapt | `ea5c91d` | | DESIGN §5 menus; probes `te008.*`; no case for where `?` acts |
| `tests/e2e/te-008-support.ts` | `tests/e2e/se-064-support.ts`, `se-008-support.ts` | adapt | `ea5c91d` | | This editor's keys (SUITE §7); `field`, `setNumber`, `dialogButton` from se-008-support; no `spyOnCommands`, themes or audit |
| `tests/e2e/te-047-support.ts` | `tests/e2e/se-047-support.ts` | adapt | `ea5c91d` | | The OPFS picker stub only, every permission granted, with the suggested names recorded; File System Access taken away as `se-041-support.ts` does; this editor's project, New Project dialog, empty state and dialogs |
| `tests/e2e/te-048-autosave.spec.ts` | `tests/e2e/se-042-recovery.spec.ts` | adapt | `ea5c91d` | | A project instead of a document: recovery in the next window, the second window, a one-map edit, Discard and Close Project; session state restored on Open; no float or reference cases |
| `tests/e2e/te-048-support.ts` | `tests/e2e/se-042-support.ts` | adapt | `ea5c91d` | | This editor's database and stores (`entries`, `pixels`, thumbnails); no write spy (the worker writes) and no document builder |
| `tests/e2e/te-066-launch.spec.ts` | `tests/e2e/se-072-launch.spec.ts` | adapt | `ea5c91d` | | OPFS file handles in the launch stub; one project per window: a later launch asks Save / Discard / Cancel and replaces the project; a launch without a project file is reported |
| `tests/e2e/te-066-offline.spec.ts` | `tests/e2e/se-072-offline.spec.ts`, `se-072-update.spec.ts` | adapt | `ea5c91d` | | The production build reloaded offline and New Project run, instead of the golden path; the update test without autosave recovery, with the old caches checked: this app's go, the sprite editor's and another app's stay; Open Source Licences shown offline |
| `tests/e2e/te-066-support.ts` | `tests/e2e/se-072-support.ts` | adapt | `ea5c91d` | | Production builds only (no test-hook build, base path or document summary); builds one after another; `openBuilt`, `cacheNames`, `workerState` |
| `tests/perf/README.md` | `tests/perf/README.md` | adapt | `ea5c91d` | | Running rules only; records under `docs/evidence/`; budgets live in ENGINE §6 and SPEC §14; `PERF_SUFFIX`, `PERF_ENV`, `PERF_OUT`, the reference-row runner and the Perf workflow (TE-064) |
| `tests/perf/record.ts` | `tests/perf/record.ts` | adapt | `ea5c91d` | | Records under `docs/evidence/` (or `PERF_OUT`); references to this repo's docs and ids; `PERF_SUFFIX` and `PERF_ENV` (TE-064) |
| `tests/unit/te-001-dependencies.test.ts` | `tests/unit/se-001-dependencies.test.ts` | adapt | `ea5c91d` | | Compares with the SUITE §5 tables and the lockfile |
| `tests/unit/te-001-layers.test.ts` | `tests/unit/se-001-lint-boundaries.test.ts` | adapt | `ea5c91d` | | RULES 4 cases; the same code passes in `src/engine` |
| `tests/unit/te-002-fixtures/golden-v1.ngsprite.d/` | `tests/unit/se-040-fixtures/golden-v1.ngsprite` | verbatim | `ea5c91d` | `9e1e15076393d05f99322dfdd866133d191fe6e0cca3cdefd0b710b55ee05044` | Stored unpacked; `tests/support/ngsprite.ts` packs it into these bytes |
| `tests/unit/te-006-history.test.ts` | `tests/unit/se-004-history.test.ts` | adapt | `ea5c91d` | | Project session and cell patches instead of a document and pixel patches; map of each entry, verifier, composite and `mergeTouched` cases added |
| `tests/unit/te-006-support.ts` | `tests/unit/se-004-support.ts` | adapt | `ea5c91d` | | Session with one map, one tile layer and one tileset; `paintRect` writes cells; allocators return `ArrayBuffer` |
| `tests/unit/te-006-transaction.test.ts` | `tests/unit/se-004-transaction.test.ts` | adapt | `ea5c91d` | | Cell writes on a tile layer instead of pixels on a cel image: 12 bytes a changed cell, no clip mask or cel creation; invariant-breaking commit and `cellPatchCommand` cases added |
| `tests/unit/te-008-commands.test.ts` | `tests/unit/se-064-commands.test.ts`, `se-064-palette.test.ts`, `se-064-shortcut-sheet.test.ts` | adapt | `ea5c91d` | | DESIGN §10.3 chords checked on the registry (no key-table parser); `inPanel`; the order of the key contexts, the panel selector and the keys of a tab; the palette and sheet models over the app's registry only; against `@ngne/editor-ui`'s public API |
| `tests/unit/te-008-preferences.test.ts` | `tests/unit/se-064-preferences.test.ts` | adapt | `ea5c91d` | | This editor's fields, ranges and defaults; corrupt and older records; the view preferences of SPEC §3; no hex colour text cases |
| `tests/unit/te-047-support.ts` | `tests/unit/se-041-support.ts` | adapt | `ea5c91d` | | The memory disk, fake handles and platform kept (fewer counters); the questions answered from lists; the codec of `core/project` in place of the worker; a store of one project |
| `tests/unit/te-048-autosave.test.ts` | `tests/unit/se-042-autosave.test.ts` | adapt | `ea5c91d` | | One project of maps, tilesets and images; the store spy counts entry and pixel puts; the snapshot round trip through `serialize`; recovery into the window |
| `tests/unit/te-048-support.ts` | `tests/unit/se-042-autosave.test.ts` | adapt | `ea5c91d` | | `MemorySnapshots` of that test with entries and pixels instead of images and sources; cell and tileset edits as commands |
| `tests/unit/te-066-pwa.test.ts` | `tests/unit/se-072-pwa.test.ts` | adapt | `ea5c91d` | | Manifest fields, colours, icons and favicon checked; the tile-grid mark; launch cases for one project per window; the precache patterns include the licences file; the worker's cache and message names through `@ngne/editor-ui/pwa`'s public API (`cacheName`, `pwaNames`); no worker routing, update flow or toast cases |
| `tests/unit/te-067-guide.test.ts` | `tests/unit/se-073-guide.test.ts` | adapt | `ea5c91d` | | The guide's example is compiled against `@ngne/core` 0.5.0 and a generated runtime instead of compared with a fixture |
| `tests/unit/te-067-links.test.ts` | `tests/unit/se-073-links.test.ts` | adapt | `ea5c91d` | | Ticket name; fixture `git add` with `core.autocrlf=false` |
| `tsconfig.json` | `tsconfig.json` | verbatim | `ea5c91d` | `4dd0bfb34ca25b40ad4fc39e95876e50fad6ebdced165919618156742e15081e` | |
| `tsconfig.node.json` | `tsconfig.node.json` | adapt | `ea5c91d` | | `src/gifenc.d.ts` dropped; `allowImportingTsExtensions` as at `4987001` |
| `vite.config.ts` | `vite.config.ts` | adapt | `ea5c91d` | | Ports 5183/4183 (strict); the `NGNE_CORE_DIR` engine alias; manifest names of SUITE §1, exported as `manifest` for the unit test, its colours from `@ngne/editor-ui`'s stylesheet; file handler `.ngtilemap` (`application/x-ngtilemap`); base path from the deploy build; the About dialog's build facts (`appInfoDefines`) and the licences file from `@ngne/editor-ui`'s `generateLicences`, with rolldown and vite as build packages, its web-worker plugin and its service-worker check (`serviceWorkerPlugin`); `txt` precached, the patterns exported as `precachePatterns`; the code-unit icon sort and `String.raw` in `tokenColour` as at `4987001`; no `gifenc` alias |
| `vitest.config.ts` | `vitest.config.ts` | adapt | `ea5c91d` | | Defines the About dialog's build facts (`appInfoDefines` of `@ngne/editor-ui/about/build`), as `vite.config.ts` does, for the unit tests that load the editor UI instance |
| `vitest.perf.config.ts` | `vitest.perf.config.ts` | verbatim | `ea5c91d` | `09675eb8bb88964f2e553c15966b99ced61c8910e3363731e977aa05d1955c9c` | |

## Code taken in part from the sprite editor

Files of this editor that took some code from a sprite editor file and are otherwise this
editor's own. Measured on 2026-11-16 as the distinct lines of 30 characters or more that the
file shares with the `se/` file at `ea5c91d`; the commit a part was taken from was not recorded
when it was taken. The sprite editor lists none of these sources as derived from a third party:
all are the owner's MIT code.

| Path | `se/` path | Shared lines | What was taken |
| ---- | ------------ | ------------ | -------------- |
| `src/app/export/exportProject.ts` | `src/app/export/exportWorkflows.ts` | 50 | The folder choice, permission and storage time-out steps of the export |
| `src/app/preview/mountPreview.ts` | `src/app/preview/mountPreview.ts` | 18 | Mounting the preview stage and following its size |
| `src/app/tilesets/import/tilesetDrop.ts` | `src/app/file/install.ts` | 16 | The drag-over and drop handlers |
| `src/core/project/errors.ts` | `src/core/project/errors.ts` | 16 | The project error class, its options and `quoted` |
| `src/core/project/json.ts` | `src/core/project/json.ts` | 42 | `parseJson`, `encodeJson` and the checked JSON reader |
| `src/core/project/manifest.ts` | `src/core/project/manifest.ts` | 11 | Writing and reading the manifest entry |
| `src/core/runtime/runtime.ts` | `src/core/export/validateAtlas.ts` | 25 | The atlas checks' helpers (`quoted`, `shown`, `at`, `object`, `member`, `integer`); shipped in the generated `ngne-tilemap.ts` under MIT-0 |
| `src/engine/preview/demandScheduler.ts` | `src/engine/preview/demandScheduler.ts` | 21 | The demand-driven frame scheduler |
| `src/engine/preview/previewGame.ts` | `src/engine/NgnePreview.ts` | 87 | The preview game's instance, probe, retry and canvas handling |
| `src/ui/export/ExportDialog.tsx` | `src/ui/export/ExportDialog.tsx` | 30 | `formatSize`, the section layout and the destination row |
| `src/ui/layers/LayerProperties.tsx` | `src/ui/timeline/LayerProperties.tsx` | 18 | The popover host and its anchor |
| `src/ui/preview/PreviewPanel.tsx` | `src/ui/preview/PreviewPanel.tsx` | 18 | The preview stage and row |
| `tests/e2e/te-003-shell.spec.ts` | `tests/e2e/se-006-shell.spec.ts` | 24 | The layout checks of the shell's regions |
| `tests/e2e/te-013-devices.ts` | `tests/e2e/se-011-toolkit.ts` | 14 | Tracking the GPU devices a page creates |
| `tests/e2e/te-047-save-open.spec.ts` | `tests/e2e/se-041-files.spec.ts` | 20 | Download, file chooser and drop steps |
| `tests/e2e/te-065-axe.spec.ts` | `tests/e2e/se-071-axe-shell.spec.ts` | 49 | The accessibility checks of menus, submenus and popovers |
| `tests/e2e/te-065-keyboard.spec.ts` | `tests/e2e/se-071-keyboard.spec.ts` | 97 | The keyboard reach checks of the command palette and menus |
| `tests/e2e/te-065-support.ts` | `tests/e2e/se-071-support.ts` | 214 | The audit helpers: start-up, commands, file choosers, axe and layout checks |
| `tests/e2e/te-065-targets.spec.ts` | `tests/e2e/se-071-layout.spec.ts` | 43 | The target-size and layout checks |
| `tests/perf/browser.ts` | `tests/perf/se-024-playback.perf.ts` | 21 | Starting the browser with a GPU and a free port |
| `tests/unit/te-002-sprite-core.test.ts` | `tests/unit/se-040-support.ts` | data | `FIRST_FRAME_COMPOSITE`, the composite of the golden file's first frame |

## Tiled source named or read

Tiled's editor (<https://github.com/mapeditor/tiled>, GPL-2.0-or-later outside its BSD-2-Clause
`src/libtiled`) is followed for behaviour only. Until 2026-11-15 the comments, test names or specs
of the files below named classes, functions, members or files of Tiled's source; where the second
column says so, they also said that its source had been read at tag `v1.12.2` to confirm a detail.
On 2026-11-15 those names and claims were replaced by behaviour wording. No approval to read
Tiled's source is on record, so the reading is treated as not approved. Comments that credit the
BSD files of `src/libtiled` or qjsonparser (THIRD_PARTY_NOTICES.md) were kept.

The class is that of a pre-classification on 2026-11-16 by reviewers who had not read Tiled's
source, from each file, its earlier versions and the wording change, updated for the changes made
since (Clean-room records, Owner decisions); comparison against Tiled's source was not part of it.
The next full audit confirms or corrects each class (Audits). **Behaviour-dictated**: what the
file does is fixed by results seen when running Tiled, in its manual or in its published formats.
Where a rule was learned from the source first, the row says it is to be confirmed by running
Tiled.

| Path | What the file carried before 2026-11-15 | Class | Reason |
| ---- | --------------------------------------- | ----- | ------ |
| `docs/DESIGN.md` | Names, and a claim that the source was read at tag `v1.12.2` | Behaviour-dictated | Layer drop targets, tree keys, tool keys and the tool set of each layer kind: results seen in Tiled; the keys cite Tiled's published shortcuts page. |
| `docs/FORMAT.md` | Names, and a claim that the source was read at tag `v1.12.2` | Behaviour-dictated (published format; libtiled consulted) | The orientation table, tile placement and bottom-left alignment follow from the drawn output and the published global tile ID bits; the order in which the flags are applied was read in libtiled's renderer (Upstreams). |
| `docs/SPEC.md` | Names, and a claim that the source was read at tag `v1.12.2` | Behaviour-dictated | §5.2 and §5.3 were made behaviour-only on 2026-11-16 (Clean-room records). Open for the next audit: §4.3 describes the ellipse fill by its algorithm (Zingl's, MIT) and the flood fill by a design, not by their output cells, and §8 still names a class of Tiled's source for the Edit Points tool. |
| `src/app/clipboard/clipboard.commands.ts` | Names, and a claim that the source was read at tag `v1.12.2` | Behaviour-dictated | Only a lock refuses Cut; Paste trims the empty border, selects the Stamp Brush and ignores an empty clipboard; Cut acts inside the map. |
| `src/app/layers/layerTree.ts` | Names, and a claim that the source was read at tag `v1.12.2` | Behaviour-dictated | Where a layer dropped on a group lands, as Tiled's Layers view shows. Learned first from the source: to be confirmed by running Tiled. |
| `src/app/markers/create/markerCreate.tools.ts` | Names, and a claim that the source was read at tag `v1.12.2` | Behaviour-dictated | A new marker becomes the selection; Shift makes a square from the longer side; a right click finishes; a click on the first point closes. |
| `src/app/markers/markerGeometry.ts` | Names, and a claim that the source was read at tag `v1.12.2` | Behaviour-dictated | A move snaps the least x and y of the moved markers; the topmost hit is taken, the active layer's first while highlighted; Alt makes a band select enclosed markers only. Learned first from the source: to be confirmed by running Tiled. A comment still names a class of Tiled's source. |
| `src/app/markers/markerSelection.ts` | Names | Independent | Tiled was named only to say that selecting adds no undo step. |
| `src/app/markers/markerToolSupport.ts` | Names | Owner decision | The 5 CSS px drag threshold is this project's own value (Owner decisions, 2026-11-16); hit reach and snapping are behaviour or the project's own. |
| `src/app/markers/points/markerPoints.tools.ts` | Names, and a claim that the source was read at tag `v1.12.2` | Behaviour-dictated | A click on empty space first lets go of the chosen point, then of the selection; a double click on an edge inserts a point. A comment still names a class of Tiled's source. |
| `src/app/markers/select/markerSelect.tools.ts` | Names, and a claim that the source was read at tag `v1.12.2` | Behaviour-dictated | Click, Shift and Ctrl, band, move and handle rules, each seen in Tiled; press, then band, move or resize is the generic form of a drag tool. Comments still name a class of Tiled's source. |
| `src/app/properties/propertiesPanel.ts` | Names, and a claim that the source was read at tag `v1.12.2` | Behaviour-dictated | What the Properties view shows after each action is seen in Tiled; the list of actions that take the focus away from a tile was taken from the source. Learned first from the source: to be confirmed by running Tiled. |
| `src/app/selection/tools/selection.tools.ts` | Names, and a claim that the source was read at tag `v1.12.2` | Owner decision | The 5 CSS px drag threshold is this project's own value (Owner decisions, 2026-11-16); a click clears, the magic wand records on release, Select Same Tile adds while dragging, a right click clears. Comments still name classes of Tiled's source. |
| `src/app/selection/tools/selectionMode.ts` | Names | Behaviour-dictated | Shift adds, Ctrl subtracts, Ctrl+Shift intersects, as Tiled's manual gives them; otherwise the sprite editor's copy, with no Aseprite code (Upstreams). A comment still names a function of Tiled's source. |
| `src/app/terrains/terrains.commands.ts` | Names | Independent | Menu items named as Tiled's UI names them, on this project's command registry. |
| `src/app/terrains/terrainsPanel.ts` | Names | Behaviour-dictated | A new set or terrain starts its rename at once; a tile click picks by the set's type. |
| `src/app/tilesets/animation/animationEditor.ts` | Names | Behaviour-dictated | A default frame duration of 100 ms and one undo step per edit, as Tiled's Animation Editor shows. |
| `src/app/tilesets/panel/tilesetPanel.commands.ts` | Names, and a claim that the source was read at tag `v1.12.2` | Behaviour-dictated | `[` and `]` stop at the first and last tileset and are disabled there. |
| `src/app/tilesets/panel/tilesetPanel.ts` | Names, and a claim that the source was read at tag `v1.12.2` | Behaviour-dictated | The tool active after picking tiles and the tab shown after a removal are seen in Tiled; the set of tools that keep a picked stamp was taken from the source. Learned first from the source: to be confirmed by running Tiled. |
| `src/app/tools/eraser/eraser.tools.ts` | Names, and a claim that the source was read at tag `v1.12.2` | Behaviour-dictated | A drag erases the crossed cells, a right drag a rectangle at release, Shift every paintable tile layer. |
| `src/app/tools/fill/bucket.tools.ts` | Names, and a claim that the source was read at tag `v1.12.2` | Behaviour-dictated | Flood the map, then keep the selected cells; nothing from outside the selection; a 1 × 1 stamp equal to the cell fills nothing. The region kept between the hover preview and the press was removed on 2026-11-16 (Owner decisions). |
| `src/app/tools/fill/fillPlan.ts` | Names | Behaviour-dictated | A multi-cell stamp is tiled from the region's top-left cell. |
| `src/app/tools/fill/fillPreview.overlay.ts` | Names | Independent | The drawing follows DESIGN §4 and this project's overlay API. |
| `src/app/tools/fill/shapeFill.tools.ts` | Names | Behaviour-dictated | Shift makes a square, Alt centres on the press, both corners included; in terrain mode the selection cuts the filled shape. Learned first from the source: to be confirmed by running Tiled. |
| `src/app/tools/fill/terrainFill.ts` | Names, and a claim that the source was read at tag `v1.12.2` | Behaviour-dictated | A fill matches its surroundings, leaves cells outside the region unchanged and ignores the selected terrain; it calls the filler written in the clean room (Clean-room records). |
| `src/app/tools/pipeline.ts` | Names | Behaviour-dictated | With a selection, only selected cells are painted. |
| `src/app/tools/stamp/capture.ts` | Names, and a claim that the source was read at tag `v1.12.2` | Behaviour-dictated | A captured stamp is trimmed to its non-empty cells; Ctrl+right press does not capture; a hidden layer takes no press; a locked layer is captured, not cut; Shift at release cuts; the tool stays. |
| `src/app/tools/stamp/placement.ts` | Names, and a claim that the source was read at tag `v1.12.2` | Behaviour-dictated | A stamp is placed by its centre cell and its empty cells are skipped; a placement whose cells meet cells already painted in the stroke is left out. Learned first from the source: to be confirmed by running Tiled. |
| `src/app/tools/stamp/stamp.tools.ts` | Names, and a claim that the source was read at tag `v1.12.2` | Behaviour-dictated | Shift draws a line and Ctrl+Shift an ellipse of stamps; their shapes equal captured output (te-017); the press and release rules with Shift held were taken from the source. Learned first from the source: to be confirmed by running Tiled. |
| `src/app/tools/stamp/stampImage.ts` | Names | Independent | Chunks and time slices are this project's own. |
| `src/app/tools/terrain/brushTerrain.ts` | Names | Independent | The brush follows the terrain selected in the panel. |
| `src/app/tools/terrain/terrainBrush.overlay.ts` | Names | Behaviour-dictated | A preview of the cells a press would leave invalid; the line start is forgotten when the tool is selected. |
| `src/app/tools/terrain/terrainBrush.tools.ts` | Names, and a claim that the source was read at tag `v1.12.2` | Independent (clean room) | Written anew on 2026-11-16 (Clean-room records). |
| `src/app/tools/types.ts` | Names | Independent | Tiled was named only to say that the terrain brush paints across the selection. |
| `src/core/fill/region.ts` | Names | Derived and noticed (Zingl) | The inscribed ellipse follows Zingl's `plotEllipseRect` (MIT, noticed); each row is filled between its outline cells. |
| `src/core/fill/tileFill.ts` | Names, and a claim that the source was read at tag `v1.12.2` | Behaviour-dictated | The stamp is tiled from the region's top-left cell; its empty cells leave cells unchanged. |
| `src/core/layers/layerCommands.ts` | Names, and a claim that the source was read at tag `v1.12.2` | Behaviour-dictated | Layer order for Select Next and Previous, the other layers that Show/Hide Other Layers changes, the row selected after Delete, where Raise and Lower move a layer, default layer names. Learned first from the source: to be confirmed by running Tiled. A comment names a preference that the manual does not list. |
| `src/core/maps/resizeMap.ts` | Names | Behaviour-dictated | Cells clipped, markers kept outside the bounds, image-layer offsets moved, the selection moved, one undo step, the offset range. The order of steps inside was not compared (not permitted). Learned first from the source: to be confirmed by running Tiled. |
| `src/core/markers/markerCommands.ts` | Names | Independent | Tiled's undo steps were named only to say that each edit is one undo step. |
| `src/core/properties/convert.ts` | Names, and a claim that the source was read at tag `v1.12.2` | Behaviour-dictated | Change Type keeps or resets a value as Tiled's Properties view shows; the table was taken from the source. Learned first from the source: to be confirmed by running Tiled. |
| `src/core/runtime/runtime.ts` | Names | Behaviour-dictated (published format; libtiled consulted) | A layer found by name, from the bottom; a bounds-checked cell write named after Tiled's published scripting API. |
| `src/core/selection/commands.ts` | Names | Independent | The sprite editor's copy; Tiled was named only to say that selection changes are undoable. |
| `src/core/selection/copy.ts` | Names | Behaviour-dictated | A copied stamp is the size of the selection's bounding box, with cells outside the selection empty. |
| `src/core/selection/operations.ts` | Names | Independent | The sprite editor's union, subtract and intersect, line for line. |
| `src/core/terrain/analysis.ts` | Names | Derived and noticed (libtiled) | The terrain-set analysis follows libtiled's terrain sets (BSD, noticed). Its completeness flag, which only the earlier filler read, is no longer used. |
| `src/core/terrain/terrainCommands.ts` | Names, and a claim that the source was read at tag `v1.12.2` | Behaviour-dictated | Undo labels, the default set name, terrains after a removed one moving down, tiles without terrain dropped; the default colours are libtiled's (BSD, noticed). |
| `src/core/tileset/animationCommands.ts` | Names | Behaviour-dictated | Each animation edit is one undo step. |
| `src/core/tileset/gridPng.ts` | Names, and a claim that the source was read at tag `v1.12.2` | Behaviour-dictated (published format; libtiled consulted) | Whole tiles only, from the margin and spacing of the published tileset format. |
| `src/core/tmj/gid.ts` | Names | Behaviour-dictated (published format; libtiled consulted) | Flag bits 31 to 28; a tile belongs to the tileset with the largest first GID not above it. |
| `src/core/tmj/objects.ts` | Names | Behaviour-dictated (published format; libtiled consulted) | An instance's members override its template's. |
| `src/core/tmj/properties.ts` | Names | Behaviour-dictated (published format; libtiled consulted) | Template properties first, those the instance sets replaced in place, then the instance's own. |
| `src/core/tmj/tileset.ts` | Names | Behaviour-dictated (published format; libtiled consulted) | The colour key from `transparentcolor`; the corner and edge masks of terrain sets. A comment names a libtiled member (BSD) without a pointer to its notice. |
| `src/core/tmj/tsx.ts` | Names, and a claim that the source was read at tag `v1.12.2` | Behaviour-dictated (published format; libtiled consulted) | TSX attribute and member names of the published formats. |
| `src/ui/maps/ResizeMapDialog.tsx` | Names | Behaviour-dictated | The look of the preview and the clamping of the offsets, as Tiled's dialog shows them. |
| `src/ui/maps/mapDialogs.css` | Names | Independent | Styles from this project's tokens; Tiled named only the dialog. |
| `src/ui/tilesets/TilesetsPanel.tsx` | Names | Behaviour-dictated | The stamp follows the tiles picked while dragging. |
| `src/ui/tilesets/collision/CollisionEditor.tsx` | Names | Independent | Tiled was named only to say that this editor differs. |
| `tests/e2e/te-018-capture.spec.ts` | Names | Behaviour-dictated | Inputs and outputs of a capture. |
| `tests/e2e/te-019-shape.spec.ts` | Names | Behaviour-dictated | Cells of shape-fill drags. The ellipse pictures equal Zingl's routine; capturing them from Tiled is open. |
| `tests/e2e/te-020-clipping.spec.ts` | Names | Behaviour-dictated | Results of painting and filling with a selection. |
| `tests/e2e/te-021-clipboard.spec.ts` | Names | Behaviour-dictated | Menus, keys and the stamp after Paste. |
| `tests/e2e/te-025-panel.spec.ts` | Names | Behaviour-dictated | The tool selected after a drag in the tileset panel. |
| `tests/e2e/te-034-layers.spec.ts` | Names | Behaviour-dictated | The result of Move Layer Down into a group. |
| `tests/fixtures/tmj/build.ts` | Names | Derived and noticed (qjsonparser) | The JSON text follows qjsonparser (noticed); the members of each object are those of the published formats. |
| `tests/unit/te-018-capture.test.ts` | Names | Behaviour-dictated | The trimmed stamp and the tool staying active. |
| `tests/unit/te-019-fill.test.ts` | Names | Behaviour-dictated | Fill outputs and Zingl's reference ellipse (MIT, noticed). Capturing the ellipse goldens from Tiled is open. |
| `tests/unit/te-021-clipboard.test.ts` | Names | Behaviour-dictated | The copied stamp. |
| `tests/unit/te-022-grid-png.test.ts` | Names, and a claim that the source was read at tag `v1.12.2` | Behaviour-dictated | Column and tile counts of grid images. |
| `tests/unit/te-033-resize.test.ts` | Names | Behaviour-dictated | Offset ranges, cells, markers and image-layer offsets after a resize. |
| `tests/unit/te-033-selection.test.ts` | Names | Behaviour-dictated | The selection after a resize and its undo. |
| `tests/unit/te-034-layer-commands.test.ts` | Names, and a claim that the source was read at tag `v1.12.2` | Behaviour-dictated | Layer order, names, other layers and the active layer after a removal. |
| `tests/unit/te-035-layers-panel.test.ts` | Names, and a claim that the source was read at tag `v1.12.2` | Behaviour-dictated | Where a dropped layer lands. |
| `tests/unit/te-036-images.test.ts` | Names | Behaviour-dictated | Default image-layer names. |
| `tests/unit/te-038-marker-geometry.test.ts` | Names | Behaviour-dictated | The snapped move. |
| `tests/unit/te-040-conversion.test.ts` | Names, and a claim that the source was read at tag `v1.12.2` | Behaviour-dictated | Change Type results; the expected table comes from the same reading as `convert.ts`. Learned first from the source: to be confirmed by running Tiled. |
| `tests/unit/te-041-filler.test.ts` | Names, and a claim that the source was read at tag `v1.12.2` | Behaviour-dictated | Rewritten on 2026-11-16 as behaviour properties of fills and strokes (Clean-room records). |
| `tests/unit/te-044-brush.test.ts` | Names, and a claim that the source was read at tag `v1.12.2` | Behaviour-dictated | Goldens captured from Tiled 1.12.2; targets, lines, drags, symmetry and invalid cells as inputs and outputs. |
| `tests/unit/te-060-tilesets.test.ts` | Names | Behaviour-dictated | GIDs and first GIDs a saved map shows. |

## Clean-room records

- 2026-11-16, terrain filler and terrain brush: `src/core/terrain/filler.ts`, `brush.ts`,
  `pick.ts` and `src/app/tools/terrain/terrainBrush.tools.ts` written anew;
  `src/core/terrain/candidates.ts` removed. Roles: a specification writer, who had read the
  earlier versions of these files but not Tiled's source, made SPEC §5.2 and §5.3
  behaviour-only (the earlier bound on how far a stroke reaches and an unused painting mode were
  dropped), rewrote the te-041 cases that tested the earlier filler's internals as behaviour
  properties, and wrote stubs (the exported signatures, each with a one-line behaviour comment).
  An implementer who had read neither Tiled's source, nor the earlier files or their history,
  nor the reference doc or the audit reports, wrote the four files in a separate worktree from
  which the earlier files were deleted. It received SPEC §2.2, §2.3, §3, §4.1, §4.3 and §5, the
  terrain parts of DESIGN, the stubs, the tests and Tiled's user manual; it was told to run no
  Git command and to open no file outside the worktree, and asked no question. The specification
  writer reviewed the result by tests and outputs only. The goldens captured from Tiled 1.12.2
  (te-042, te-044, te-045) pass unchanged. A later change to `filler.ts` and `brush.ts` for code
  quality findings was made by another implementer who had not read the earlier files or their
  history.

Earlier rewrites without a recorded separation:

- 2026-11-13: `src/core/raster/line.ts`, `src/core/raster/ellipse.ts`, `src/core/fill/flood.ts`,
  `inscribedEllipseRegion` in `src/core/fill/region.ts`, `shapeArea` in
  `src/app/tools/fill/shapeFill.tools.ts`, and the terrain filler, brush and pick were rewritten
  in the tree that held their earlier versions, by a writer who had read those versions. SPEC
  §5.2 was then still traced against Tiled's source. No separation was recorded, so these
  rewrites are not clean-room work. Since then the terrain files were written anew in the clean
  room (above); `line.ts` is a textbook integer Bresenham line, pre-classified independent;
  `ellipse.ts` and `inscribedEllipseRegion` follow Zingl's code (MIT, noticed); `shapeArea`
  follows the drag rules of SPEC §4.3, pre-classified behaviour-dictated; `flood.ts` is not
  classified yet (Audits).
- Before 2026-11-16 the README, this document and `tests/unit/te-004-orientation.test.ts` said
  these files were "clean-room", "rewritten from the specification", "an independent design" or
  "copied independently". Those words are gone; the rotation tables of te-004 are libtiled's
  (BSD, noticed).

## Audits

- 2026-11-13: v1.0.0 was tagged at `49917e7` with no licence audit recorded.
- 2026-11-15: full audit at `46121d4`: all tracked files, the built output, a generated export
  and every row of the sprite editor table, by seven area reviewers and four verifiers. They read
  the permissive upstream files at their registered versions (libtiled's three files,
  qjsonparser, Zingl, Aseprite's `blend_funcs.cpp`, pixman); Tiled's editor source was not read,
  so comparison against it was not checked. Not clean: names and claims of Tiled's source in
  comments, tests and specs; a tracked reference doc written from that source; test data traced
  from it; a terrain filler that kept the step structure of a port; notices without versions or
  pointers; none of the records of this document. The fixes followed from `6c7d40a`.
- 2026-11-16: full audit at `4e0fdf9`: every tracked file that names an upstream, the tests,
  fixtures, scripts and docs, the built output and a generated export, by four area reviewers;
  each finding was checked by a separate verifier. They read the permissive upstream files at
  their registered versions (libtiled's three files, qjsonparser, Zingl, Aseprite's
  `blend_funcs.cpp`, pixman); Tiled's editor source was not read, so comparison against it was not
  checked, and the rules marked "to be confirmed by running Tiled" were not run in Tiled. Three
  items held the release: a comment in `src/core/terrain/wangId.ts`, its libtiled "Used in" line
  in the notices and a test title in `tests/unit/te-044-brush.test.ts` used terms of the earlier
  terrain filler that followed Tiled's source. They were reworded in `c64f5c2`; a further reviewer
  found nothing left in `wangId.ts`, and the notices line and test title were not re-checked
  (owner, 2026-11-16). Tiled's tool class names left in comments and SPEC §8 are an owner
  decision (Owner decisions). The other findings did not hold the release and were left to the
  owner; the classes of "Tiled source named or read" were not changed.
- 2026-11-16: release delta check `4e0fdf9..59199cd` before v1.0.1: no new upstream, no
  dependency change, notices wording only; `npm run check` passed. Audited revision: `4e0fdf9`,
  with the delta to `59199cd` checked.
- 2026-11-17: verification audit of T-3 at `72ab3b1` by an auditor who had not worked on the
  code or read the earlier reports: the notices line and the test title reworded in `c64f5c2`,
  and the diff `4e0fdf9..72ab3b1`. T-3 confirmed fixed; the diff adds nothing blocking (the
  1.0.1 release notes, version strings and records). Tiled's editor source not read; the
  `docs/SPEC.md` part of the diff not checked (a file of "Tiled source named or read"); no build
  run. No blocking finding open.
- 2026-11-20: release delta check `72ab3b1..b9478f0` before v1.1.0, with the release's version
  strings: no new upstream and no new derivation; one dependency change, `@ngne/core` 0.3.1 →
  0.4.0 (the owner's own, MIT, no dependencies of its own, so no notices entry); the notices
  file unchanged; `npm run check` passed. Audited revision: `4e0fdf9`, with the delta to
  `b9478f0` checked.
- 2026-11-28: scoped audit of the builds of `v1.0.0` (`49917e7`), `v1.0.1` (`59199cd`) and
  `v1.1.0` (`49f2594`), at the owner's request (#20), by an auditor who had not worked on this
  repository's tickets or earlier audits. Question: did each build bundle code of
  `src/core/color/oklab.ts` (derived from Björn Ottosson's Oklab article)? Answer for all three:
  **no**. At each tag the file is the same; it is re-exported only by `src/core/color/index.ts`,
  and no reachable file uses its exports. None of its 33 matrix constants occurs in the
  JavaScript of a rebuild from each tag with its lockfile. The deployed files were not compared.
  The release-page notes for these releases therefore name the Aseprite Render Library only.
- 2026-12-01: release delta check `b9478f0..06737aa` before v1.2.0, with the release's version
  strings. Two upstream rows were added, neither bringing third-party code new to the build:
  `@ngne/editor-ui` 0.1.0 (the owner's own, MIT, the same holder; its repository's full audit at
  `625d57a` preceded its v0.1.0 release; it bundles no npm code, and of its colour modules this
  build holds `hex`, `hexColour`, `hsv` and `rgba` only, as the build's source maps list), and
  the Aseprite Render Library (in `compositeFrame.ts` since v1.0.0, noticed by #20). No other
  dependency change. The notices file gained the Render Library entry. The other code changes
  delete the copies of the shell or call the package; the one file adapted from the sprite
  editor (`tests/e2e/harness/te-007-chords.tsx`) has its row. `npm run check` passed. No full
  audit (Owner decisions, 2026-12-01). Audited revision: `4e0fdf9`, with the delta to `06737aa`
  checked.
- 2026-12-04: release delta check `06737aa..8dbb844` before v1.3.0, with the release's version
  strings. No upstream row added and no bundled dependency changed; `package.json` and its
  lockfile changed only in the version. The notices file is unchanged. The runtime compile
  matrix dropped its vendored `ngne` 0.1.0 package and the fixtures of `@ngne/core` 0.2.2 and
  0.3.0, and gained one of 0.5.0 (the owner's own, not bundled). Of the files with a row in
  this document, `src/core/runtime/runtime.ts`, `src/engine/preview/previewGame.ts` and
  `tests/e2e/te-065-support.ts` changed outside the parts their rows record; the rows of the
  adapted tests changed with #22. No added line names an upstream's source. The verbatim rows
  match the sprite editor (`npm run drift`: 71 rows, none changed). `npm run check` passed. No
  full audit: no new upstream, no new derivation and no bundled code of unclear origin.
  Audited revision: `4e0fdf9`, with the delta to `8dbb844` checked.
- 2026-12-22: release delta check `8dbb844..77168b2` before v1.3.1, with the release's version
  strings. No upstream row added. One bundled dependency changed, `@ngne/core` 0.4.0 → 0.5.0 (the
  owner's own, MIT, no dependencies of its own, so no notices entry): its source changes between
  the two tags are the owner's, in the frame sort, the quad upload, pixel snapping and blending,
  and its provenance record is unchanged (cluster-renderer only). The installed package equals the
  published one. The notices file is unchanged. Nothing under `src/` changed but the version
  string. Of the files with a row in this document, `package.json`,
  `tests/e2e/te-001-smoke.spec.ts`, `tests/unit/te-001-dependencies.test.ts` and
  `tests/unit/te-067-guide.test.ts` changed in the engine's version. `docs/FORMAT.md` now links to
  the sprite editor's format document and `docs/SPEC.md` holds new measurements; no added line
  names an upstream's source. The verbatim rows match their recorded commits; the sprite editor
  has since changed three of the 71 files (`npm run drift`): the version string in
  `atlasFormat.ts` and `format.ts`, and a helper's signature in `sprite-runtime.ts`. They bring no
  new upstream and are not taken. `npm run check` passed. No full audit: no new upstream, no new
  derivation and no bundled code of unclear origin. Audited revision: `4e0fdf9`, with the delta to
  `77168b2` checked.

### Findings

Blocking candidates of the audits above, by the licenses.md §6 format. Minor findings of the
2026-11-16 audit were not recorded (owner instruction at the time).

| ID | Audit | Files | Blocking | Disposition |
| --- | --- | --- | --- | --- |
| T-1 | 2026-11-15 | Tiled source names and claims in comments, tests and specs; a reference doc written from Tiled's source; test data traced from it; a terrain filler with a port's step structure; notices without versions or pointers; missing records (Audits, 2026-11-15) | Yes | Fixed from `6c7d40a`; re-audited 2026-11-16 |
| T-2 | 2026-11-16 | `src/core/terrain/wangId.ts`: a comment with terms of the removed port-derived filler | Yes | Fixed in `c64f5c2`; re-checked by a further reviewer |
| T-3 | 2026-11-16 | `THIRD_PARTY_NOTICES.md` libtiled "Used in" line for `wangId.ts`; a test title in `tests/unit/te-044-brush.test.ts`: the same terms | Yes | Fixed in `c64f5c2`; confirmed by the verification audit of 2026-11-17 |
| T-4 | 2026-11-16 | Tiled tool class names in comments and SPEC §8 | Candidate | Rejected: the names are published in Tiled's scripting API reference, which licenses.md §3 allows (Owner decisions, 2026-11-16) |
| T-5 | 2026-11-16 | Five further candidates in core, tests and docs | Candidate | Rejected by the verifiers (private report) |

## Owner decisions

- 2026-11-16: the bundled `@ngne/core` 0.3.1 contains six modules adapted from cluster-renderer,
  the owner's own earlier repository (owner's statement, 2026-11-15), used in the engine under
  its MIT licence. The origin, commit and files are recorded in the engine repository's
  `docs/provenance.md` at `c6e08ab`.
- 2026-11-16: the drag threshold of the marker tools and the rectangle select (5 CSS px, summed
  over both axes; SPEC §8 for markers) is kept as this project's own documented value. Its origin is listed
  in "Tiled source named or read" (`markerToolSupport.ts`, `selection.tools.ts`).
- 2026-11-16: the bucket fill no longer keeps the region its hover preview found for the press;
  each preview and each press finds its own region.
- 2026-11-13: the libtiled files read for the published formats (the global tile ID mapper, the
  map reader and writer) are not listed in the notices: no code was taken from them.
- 2026-11-13: the stand-in licence text for `react-remove-scroll-bar` 2.3.8 was approved in the
  sprite editor (`2fc5270`): the `LICENSE` of
  <https://github.com/theKashey/react-remove-scroll-bar> at commit `7301c160`, compared byte for
  byte. The build takes it from `@ngne/editor-ui`'s licence helper, which ships the same bytes
  (Upstreams).
- 2026-11-15: qjsonparser's notice ("Use, modification and distribution is allowed without
  limitation, warranty, liability or support of any kind") is classified permissive.
- 2026-11-16: BRIEF D3 defines terrain parity by behaviour: the results of the fixture cases
  captured from Tiled 1.12.2.
- 2026-11-16: SPEC §5.2 drops the bound on how far a stroke reaches and the painting mode without
  adjustment; the closest-distance rule stays as a rule on the result. The te-041 cases that
  tested the earlier filler's internals become behaviour properties. The terrain brush keeps
  the Ctrl-release and drag-joining behaviour, specified in SPEC §5.3.
- 2026-11-16: code that bundled packages credit to another project: UZIP.js (in `fflate`) and
  react-merge-refs (in `use-callback-ref`) are listed in the notices. The article
  `@floating-ui/dom` cites above `observeMove` (samthor.au) is accepted as a residual risk.
- 2026-11-16: smooth-ui (in `aria-hidden`) is listed in the notices with the MIT licence of its
  repository.
- 2026-11-16: the helpers of the generated `ngne-tilemap.ts` taken from the sprite editor's
  `validateAtlas.ts` (Code taken in part from the sprite editor) are the owner's own code and
  ship under MIT-0 with the rest of the runtime, whose MIT-0 header (BRIEF, Export) names no
  copyright holder.
- 2026-11-16: the names of Tiled's tool classes left in comments and in SPEC §8 (`StampTool`,
  `BucketFillTool`, `EraserTool`, `ShapeFillTool`, `WangTool`, `ObjectSelectionTool`,
  `EditPolygonTool`, `TileSelectionTool`, `MagicWandTool`, `SelectSameTileTool`) are kept.
- 2026-12-01: the release check before v1.2.0 stays a delta check. The upstream rows added since
  the audited revision, `@ngne/editor-ui` (the owner's own, audited in its repository) and the
  Aseprite Render Library (code shipped since v1.0.0, noticed by #20), bring no third-party code
  new to the build.
