import { Camera, Frame } from "@ngne/core";
import { describe, expect, it } from "vitest";
import { drawTilemap, readTilemap } from "../../src/core/runtime/runtime";
import type { Tilemap } from "../../src/core/runtime/runtime";
import { atlasFor, layer, tilemapJson } from "./te-050-support";

// BRIEF D17: the runtime keeps its render-scale option (SPEC 11.2, ENGINE §7). The runtime's
// quads go through the pinned engine's own `Frame` with `pixelSnap` on, the camera on half
// render pixels, which is where rounding can split two tiles. Through `options.scale` the
// tiles of a row meet without a gap or an overlap at whole-number scales. Through
// `Camera.zoom` with the camera in map pixels, the engine rounds each tile's distance from the
// camera on its own, and at zoom 3 and 5 neighbours land a pixel apart: the gap of ENGINE §7
// that keeps the option. When an engine release closes it, the last test fails, so the
// decision is looked at again. 0.4.0 and 0.5.0 snap even-sized quads alike (SPEC 11.4).

const COLUMNS = 64;
const ASSETS = new Set(["ngne-tilemap:test-game/ts"]);
/** Floats per quad in `Frame.data`; its first two are the snapped top-left corner. */
const STRIDE = 14;

/** One row of `COLUMNS` cells of `tile` px, every cell the same tile. */
function row(tile: number): Tilemap {
    const json = tilemapJson(
        { width: COLUMNS, height: 1, tileWidth: tile, tileHeight: tile },
        { name: "ts", tileWidth: tile, tileHeight: tile, nextTileId: 1, tiles: [] },
        [layer(1, "Ground", { data: new Array<number>(COLUMNS).fill(1) })],
    );
    return readTilemap(json, { ts: atlasFor("ts", 1, tile, tile) });
}

/**
 * Draws `tilemap` into an engine frame and returns the snapped left edge of each quad, left to
 * right. `scale` goes to `options.scale` and `zoom` to the camera; `cameraX` is in world units.
 */
function leftEdges(
    tilemap: Tilemap,
    view: { scale: number; zoom: number; cameraX: number; pixels: number },
): number[] {
    const camera = new Camera();
    camera.pixelSnap = true;
    camera.cut(view.cameraX, 0, view.zoom);
    const frame = new Frame();
    frame.reset();
    frame.scene(camera, 1);
    drawTilemap(frame, tilemap, camera, {
        elapsedMs: 0,
        viewWidth: view.pixels / view.zoom,
        viewHeight: (tilemap.tileHeight * view.scale * 2) / view.zoom,
        assets: ASSETS,
        scale: view.scale,
        report: (message) => {
            throw new Error(message);
        },
    });
    const edges: number[] = [];
    for (let quad = 0; quad < frame.count; quad += 1) edges.push(frame.data[quad * STRIDE]!);
    return edges;
}

/** The half render pixels from 0 to 512 where a row's neighbours do not meet at `step`. */
function seams(
    tilemap: Tilemap,
    scale: number,
    zoom: number,
    camera: (half: number) => number,
): number[] {
    const step = tilemap.tileWidth * scale * zoom;
    const found: number[] = [];
    for (let half = 0; half <= 512; half += 0.5) {
        const edges = leftEdges(tilemap, { scale, zoom, cameraX: camera(half), pixels: 1280 });
        expect(edges.length).toBeGreaterThan(8);
        if (edges.some((edge, i) => i > 0 && edge - edges[i - 1]! !== step)) found.push(half);
    }
    return found;
}

describe("render scale through options.scale", () => {
    it("snaps each tile to the render pixel its map position times the scale gives", () => {
        // A 15 px tile draws its 16 px rectangle (FORMAT 1.3): edges 45 render pixels apart.
        expect(leftEdges(row(15), { scale: 3, zoom: 1, cameraX: 0, pixels: 160 })).toEqual([
            0, 45, 90, 135,
        ]);
        expect(leftEdges(row(16), { scale: 3, zoom: 1, cameraX: 7.5, pixels: 160 })).toEqual([
            -7, 41, 89, 137,
        ]);
    });

    it("draws even and odd tiles without seams on half-pixel cameras at scales 2, 3 and 5", () => {
        for (const tile of [16, 15]) {
            for (const scale of [2, 3, 5]) {
                expect(
                    seams(row(tile), scale, 1, (half) => half),
                    `${tile} px ×${scale}`,
                ).toEqual([]);
            }
        }
    });
});

describe("render scale through Camera.zoom (ENGINE §7)", () => {
    it("draws without seams at zoom 2, but splits neighbours at zoom 3 and 5", () => {
        const tilemap = row(16);
        // The camera in map pixels: the half render pixel divided by the zoom.
        expect(seams(tilemap, 1, 2, (half) => half / 2)).toEqual([]);
        for (const zoom of [3, 5]) {
            const found = seams(tilemap, 1, zoom, (half) => half / zoom);
            expect(found.length, `zoom ${zoom}`).toBeGreaterThan(0);
            expect(
                found.every((half) => half % 1 === 0.5),
                `zoom ${zoom}`,
            ).toBe(true);
        }
    });
});
