import { afterEach, describe, expect, it } from "vitest";
import { fuzzyScore } from "@ngne/editor-ui/commands";
import { paletteEntries } from "@ngne/editor-ui/commands";
import { appCommands } from "../../src/app/editorUi";
import { buildMenu } from "@ngne/editor-ui/commands";
import type { MenuNode } from "@ngne/editor-ui/commands";
import { plannedCommands } from "../../src/app/commands/planned.commands";
import { createCommandRegistry } from "@ngne/editor-ui/commands";
import type { CommandRegistry } from "@ngne/editor-ui/commands";
import {
    EDITOR_CONTEXTS,
    KEY_CONTEXTS,
    MENU_BAR,
    PANEL_SELECTOR,
    STATE_CONTEXTS,
} from "../../src/app/commands/commandTypes";
import type {
    Command,
    CommandSpec,
    EditorContext,
    MenuBarMenu,
} from "../../src/app/commands/commandTypes";
import { nativeKeysOf, resolveKey } from "@ngne/editor-ui/commands";
import type { FocusedElement, KeyEnvironment } from "@ngne/editor-ui/commands";
import { OTHER_SHORTCUTS, shortcutGroups } from "@ngne/editor-ui/commands";
import { SURFACE_IDS, surfaces } from "../e2e/harness/pageModules";

// TE-008: the three commands of this ticket in the registry (their planned menu items, their
// chords from DESIGN §10.3, the surfaces they open), and the palette and sheet models over the
// app's registry. Adapted from the sprite editor's se-064-commands.test.ts, se-064-palette.test.ts
// and se-064-shortcut-sheet.test.ts; the verbatim models keep their own tests there.

/** The command of each surface of the app; About is the package's, in Help. */
const COMMANDS: Record<string, string> = {
    "command-palette": "edit.commandPalette",
    preferences: "edit.preferences",
    "shortcut-sheet": "edit.shortcuts",
    about: "help.about",
};

/** The commands that plan their menu items in Edit. */
const EDIT_COMMANDS = ["edit.commandPalette", "edit.preferences"];

function command(id: string): Command {
    const found = appCommands.get(id);
    if (!found) throw new Error(`no command ${id}`);
    return found;
}

/** The ids of a menu's commands, with "---" for a separator. */
function outline(nodes: readonly MenuNode[]): string[] {
    return nodes.map((node) => (node.kind === "command" ? node.command.id : "---"));
}

/** A key environment as these cases state it: the package's, and focus in the panel. */
interface EditorKeyEnvironment extends KeyEnvironment {
    inPanel: boolean;
}

/** A key pressed with nothing open, on the viewport unless stated otherwise. */
function environment(overrides: Partial<EditorKeyEnvironment> = {}): EditorKeyEnvironment {
    return {
        overlayOpen: false,
        focus: "viewport",
        inPanel: false,
        nativeKeys: new Set(),
        typeahead: false,
        ...overrides,
    };
}

/** How the app's keymap resolves `chord` in `environment`; no state context is on. */
function resolveIn(chord: string, { inPanel, ...rest }: EditorKeyEnvironment) {
    return resolveKey(appCommands, chord, rest, inPanel ? ["panel"] : []);
}

type Registry = CommandRegistry<MenuBarMenu, EditorContext>;

function spec(id: string, overrides: Partial<CommandSpec> = {}): CommandSpec {
    return { id, title: id, run() {}, ...overrides };
}

function registryOf(...specs: CommandSpec[]): Registry {
    const registry = createCommandRegistry<MenuBarMenu, EditorContext>({
        menus: MENU_BAR,
        contexts: EDITOR_CONTEXTS,
    });
    for (const each of specs) registry.register(each);
    return registry;
}

afterEach(() => {
    surfaces.close();
});

describe("the key contexts of the editor (DESIGN §10.1)", () => {
    it("are in the priority order of DESIGN §10.1, in the app's registry too", () => {
        const order = ["text", "gesture", "markers", "panel", "canvas", "global"];
        expect(KEY_CONTEXTS).toEqual(order);
        expect(appCommands.contexts).toEqual(order);
        // These two follow the editor's state; `panel` follows the focus.
        expect(STATE_CONTEXTS).toEqual(["gesture", "markers"]);
    });

    it("the panel context applies in the bottom panel and in marked elements", () => {
        expect(PANEL_SELECTOR).toBe('[data-region="bottom-panel"], [data-keymap-panel]');
    });

    it("a tab of the bottom panel keeps the arrow keys, Home and End", () => {
        const tab: FocusedElement = {
            tagName: "BUTTON",
            isContentEditable: false,
            getAttribute: (name) => (name === "role" ? "tab" : null),
            hasAttribute: (name) => name === "role",
            closest: () => null,
        };
        expect([...nativeKeysOf(tab)].sort()).toEqual([
            "ArrowDown",
            "ArrowLeft",
            "ArrowRight",
            "ArrowUp",
            "End",
            "Enter",
            "Home",
            "Space",
            "Tab",
        ]);
    });
});

