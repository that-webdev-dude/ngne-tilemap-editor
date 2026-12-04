import { describe, expect, it, vi } from "vitest";
import { exportFiles } from "../../src/core/export";
import type { SpriteLike } from "../../src/core/runtime/emit";
import { assetsFor, drawTilemap, readTilemap } from "../../src/core/runtime/runtime";
import type { ImageLayerData, Tilemap } from "../../src/core/runtime/runtime";
import { createConformanceProject } from "../support/conformanceProject";

// The generated runtime draws a repeated image layer whose image is even on each repeated axis
// as one quad with repeat addressing (SPEC 11.2): its UVs run over the copies that cover the
// view, and it shows the pixels the copies did. An image odd on a repeated axis keeps one quad
// per copy (BRIEF D16). Every image's asset is sampled with repeat addressing. The maps are the
// conformance project's image maps (tests/support/conformanceProject.ts).

const decoder = new TextDecoder();
const project = createConformanceProject();
const files = exportFiles(project);

function json(name: string): unknown {
    const file = files.find((item) => item.name === name);
    if (!file) throw new Error(`No ${name}`);
    return JSON.parse(decoder.decode(file.bytes));
}

const atlases = Object.fromEntries(
    project.tilesets.map((tileset) => [
        tileset.exportName,
        json(`${tileset.exportName}.atlas.json`),
    ]),
);

function tilemapOf(name: string): Tilemap {
    return readTilemap(json(`${name}.tilemap.json`), atlases);
}

const images = tilemapOf("images");
const oddImages = tilemapOf("odd-images");

function imageLayer(tilemap: Tilemap, name: string): { layer: ImageLayerData; index: number } {
    const index = tilemap.layers.findIndex((item) => item.name === name);
    const layer = tilemap.layers[index];
    if (layer?.type !== "image") throw new Error(`No image layer ${name}`);
    return { layer, index };
}

interface View {
    camera: { x: number; y: number };
    width: number;
    height: number;
    scale: number;
}

/**
 * Cameras in map pixels, some between whole pixels; odd view sizes put the centre, and with it
 * each parallax shift, on halves. Positions stay multiples of a power of two, as the conformance
 * views' are, so they are exact and a tie between two pixels falls the same way in every sum.
 */
const CAMERAS = [
    { x: 0, y: 0 },
    { x: 7, y: 5 },
    { x: -21, y: 13 },
    { x: 2.5, y: -0.25 },
];

function views(): View[] {
    const out: View[] = [];
    for (const scale of [1, 2, 3]) {
        for (const { x, y } of CAMERAS) {
            const camera = { x: x * scale, y: y * scale };
            out.push({ camera, width: 255 * scale, height: 191 * scale, scale });
            out.push({ camera, width: 256 * scale, height: 192 * scale, scale });
        }
    }
    return out;
}

/** Whether the image meets the view along each axis it does not repeat on. */
function meetsView(layer: ImageLayerData, shift: { x: number; y: number }, view: View): boolean {
    const meets = (start: number, side: number, from: number, length: number) =>
        start < from + length && start + side > from;
    const { scale } = view;
    return (
        (layer.repeatX ||
            meets(shift.x, layer.imageWidth, view.camera.x / scale, view.width / scale)) &&
        (layer.repeatY ||
            meets(shift.y, layer.imageHeight, view.camera.y / scale, view.height / scale))
    );
}

/** The quads of one layer of `tilemap` in `view`. */
function quadsOf(tilemap: Tilemap, index: number, view: View): SpriteLike[] {
    const quads: SpriteLike[] = [];
    const report = vi.fn();
    drawTilemap({ sprite: (s) => quads.push({ ...s }) }, tilemap, view.camera, {
        elapsedMs: 0,
        viewWidth: view.width,
        viewHeight: view.height,
        scale: view.scale,
        assets: { has: () => true },
        layers: (_, at) => at === index,
        report,
    });
    expect(report).not.toHaveBeenCalled();
    return quads;
}

/** The layer's shift in map pixels (FORMAT 3.4). */
function shiftOf(tilemap: Tilemap, layer: ImageLayerData, view: View): { x: number; y: number } {
    const centreX = (view.camera.x + view.width / 2) / view.scale - tilemap.parallaxOriginX;
    const centreY = (view.camera.y + view.height / 2) / view.scale - tilemap.parallaxOriginY;
    return {
        x: layer.offsetX + centreX * (1 - layer.parallaxX),
        y: layer.offsetY + centreY * (1 - layer.parallaxY),
    };
}

/**
 * Where an engine's pixel snapping puts the left (top) edge of a quad with centre `centre` and
 * size `size`, in render pixels. `@ngne/core` 0.4.0 rounds the edge; 0.5.0 does too, but for a
 * half extent ending in .5 it rounds the centre (SPEC 11.4).
 */
const SNAPS = {
    "0.4.0": (centre: number, size: number) => {
        const half = size / 2;
        const whole = Math.floor(half);
        return Math.round(centre - (half - whole)) - whole;
    },
    "0.5.0": (centre: number, size: number) => {
        const half = size / 2;
        const whole = Math.floor(half);
        const part = half - whole;
        return (part === 0.5 ? Math.round(centre) - 1 : Math.round(centre - part)) - whole;
    },
} as const;

