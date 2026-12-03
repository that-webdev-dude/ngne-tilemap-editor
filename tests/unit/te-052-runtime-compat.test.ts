import { existsSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import ts from "typescript";
import { afterAll, describe, expect, it } from "vitest";
import { generateRuntime } from "../../src/core/runtime/generate";
import { BROKEN_FIELD, RENAMED_FIELD, renameSpriteField } from "../runtime-compat/contract";
import { COMPAT_TABLES } from "../runtime-compat/tables";

// TE-052: the runtime compile matrix (SPEC 11.4). `npm run compat` installs each folder's engine
// and compiles its fixture game; these tests check the folders, the workflows, and compile the
// game against the app's own @ngne/core 0.4.0, intact and with its contract broken.

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "../..");
const COMPAT = join(ROOT, "tests/runtime-compat");
const ENGINE = "@ngne/core";
// The engines of BRIEF D15.
const PINNED = ["0.4.0", "0.5.0"];
const FOLDERS = [...PINNED, "latest"];

const read = (path: string) => readFileSync(join(ROOT, path), "utf8");
const json = (path: string) => JSON.parse(read(path)) as Record<string, unknown>;

interface Lockfile {
    packages: Record<string, { version?: string; resolved?: string }>;
}

describe("runtime compat folders", () => {
    it("are the supported engines and latest, and npm run compat checks the supported ones", () => {
        // A folder without a manifest is left over from another checkout: git ignores its content.
        const folders = readdirSync(COMPAT).filter((name) =>
            existsSync(join(COMPAT, name, "package.json")),
        );
        expect(folders.sort()).toEqual(FOLDERS);
        const list = /^const PINNED = (\[.*\]);$/m.exec(read("scripts/runtime-compat.ts"))?.[1];
        expect(JSON.parse(list ?? "null")).toEqual(PINNED);
    });

    it("pins each engine version in its own folder, with its own lockfile", () => {
        for (const version of PINNED) {
            const folder = `tests/runtime-compat/${version}`;
            const manifest = json(`${folder}/package.json`);
            expect(manifest.dependencies, version).toEqual({ [ENGINE]: version });
            expect(manifest.devDependencies, version).toBeUndefined();
            const lock = json(`${folder}/package-lock.json`) as unknown as Lockfile;
            expect(Object.keys(lock.packages).sort(), version).toEqual([
                "",
                `node_modules/${ENGINE}`,
            ]);
            expect(lock.packages[`node_modules/${ENGINE}`]?.version, version).toBe(version);
        }
        // Not dependencies of the app.
        const app = json("package.json");
        expect(Object.keys({ ...(app.dependencies as object) })).not.toContain("ngne");
        expect(Object.keys({ ...(app.devDependencies as object) })).not.toContain("ngne");
    });

    it("installs the newest @ngne/core in latest, with no lockfile", () => {
        expect(json("tests/runtime-compat/latest/package.json").dependencies).toEqual({
            "@ngne/core": "latest",
        });
        expect(existsSync(join(COMPAT, "latest/package-lock.json"))).toBe(false);
    });

    it("compiles under the settings of BRIEF 6 plus the strict flags of SPEC 11.4", () => {
        const base = ts.readConfigFile(join(COMPAT, "tsconfig.base.json"), ts.sys.readFile);
        expect(base.config.compilerOptions).toEqual({
            target: "ES2022",
            lib: ["ES2022", "DOM"],
            module: "ESNext",
            moduleResolution: "Bundler",
            types: [],
            skipLibCheck: false,
            noEmit: true,
            verbatimModuleSyntax: true,
            allowImportingTsExtensions: false,
            resolveJsonModule: false,
            strict: true,
            exactOptionalPropertyTypes: true,
            noUnusedLocals: true,
            noUnusedParameters: true,
        });
        for (const folder of FOLDERS) {
            expect(json(`tests/runtime-compat/${folder}/tsconfig.json`), folder).toEqual({
                extends: "../tsconfig.base.json",
                include: ["*.ts"],
            });
        }
    });

    it("writes one fixture game into each folder, importing @ngne/core", () => {
        const game = read("tests/runtime-compat/game.ts");
        expect(game.split("\n")[0]).toContain('from "@ngne/core";');
        // The folders keep no copy: the compat script writes it, and git ignores it.
        expect(read(".gitignore")).toContain("\ntests/runtime-compat/*/game.ts\n");
    });

    it("calls every function the generated runtime exports, and draws in scene.render", () => {
        const runtime = generateRuntime(COMPAT_TABLES);
        const game = read("tests/runtime-compat/game.ts");
        const functions = [...runtime.matchAll(/^export (?:async )?function (\w+)/gm)].map(
            (match) => match[1]!,
        );
        expect(functions.length).toBeGreaterThanOrEqual(15);
        for (const name of functions) expect(game, name).toMatch(new RegExp(`\\b${name}\\(`));
        expect(game).toContain('from "./ngne-tilemap";');
        expect(game).toMatch(/instanceof TilemapError/);
        expect(game).toMatch(/scene\.render\(\(frame\) => \{\s*drawTilemap\(frame,/);
    });
});

describe("the fixture game against the app's @ngne/core 0.4.0", () => {
    const folder = mkdtempSync(join(tmpdir(), "te-052-"));
    afterAll(() => rmSync(folder, { recursive: true, force: true }));
    writeFileSync(join(folder, "ngne-tilemap.ts"), generateRuntime(COMPAT_TABLES));
    writeFileSync(join(folder, "game.ts"), read("tests/runtime-compat/game.ts"));

    const engine = join(ROOT, "node_modules/@ngne/core");
    const renderer = join(engine, "dist/engine/renderer.d.ts").replace(/\\/g, "/");

    /** The messages of compiling the game, with `edit` applied to the engine's renderer types. */
    function compile(edit: (source: string) => string = (source) => source): string[] {
        const base = ts.readConfigFile(join(COMPAT, "tsconfig.base.json"), ts.sys.readFile);
        const { options } = ts.parseJsonConfigFileContent(
            { compilerOptions: base.config.compilerOptions, files: [] },
            ts.sys,
            folder,
        );
        expect(JSON.parse(read("node_modules/@ngne/core/package.json")).version).toBe("0.4.0");
        options.paths = { "@ngne/core": [join(engine, "dist/engine/index.d.ts")] };
        const host = ts.createCompilerHost(options);
        const getSourceFile = host.getSourceFile.bind(host);
        host.getSourceFile = (name, language, ...rest) =>
            name.replace(/\\/g, "/") === renderer
                ? ts.createSourceFile(name, edit(readFileSync(renderer, "utf8")), language)
                : getSourceFile(name, language, ...rest);
        const program = ts.createProgram([join(folder, "game.ts")], options, host);
        return ts
            .getPreEmitDiagnostics(program)
            .map((diagnostic) => ts.flattenDiagnosticMessageText(diagnostic.messageText, "\n"));
    }

    it("compiles", () => {
        expect(compile()).toEqual([]);
    }, 60_000);

    it("fails to compile when the engine's Sprite renames a field the runtime sets", () => {
        const messages = compile((source) => renameSpriteField(source) ?? "");
        expect(messages.length).toBeGreaterThan(0);
        expect(messages.join("\n")).toContain(`"${BROKEN_FIELD}"`);
    }, 60_000);
});

describe("renameSpriteField", () => {
    it("renames the depth field of Sprite and nothing else", () => {
        const source = read("node_modules/@ngne/core/dist/engine/renderer.d.ts");
        const renamed = renameSpriteField(source);
        expect(renamed).not.toBeNull();
        const before = source.split("\n");
        const after = renamed!.split("\n");
        const changed = before.flatMap((line, index) =>
            line === after[index] ? [] : [[line, after[index]]],
        );
        expect(changed).toEqual([
            [`    ${BROKEN_FIELD}?: number;`, `    ${RENAMED_FIELD}?: number;`],
        ]);
    });

    it("renames it when Sprite is a type alias", () => {
        expect(
            renameSpriteField("export type Sprite = {\n    x: number;\n    depth?: number;\n};\n"),
        ).toBe(`export type Sprite = {\n    x: number;\n    ${RENAMED_FIELD}?: number;\n};\n`);
    });

    it("finds nothing in a file without Sprite's depth", () => {
        expect(renameSpriteField("export interface Sprite {\n    x: number;\n}\n")).toBeNull();
        expect(renameSpriteField("export interface Other {\n    depth?: number;\n}\n")).toBeNull();
    });
});

describe("workflows", () => {
    it("compile the pinned folders in the required CI run", () => {
        const ci = read(".github/workflows/ci.yml");
        const job = /^ {4}runtime-compat:\n((?: {8}.*\n|\n)*)/m.exec(ci)?.[1] ?? "";
        expect(job).toContain("- run: npm ci --ignore-scripts\n");
        expect(job).toContain("- run: npm run compat\n");
        expect(ci).not.toContain("continue-on-error");
        expect(ci).not.toMatch(/compat -- latest/);
    });

    it("check latest weekly in a workflow of its own, report-only", () => {
        const latest = read(".github/workflows/runtime-latest.yml");
        expect(latest).toMatch(/^ {4}schedule:\n {8}- cron: "[^"]+"\n/m);
        expect(latest).toContain("workflow_dispatch:");
        expect(latest).not.toMatch(/^ {4}(push|pull_request):/m);
        expect(latest).toContain("- run: npm run compat -- latest\n");
    });

    it("install the app's dependencies without their lifecycle scripts", () => {
        for (const file of ["ci.yml", "runtime-latest.yml"]) {
            const installs = read(`.github/workflows/${file}`).match(/\bnpm (?:ci|install)\b.*$/gm);
            expect(installs?.length, file).toBeGreaterThan(0);
            for (const line of installs ?? []) expect(line, file).toContain("--ignore-scripts");
        }
    });
});
