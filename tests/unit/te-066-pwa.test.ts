import { readFileSync } from "node:fs";
import { matchesGlob } from "node:path";
import { describe, expect, it, vi } from "vitest";
import { ICONS, ICONS_DIR, drawIcon, iconPng, pwaColours } from "../../scripts/icons";
import { cacheName, pwaNames } from "@ngne/editor-ui/pwa";
import type { PrecacheEntry } from "@ngne/editor-ui/pwa";
import { installLaunchQueue, launchedFile, launchedProject } from "../../src/app/pwa/launchQueue";
import type { LaunchTarget } from "../../src/app/pwa/launchQueue";
import type { ChosenFile } from "../../src/app/platform/projectFiles";
import { manifest, precachePatterns } from "../../vite.config";
import { LICENCES_FILE } from "@ngne/editor-ui/licences/build";

// TE-066: the parts of the installable app that run without a browser: the web manifest, the
// precached files, the names of the service worker's caches and messages, the icons (the
// committed files are the generator's output) and the launch queue. The worker's cache and
// routing rules, the update flow and the toasts are @ngne/editor-ui's, tested there.

/** The editor's id, from which the worker's names derive (@ngne/editor-ui SPEC §5). */
const ID = "ngne-tilemap-editor";
const { cachePrefix: CACHE_PREFIX, skipWaiting: SKIP_WAITING } = pwaNames(ID);
const ENTRIES: PrecacheEntry[] = [
    { url: "index.html", revision: "a1" },
    { url: "assets/index-abc.js", revision: null },
    { url: "manifest.webmanifest", revision: "m1" },
    { url: "assets/index-abc.js", revision: null },
];

describe("web manifest (vite.config.ts, SUITE §1 and §7)", () => {
    it("names the app and takes its colours from the design tokens", () => {
        expect(manifest).toMatchObject({
            id: "/ngne-tilemap-editor/",
            start_url: "./",
            scope: "./",
            name: "NGNE Tilemap Editor",
            short_name: "NGNE Tilemaps",
            description: "Tile map editor rendered by the NGNE engine",
            display: "standalone",
            theme_color: "#18181a",
            background_color: "#0f0f10",
        });
        const colours = pwaColours();
        expect([manifest.theme_color, manifest.background_color]).toEqual([
            colours.theme,
            colours.background,
        ]);
    });

    it("has an identity of its own on an origin it shares with the sprite editor", () => {
        // A relative `id` resolves against the start URL's origin (Web App Manifest, processing
        // the id member), so it must not name the origin's root, which another app on the
        // same GitHub Pages origin would share.
        const startUrl = new URL(
            manifest.start_url,
            "https://example.github.io/ngne-tilemap-editor/",
        );
        const id = new URL(manifest.id, startUrl.origin).href;
        expect(id).toBe("https://example.github.io/ngne-tilemap-editor/");
        expect(id).not.toBe(`${startUrl.origin}/`);
    });

    it("lists the four generated icons, any and maskable", () => {
        expect(manifest.icons).toEqual(
            ICONS.map((spec) => ({
                src: `icons/${spec.file}`,
                sizes: `${spec.size}x${spec.size}`,
                type: "image/png",
                purpose: spec.purpose,
            })),
        );
    });

    it("opens .ngtilemap files and focuses an open window", () => {
        expect(manifest.file_handlers).toEqual([
            { action: "./", accept: { "application/x-ngtilemap": [".ngtilemap"] } },
        ]);
        expect(manifest.launch_handler.client_mode[0]).toBe("focus-existing");
    });

    it("links the favicon from index.html", () => {
        const html = readFileSync(new URL("../../index.html", import.meta.url), "utf8");
        expect(html).toContain('<link rel="icon" type="image/png" href="/icons/icon-192.png" />');
    });
});

describe("precached files (vite.config.ts)", () => {
    const precached = (file: string) =>
        precachePatterns.some((pattern) => matchesGlob(file, pattern));

    it("precaches the licences file, so View → Open Source Licences… works offline", () => {
        // The build writes it beside index.html (scripts/licences.ts).
        expect(LICENCES_FILE).toBe("licences.txt");
        expect(precached(LICENCES_FILE)).toBe(true);
    });

    it("precaches the shell, the chunks, the web workers, the icons and the manifest", () => {
        for (const file of [
            "index.html",
            "assets/index-abc.js",
            "assets/importWorker-abc.js",
            "assets/index-abc.css",
            "icons/icon-192.png",
            "manifest.webmanifest",
        ]) {
            expect(precached(file), file).toBe(true);
        }
    });
});