describe("the commands of TE-008 in the registry", () => {
    it("take the menu items planned for them, at the end of Edit", () => {
        for (const id of EDIT_COMMANDS) {
            const plan = plannedCommands.find((entry) => entry.id === id);
            expect(plan, id).toBeDefined();
            expect(command(id), id).toMatchObject({
                planned: false,
                menuPath: ["Edit"],
                menuOrder: plan?.menuOrder,
            });
            expect(command(id).title(), id).toBe(plan?.title);
            // Always available: none of them needs a map.
            expect(command(id).enabled(), id).toBe(true);
        }
        expect(outline(buildMenu(appCommands.list(), ["Edit"])).slice(-3)).toEqual([
            "---",
            "edit.commandPalette",
            "edit.preferences",
        ]);
        // The shortcut sheet is first in Help, and About last (the package's Help menu).
        expect(command("edit.shortcuts")).toMatchObject({
            planned: false,
            menuPath: ["Help"],
            menuOrder: 0,
        });
        expect(command("edit.shortcuts").title()).toBe(
            plannedCommands.find((entry) => entry.id === "edit.shortcuts")?.title,
        );
        for (const id of ["edit.shortcuts", "help.about"]) {
            expect(command(id).enabled(), id).toBe(true);
        }
        expect(outline(buildMenu(appCommands.list(), ["Help"]))).toEqual([
            "edit.shortcuts",
            "---",
            "help.about",
        ]);
    });

    it("each registers from a module of its own", () => {
        expect(command("edit.commandPalette").source).toBe(
            "@ngne/editor-ui/commands/commandPalette.commands.ts",
        );
        expect(command("edit.preferences").source).toBe("./preferences/preferences.commands.ts");
        expect(command("edit.shortcuts").source).toBe(
            "@ngne/editor-ui/commands/shortcutSheet.commands.ts",
        );
    });

    it("the command palette binds the chord of DESIGN §10.3: Ctrl+K †, also in text fields", () => {
        expect(command("edit.commandPalette")).toMatchObject({
            shortcuts: ["Ctrl+K"],
            contexts: ["global", "text"],
            release: null,
        });
    });

    it("the shortcut sheet binds the chord of DESIGN §10.3: ? in the canvas context only", () => {
        expect(command("edit.shortcuts")).toMatchObject({
            shortcuts: ["?"],
            contexts: ["canvas"],
            release: null,
        });
    });

    it("Preferences has no key: DESIGN §10.3 lists none", () => {
        expect(command("edit.preferences").shortcuts).toEqual([]);
    });

    it("Ctrl+K reaches the palette everywhere but under a menu or a dialog", () => {
        const resolved = (overrides: Partial<EditorKeyEnvironment>) =>
            resolveIn("Ctrl+K", environment(overrides));
        const palette = command("edit.commandPalette");
        expect(resolved({})).toMatchObject({ action: "run", command: palette });
        expect(resolved({ focus: "none" })).toMatchObject({ action: "run", command: palette });
        expect(resolved({ focus: "control" })).toMatchObject({ action: "run", command: palette });
        expect(resolved({ focus: "text" })).toMatchObject({
            action: "run",
            command: palette,
            context: "text",
        });
        expect(resolved({ inPanel: true, focus: "control" })).toMatchObject({ action: "run" });
        // Bound but not acting: Chrome's own Ctrl+K is suppressed.
        expect(resolved({ overlayOpen: true })).toEqual({ action: "suppress" });
        expect(resolved({ overlayOpen: true, focus: "text" })).toEqual({ action: "suppress" });
    });

    it("? reaches the shortcut sheet in the canvas context, and is typed in a text field", () => {
        const resolved = (overrides: Partial<EditorKeyEnvironment>) =>
            resolveIn("?", environment(overrides));
        const sheet = command("edit.shortcuts");
        expect(resolved({})).toMatchObject({ action: "run", command: sheet, context: "canvas" });
        expect(resolved({ focus: "none" })).toMatchObject({ action: "run", command: sheet });
        expect(resolved({ focus: "control" })).toMatchObject({ action: "run", command: sheet });
        expect(resolved({ inPanel: true, focus: "control" })).toMatchObject({
            action: "run",
            command: sheet,
        });
        // The field types the character; a select uses it for typeahead; a dialog keeps it.
        expect(resolved({ focus: "text" })).toEqual({ action: "pass" });
        expect(resolved({ focus: "control", typeahead: true })).toEqual({ action: "pass" });
        expect(resolved({ overlayOpen: true })).toEqual({ action: "pass" });
    });

    it("each command opens its surface", () => {
        for (const id of SURFACE_IDS) {
            surfaces.close();
            expect(surfaces.store.getState().open).toBeNull();
            void command(COMMANDS[id]).run();
            expect(surfaces.store.getState().open, id).toBe(id);
        }
    });
});