/**
 * Per render pixel of one axis of the view, the texel of the image the quad shows there, or -1:
 * the quad covers a pixel whose centre lies in it, and samples the texel nearest its UV, which
 * repeat addressing wraps into the texture's `side` texels.
 */
function axisTexels(
    snap: (centre: number, size: number) => number,
    quad: { centre: number; size: number; uv: number; copies: number },
    side: number,
    pixels: number,
): number[] {
    const edge = snap(quad.centre, quad.size);
    const out: number[] = [];
    for (let pixel = 0; pixel < pixels; pixel += 1) {
        const at = pixel + 0.5 - edge;
        if (at < 0 || at >= quad.size) {
            out.push(-1);
            continue;
        }
        const texel = Math.floor((quad.uv + (at / quad.size) * quad.copies) * side);
        out.push(((texel % side) + side) % side);
    }
    return out;
}

/**
 * Per render pixel of one axis, the texel the copy grid shows: a copy of the even-sided PNG
 * (`side` texels) every `side` map pixels from `shift`, each snapped on its own.
 */
function gridTexels(
    snap: (centre: number, size: number) => number,
    shift: number,
    side: number,
    view: View,
    camera: number,
    pixels: number,
): number[] {
    const out = new Array<number>(pixels).fill(-1);
    const size = side * view.scale;
    const first = Math.floor((camera / view.scale - shift) / side) - 1;
    const last = Math.ceil(((camera + pixels) / view.scale - shift) / side) + 1;
    for (let copy = first; copy <= last; copy += 1) {
        const texels = axisTexels(
            snap,
            {
                centre: (shift + copy * side + side / 2) * view.scale - camera,
                size,
                uv: 0,
                copies: 1,
            },
            side,
            pixels,
        );
        texels.forEach((texel, pixel) => {
            if (texel >= 0) out[pixel] = texel;
        });
    }
    return out;
}

const EVEN_LAYERS = ["Both", "Across", "Down", "Band", "Post"];

describe("a repeated image even on each repeated axis", () => {
    it("draws as one quad for repeat X, repeat Y and both, with parallax and offset", () => {
        for (const name of EVEN_LAYERS) {
            const { layer, index } = imageLayer(images, name);
            let drawn = 0;
            for (const view of views()) {
                const quads = quadsOf(images, index, view);
                const label = `${name} at ${view.scale}, camera ${view.camera.x}, ${view.camera.y}, view ${view.width} x ${view.height}`;
                const shift = shiftOf(images, layer, view);
                if (!meetsView(layer, shift, view)) {
                    expect(quads, label).toEqual([]);
                    continue;
                }
                drawn += 1;
                expect(quads, label).toHaveLength(1);
                const quad = quads[0]!;
                const { scale } = view;
                const left = quad.x / scale - quad.width / scale / 2;
                const top = quad.y / scale - quad.height / scale / 2;
                expect([quad.u, quad.v, quad.rotation], label).toEqual([0, 0, 0]);
                // A repeated axis: whole copies from one on the grid at the shift, over the view.
                // Otherwise: the even-sided PNG once, at the shift.
                const axes = [
                    {
                        repeat: layer.repeatX,
                        side: layer.imageWidth,
                        start: left,
                        size: quad.width / scale,
                        copies: quad.uw,
                        shift: shift.x,
                        from: view.camera.x / scale,
                        length: view.width / scale,
                    },
                    {
                        repeat: layer.repeatY,
                        side: layer.imageHeight,
                        start: top,
                        size: quad.height / scale,
                        copies: quad.vh,
                        shift: shift.y,
                        from: view.camera.y / scale,
                        length: view.height / scale,
                    },
                ];
                for (const axis of axes) {
                    if (!axis.repeat) {
                        expect(axis.copies, label).toBe(1);
                        expect(axis.start, label).toBeCloseTo(axis.shift, 9);
                        expect(axis.size, label).toBe(axis.side + (axis.side % 2));
                        continue;
                    }
                    expect(axis.side % 2, label).toBe(0);
                    expect(Number.isInteger(axis.copies), label).toBe(true);
                    expect(axis.size, label).toBe(axis.copies * axis.side);
                    const steps = (axis.start - axis.shift) / axis.side;
                    expect(Math.abs(steps - Math.round(steps)), label).toBeLessThan(1e-9);
                    expect(axis.start, label).toBeLessThanOrEqual(axis.from);
                    expect(axis.start + axis.side, label).toBeGreaterThan(axis.from);
                    expect(axis.start + axis.size, label).toBeGreaterThanOrEqual(
                        axis.from + axis.length,
                    );
                    expect(axis.start + axis.size - axis.side, label).toBeLessThan(
                        axis.from + axis.length,
                    );
                }
                // Even sides at an integer scale: each engine puts the edges on whole pixels.
                expect(Number.isInteger(quad.width / 2) && Number.isInteger(quad.height / 2)).toBe(
                    true,
                );
            }
            expect(drawn, name).toBeGreaterThan(views().length / 2);
        }
    });

    it("shows the pixels of the copies, with each supported engine's snapping", () => {
        for (const name of EVEN_LAYERS) {
            const { layer, index } = imageLayer(images, name);
            for (const view of views()) {
                const shift = shiftOf(images, layer, view);
                if (!meetsView(layer, shift, view)) continue;
                const [quad] = quadsOf(images, index, view);
                const evenWidth = layer.imageWidth + (layer.imageWidth % 2);
                const evenHeight = layer.imageHeight + (layer.imageHeight % 2);
                for (const [engine, snap] of Object.entries(SNAPS)) {
                    const label = `${name} on ${engine} at ${view.scale}, camera ${view.camera.x}, ${view.camera.y}, view ${view.width} x ${view.height}`;
                    const columns = axisTexels(
                        snap,
                        {
                            centre: quad!.x - view.camera.x,
                            size: quad!.width,
                            uv: quad!.u,
                            copies: quad!.uw,
                        },
                        evenWidth,
                        view.width,
                    );
                    const rows = axisTexels(
                        snap,
                        {
                            centre: quad!.y - view.camera.y,
                            size: quad!.height,
                            uv: quad!.v,
                            copies: quad!.vh,
                        },
                        evenHeight,
                        view.height,
                    );
                    const expectedColumns = layer.repeatX
                        ? gridTexels(snap, shift.x, evenWidth, view, view.camera.x, view.width)
                        : columns;
                    const expectedRows = layer.repeatY
                        ? gridTexels(snap, shift.y, evenHeight, view, view.camera.y, view.height)
                        : rows;
                    expect(columns, label).toEqual(expectedColumns);
                    expect(rows, label).toEqual(expectedRows);
                    // A repeated axis is covered from edge to edge.
                    if (layer.repeatX) expect(columns, label).not.toContain(-1);
                    if (layer.repeatY) expect(rows, label).not.toContain(-1);
                }
            }
        }
    });
});

