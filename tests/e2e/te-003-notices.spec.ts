import { expect, test } from "@playwright/test";
import type { Page } from "@playwright/test";
import { collectErrors, openShell, region, REGIONS } from "./te-003-support";
import { openApp } from "./support/wait";

// TE-003: the WebGPU-required notice (SUITE §3, `se-design` §7), and no notice on a working shell.
// The window-too-small notice of a small window is @ngne/editor-ui's, tested there.

const webGpuNotice = (page: Page) => page.locator('[data-notice="webgpu-required"]');
const tooSmallNotice = (page: Page) => page.locator('[data-notice="window-too-small"]');

/** The notice of `se-design` §7 for `reason`, named for this editor, over the whole window. */
async function expectWebGpuNotice(page: Page, reason: "no-api" | "no-adapter") {
    const notice = webGpuNotice(page);
    await expect(notice).toBeVisible();
    await expect(notice.getByRole("heading", { name: "WebGPU required" })).toBeVisible();
    await expect(notice).toContainText(
        "NGNE Tilemap Editor draws with the NGNE engine, which runs on WebGPU only",
    );
    await expect(notice).not.toContainText("Sprite");
    // What is missing, supported browsers, how to enable acceleration.
    await expect(notice.getByRole("heading", { name: "What is missing" })).toBeVisible();
    await expect(notice.locator("[data-notice-reason]")).toHaveAttribute(
        "data-notice-reason",
        reason,
    );
    await expect(notice.getByRole("heading", { name: "Supported browsers" })).toBeVisible();
    await expect(notice).toContainText("Desktop Chrome or Edge");
    await expect(notice.getByRole("heading", { name: "How to enable acceleration" })).toBeVisible();
    await expect(notice.getByRole("listitem")).toHaveCount(3);
    // Full window, and the editor is not there at all.
    expect(await notice.boundingBox()).toEqual({ x: 0, y: 0, ...page.viewportSize() });
    await expect(page.locator("[data-region]")).toHaveCount(0);
}

test("with navigator.gpu absent the WebGPU-required notice names NGNE Tilemap Editor", async ({
    page,
}) => {
    const errors = collectErrors(page);
    await page.addInitScript(() => {
        delete (Navigator.prototype as { gpu?: unknown }).gpu;
    });
    await openApp(page);
    expect(await page.evaluate(() => "gpu" in navigator)).toBe(false);
    await expectWebGpuNotice(page, "no-api");
    await expect(webGpuNotice(page)).toContainText("navigator.gpu is missing");
    expect(errors).toEqual([]);
});

test("when no adapter can be acquired the WebGPU-required notice says so", async ({ page }) => {
    const errors = collectErrors(page);
    await page.addInitScript(() => {
        Object.defineProperty(Navigator.prototype, "gpu", {
            configurable: true,
            get: () => ({ requestAdapter: () => Promise.resolve(null) }),
        });
    });
    await openApp(page);
    await expectWebGpuNotice(page, "no-adapter");
    await expect(webGpuNotice(page)).toContainText("no graphics adapter is available");
    expect(errors).toEqual([]);
});

test("when adapter acquisition fails the WebGPU-required notice shows the browser's error", async ({
    page,
}) => {
    const errors = collectErrors(page);
    await page.addInitScript(() => {
        Object.defineProperty(Navigator.prototype, "gpu", {
            configurable: true,
            get: () => ({
                requestAdapter: () => Promise.reject(new Error("adapter request blocked")),
            }),
        });
    });
    await openApp(page);
    await expectWebGpuNotice(page, "no-adapter");
    await expect(webGpuNotice(page)).toContainText("adapter request blocked");
    expect(errors).toEqual([]);
});

test("with WebGPU available the shell renders without a notice or an error", async ({ page }) => {
    const errors = collectErrors(page);
    await openShell(page);
    for (const id of REGIONS) await expect(region(page, id)).toBeVisible();
    await expect(webGpuNotice(page)).toHaveCount(0);
    await expect(tooSmallNotice(page)).toHaveCount(0);
    expect(errors).toEqual([]);
});