describe("service worker names (@ngne/editor-ui SPEC §5)", () => {
    it("prefixes its caches and messages with the app's name (SUITE §7)", () => {
        expect(CACHE_PREFIX).toBe("ngne-tilemap-editor-");
        expect(SKIP_WAITING).toBe("ngne-tilemap-editor:skip-waiting");
        expect(cacheName(ID, ENTRIES)).toMatch(/^ngne-tilemap-editor-[0-9a-f]{8}$/);
    });
});

const flush = () => new Promise((resolve) => setTimeout(resolve, 0));

describe("icons (scripts/icons.ts)", () => {
    it("takes the manifest colours from the design tokens", () => {
        expect(pwaColours()).toEqual({
            theme: "#18181a",
            background: "#0f0f10",
            accent: "#83e8e1",
        });
    });

    it("commits exactly what a fresh run of the generator draws (drift)", () => {
        for (const spec of ICONS) {
            const committed = new Uint8Array(readFileSync(new URL(spec.file, ICONS_DIR)));
            expect(Buffer.from(committed).equals(Buffer.from(iconPng(spec))), spec.file).toBe(true);
        }
    });

    it("draws the 2 × 2 tile grid in the accent colour: its lines and the top-left tile", () => {
        // The 192 icon: 7 × 7 cells of floor(192 × 0.6 / 7) = 16 px from (192 − 112) / 2 = 40;
        // the grid's lines are cell rows and columns 0, 3 and 6.
        const data = drawIcon(ICONS[0]!);
        const at = (x: number, y: number) =>
            Array.from(data.subarray((y * 192 + x) * 4, (y * 192 + x) * 4 + 4));
        const accent = [0x83, 0xe8, 0xe1, 255];
        const panel = [0x18, 0x18, 0x1a, 255];
        // The painted tile and the lines: the frame, the middle row and column.
        for (const [x, y] of [
            [72, 72],
            [44, 120],
            [96, 120],
            [120, 96],
            [147, 147],
        ] as const) {
            expect(at(x, y), `${x},${y}`).toEqual(accent);
        }
        // The three empty tiles.
        for (const [x, y] of [
            [120, 72],
            [72, 120],
            [120, 120],
        ] as const) {
            expect(at(x, y), `${x},${y}`).toEqual(panel);
        }
    });

    it("draws the maskable icons to every edge and the others with transparent corners", () => {
        for (const spec of ICONS) {
            const data = drawIcon(spec);
            const cornerAlpha = data[3];
            expect(cornerAlpha, spec.file).toBe(spec.purpose === "maskable" ? 255 : 0);
            const centre = ((spec.size / 2) * spec.size + spec.size / 2) * 4;
            expect(data[centre + 3], spec.file).toBe(255);
        }
    });
});