describe("the palette over the app's registry", () => {
    it("lists every command, in menu order, and finds one by a fuzzy query", () => {
        const all = paletteEntries(appCommands.list(), MENU_BAR, [], "");
        expect(all.map((entry) => entry.command.id).sort()).toEqual(
            appCommands
                .list()
                .map((entry) => entry.id)
                .sort(),
        );
        expect(all[0]?.command.id).toBe("file.newProject");
        expect(fuzzyScore("cmdpal", "Command Palette…")).not.toBeNull();
        const found = paletteEntries(appCommands.list(), MENU_BAR, [], "cmdpal");
        expect(found[0]?.command.id).toBe("edit.commandPalette");
        expect(found[0]).toMatchObject({ title: "Command Palette…", group: "Edit" });
    });
});

describe("the shortcut sheet over the app's registry", () => {
    const bindings = (registry: Registry) =>
        registry
            .list()
            .flatMap((entry) => entry.shortcuts.map((chord) => `${entry.id} ${chord}`))
            .sort();

    it("lists exactly the registry's shortcuts, grouped by menu in menu-bar order", () => {
        const groups = shortcutGroups(appCommands.list(), MENU_BAR);
        const listed = groups
            .flatMap((group) =>
                group.rows.flatMap((row) =>
                    row.chords.map((chord) => `${row.command.id} ${chord}`),
                ),
            )
            .sort();
        expect(listed).toEqual(bindings(appCommands));
        expect(listed).toEqual(
            expect.arrayContaining([
                "edit.undo Ctrl+Z",
                "edit.redo Ctrl+Y",
                "edit.redo Ctrl+Shift+Z",
                "focus.nextRegion F6",
                "view.bottomPanel Tab",
                "edit.commandPalette Ctrl+K",
                "edit.shortcuts ?",
            ]),
        );
        const titles = groups.map((group) => group.title);
        expect(titles.slice(0, 6)).toEqual(["File", "Edit", "Layer", "Tileset", "Select", "View"]);
        // Commands with a key and no menu item (the zoom keys, the pan hold) share the last group.
        expect(titles.indexOf(OTHER_SHORTCUTS)).toBe(titles.length - 1);
        const edit = groups.find((group) => group.title === "Edit");
        expect(edit?.rows.map((row) => row.command.id)).toEqual([
            "edit.undo",
            "edit.redo",
            "edit.cut",
            "edit.copy",
            "edit.paste",
            "edit.delete",
            "edit.commandPalette",
        ]);
        const help = groups.find((group) => group.title === "Help");
        expect(help?.rows.map((row) => row.command.id)).toEqual(["edit.shortcuts"]);
    });

    it("follows a registry: a command registered later is on the sheet, a removed one is not", () => {
        const own = registryOf(spec("edit.undo", { shortcut: "Ctrl+Z", menuPath: ["Edit"] }));
        const sheet = () =>
            shortcutGroups(own.list(), MENU_BAR).flatMap((group) =>
                group.rows.map(
                    (row) => `${group.title}: ${row.command.id} ${row.chords.join(",")}`,
                ),
            );
        expect(sheet()).toEqual(["Edit: edit.undo Ctrl+Z"]);
        const remove = own.register(
            spec("tool.hand", { shortcut: "Space", context: "canvas", release() {} }),
        );
        expect(sheet()).toEqual(["Edit: edit.undo Ctrl+Z", `${OTHER_SHORTCUTS}: tool.hand Space`]);
        expect(shortcutGroups(own.list(), MENU_BAR).at(-1)?.rows[0]?.hold).toBe(true);
        remove();
        expect(sheet()).toEqual(["Edit: edit.undo Ctrl+Z"]);
    });
});