describe("a repeated image odd on a repeated axis", () => {
    it("keeps one quad of the even-sided PNG per copy, one image apart", () => {
        for (const name of ["Both", "Across", "Down"]) {
            const { layer, index } = imageLayer(oddImages, name);
            const view = { camera: { x: 7, y: 5 }, width: 255, height: 191, scale: 1 };
            const quads = quadsOf(oddImages, index, view);
            const columns = new Set(quads.map((quad) => quad.x));
            const rows = new Set(quads.map((quad) => quad.y));
            expect(quads.length, name).toBe(columns.size * rows.size);
            expect(columns.size > 1, name).toBe(layer.repeatX);
            expect(rows.size > 1, name).toBe(layer.repeatY);
            for (const quad of quads) {
                expect(quad, name).toMatchObject({ width: 6, height: 4, u: 0, v: 0, uw: 1, vh: 1 });
            }
            const xs = [...columns].sort((a, b) => a - b);
            const ys = [...rows].sort((a, b) => a - b);
            for (let i = 1; i < xs.length; i += 1) expect(xs[i]! - xs[i - 1]!).toBe(5);
            for (let i = 1; i < ys.length; i += 1) expect(ys[i]! - ys[i - 1]!).toBe(3);
        }
    });
});

describe("an image drawn by a repeated and a layer that does not repeat", () => {
    it("draws both from the image's one asset, the one that does not repeat as the PNG once", () => {
        const view = { camera: { x: 0, y: 0 }, width: 256, height: 192, scale: 1 };
        const still = imageLayer(images, "Still");
        const across = imageLayer(images, "Across");
        const [once] = quadsOf(images, still.index, view);
        const [repeated] = quadsOf(images, across.index, view);
        expect(once!.texture).toBe(repeated!.texture);
        expect(once).toMatchObject({
            x: 100 + 3,
            y: 60 + 2,
            width: 6,
            height: 4,
            u: 0,
            v: 0,
            uw: 1,
            vh: 1,
        });
        expect(repeated!.uw).toBeGreaterThan(1);
    });

    it("asks for every image's asset with repeat addressing, once per image", () => {
        const imageAsset = vi.fn((id: string, url: string, sampling?: { address: string }) => ({
            id,
            url,
            sampling,
        }));
        const assets = assetsFor(images, imageAsset);
        expect(assets.map((asset) => [asset.id, asset.sampling])).toEqual([
            ["ngne-tilemap:conformance/tile", { address: "repeat" }],
            ["ngne-tilemap:conformance/band", { address: "repeat" }],
            ["ngne-tilemap:conformance/post", { address: "repeat" }],
        ]);
        // A tileset's atlas keeps the engine's default sampling: the call has no third argument.
        const layered = assetsFor(tilemapOf("layers"), imageAsset);
        const calls = new Map(imageAsset.mock.calls.map((call) => [call[0], call.length]));
        expect(layered.length).toBeGreaterThan(1);
        for (const asset of layered) {
            const image = asset.id.endsWith("/sky");
            expect(calls.get(asset.id), asset.id).toBe(image ? 3 : 2);
        }
    });
});