describe("launch queue (src/app/pwa/launchQueue.ts)", () => {
    const handle = (name: string, bytes: number[]) => ({
        kind: "file",
        name,
        getFile: async () => new File([Uint8Array.from(bytes)], name),
        createWritable: async () => ({}),
    });

    it("hands launched file handles to the open path as chosen files with their handle", async () => {
        const file = await launchedFile(handle("hero.ngtilemap", [1, 2, 3]));
        expect(file).toMatchObject({ name: "hero.ngtilemap", size: 3 });
        expect(Array.from(await file!.read())).toEqual([1, 2, 3]);
        expect((await file!.handle())?.name).toBe("hero.ngtilemap");
        expect(await launchedFile({ kind: "directory", name: "x" })).toBeNull();
    });

    /** Opens what it is given, busy for each open until `finish` lets it end. */
    function fakeTarget() {
        const opened: string[][] = [];
        const errors: string[] = [];
        const listeners = new Set<() => void>();
        let busy = false;
        let hold = false;
        const finishers: (() => void)[] = [];
        const target: LaunchTarget = {
            canAct: () => !busy,
            subscribe(listener) {
                listeners.add(listener);
                return () => listeners.delete(listener);
            },
            async openFiles(files: readonly ChosenFile[]) {
                if (busy) return false;
                opened.push(files.map((file) => file.name));
                if (!hold) return true;
                setBusy(true);
                await new Promise<void>((resolve) => finishers.push(resolve));
                setBusy(false);
                return true;
            },
            error: (message) => void errors.push(message),
        };
        const setBusy = (value: boolean) => {
            busy = value;
            for (const listener of [...listeners]) listener();
        };
        return {
            target,
            opened,
            errors,
            setBusy,
            holdEachOpen: () => void (hold = true),
            finish: () => finishers.shift()?.(),
        };
    }

    function stubQueue() {
        let consumer: ((params: { files?: unknown[] }) => void) | null = null;
        const queue = { setConsumer: vi.fn((next: typeof consumer) => void (consumer = next)) };
        return { queue, launch: (files: unknown[]) => consumer!({ files }) };
    }

    it("sets the consumer once and keeps launches while no install is there", async () => {
        const { queue, launch } = stubQueue();
        const { target, opened } = fakeTarget();
        const stop = installLaunchQueue({ queue, target });
        launch([handle("a.ngtilemap", [1])]);
        await flush();
        expect(opened).toEqual([["a.ngtilemap"]]);
        stop();
        // While none is installed (React runs an effect's cleanup and the effect again).
        launch([handle("b.ngtilemap", [1]), { kind: "directory", name: "d" }]);
        launch([]);
        await flush();
        expect(opened).toEqual([["a.ngtilemap"]]);
        const again = installLaunchQueue({ queue, target });
        await flush();
        expect(opened).toEqual([["a.ngtilemap"], ["b.ngtilemap"]]);
        expect(queue.setConsumer).toHaveBeenCalledTimes(1);
        again();
    });

    it("opens back-to-back launches one after another, each once the workflows are idle", async () => {
        const { queue, launch } = stubQueue();
        const fake = fakeTarget();
        fake.holdEachOpen();
        const stop = installLaunchQueue({ queue, target: fake.target });
        // Two files opened from the desktop in quick succession.
        launch([handle("first.ngtilemap", [1])]);
        launch([handle("second.ngtilemap", [2])]);
        await flush();
        expect(fake.opened).toEqual([["first.ngtilemap"]]);
        fake.finish();
        await flush();
        expect(fake.opened).toEqual([["first.ngtilemap"], ["second.ngtilemap"]]);
        fake.finish();
        await flush();

        // A launch while another operation runs (a Save picker, an export) waits for its end.
        fake.setBusy(true);
        launch([handle("third.ngtilemap", [3])]);
        await flush();
        expect(fake.opened).toHaveLength(2);
        fake.setBusy(false);
        await flush();
        expect(fake.opened).toEqual([
            ["first.ngtilemap"],
            ["second.ngtilemap"],
            ["third.ngtilemap"],
        ]);
        fake.finish();
        await flush();
        expect(fake.errors).toEqual([]);
        stop();
    });

    it("opens the first project file of a launch as the project (one project per window)", async () => {
        const png = handle("tiles.png", [9]);
        const first = handle("first.ngtilemap", [1]);
        const second = handle("second.ngtilemap", [2]);
        expect(launchedProject([png, first, second])).toBe(first);
        // Without a project file, the first file: `openFiles` reports it as not a project.
        expect(launchedProject([{ kind: "directory", name: "d" }, png])).toBe(png);
        expect(launchedProject([{ kind: "directory", name: "d" }])).toBeNull();
        expect(launchedProject([])).toBeNull();

        const { queue, launch } = stubQueue();
        const fake = fakeTarget();
        const stop = installLaunchQueue({ queue, target: fake.target });
        launch([png, first, second]);
        launch([handle("notes.txt", [3])]);
        await flush();
        await flush();
        expect(fake.opened).toEqual([["first.ngtilemap"], ["notes.txt"]]);
        expect(fake.errors).toEqual([]);
        stop();
    });

    it("reports a launched project file that cannot be read and goes on with the next launch", async () => {
        const { queue, launch } = stubQueue();
        const fake = fakeTarget();
        const stop = installLaunchQueue({ queue, target: fake.target });
        const gone = {
            ...handle("gone.ngtilemap", [1]),
            getFile: async () => {
                throw new DOMException("A requested file could not be found.", "NotFoundError");
            },
        };
        launch([gone, handle("other.ngtilemap", [2])]);
        launch([handle("next.ngtilemap", [3])]);
        await flush();
        await flush();
        expect(fake.opened).toEqual([["next.ngtilemap"]]);
        expect(fake.errors).toEqual([
            "Could not open “gone.ngtilemap”. A requested file could not be found.",
        ]);
        stop();
    });
});
