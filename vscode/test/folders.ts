// Makes the folders that the tests look at, as the package managers lay them out.
import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";
import type { TestContext } from "node:test";

/** A file by its text, a link by what it leads to, a program by its text. */
export type Files = Record<string, string | { link: string } | { program: string }>;

export function write(root: string, files: Files): void {
	for (const [name, what] of Object.entries(files)) {
		const file = path.join(root, name);
		fs.mkdirSync(path.dirname(file), { recursive: true });
		if (typeof what === "string") fs.writeFileSync(file, what);
		else if ("link" in what) fs.symlinkSync(what.link, file, "junction");
		else fs.writeFileSync(file, what.program, { mode: 0o755 });
	}
}

/** A folder with these files, which is gone after the test. */
export function folder(t: Pick<TestContext, "after">, files: Files): string {
	const root = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bloodmoon-vscode-")));
	t.after(() => fs.rmSync(root, { recursive: true, force: true }));
	write(root, files);
	return root;
}

const SYSTEMS = ["win32-x64", "linux-x64", "linux-arm64", "darwin-arm64"];
const VERSION = "0.9.0";

export const LAUNCHER: Files = {
	"package.json": JSON.stringify({
		name: "bloodmoon",
		version: VERSION,
		bin: { bloodmoon: "bloodmoon.js" },
		optionalDependencies: Object.fromEntries(SYSTEMS.map(system => [`@rofoundry/bloodmoon-${system}`, VERSION])),
	}),
	"bloodmoon.js": { program: "#!/usr/bin/env node\n" },
};

export const native = (system: string, program = ""): Files => ({
	"package.json": JSON.stringify({ name: `@rofoundry/bloodmoon-${system}`, version: VERSION }),
	[system.startsWith("win32") ? "bloodmoon.exe" : "bloodmoon"]: { program },
});

export const within = (folder: string, files: Files): Files => Object.fromEntries(Object.entries(files).map(([name, what]) => [`${folder}/${name}`, what]));

/** `node_modules` as npm, Yarn and Bun write it: everything side by side. */
export const flat = (system: string, program?: string): Files => ({
	...within("node_modules/bloodmoon", LAUNCHER),
	...within(`node_modules/@rofoundry/bloodmoon-${system}`, native(system, program)),
});

/** As pnpm writes it, and Yarn with `nodeLinker: pnpm`: links into a store, where each package has beside it what it needs. */
export const linked = (system: string, program?: string): Files => ({
	...within(`node_modules/.pnpm/bloodmoon@${VERSION}/node_modules/bloodmoon`, LAUNCHER),
	...within(`node_modules/.pnpm/@rofoundry+bloodmoon-${system}@${VERSION}/node_modules/@rofoundry/bloodmoon-${system}`, native(system, program)),
	[`node_modules/.pnpm/bloodmoon@${VERSION}/node_modules/@rofoundry/bloodmoon-${system}`]: {
		link: `../../../@rofoundry+bloodmoon-${system}@${VERSION}/node_modules/@rofoundry/bloodmoon-${system}`,
	},
	"node_modules/bloodmoon": { link: `.pnpm/bloodmoon@${VERSION}/node_modules/bloodmoon` },
});
