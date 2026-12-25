// node npm/try.mjs [DIR]
//
// Installs what `npm/pack.mjs` made in DIR (npm/out) into a project of `golden/projects`, as somebody
// would, builds it with `npm run build`, and compares what comes out with what roblox-ts made of it.
// npm asks only a registry on this machine: nothing is looked up or published anywhere else.
import assert from "node:assert";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawn } from "node:child_process";
import { serve } from "./registry.mjs";

const repo = path.join(import.meta.dirname, "..");
const from = path.join(repo, "golden/projects/long_loops");
const packages = path.resolve(process.argv[2] ?? path.join(import.meta.dirname, "out"));
const temp = fs.mkdtempSync(path.join(os.tmpdir(), "bloodmoon-npm-"));
const dir = path.join(temp, "project");
const at = await serve(packages);

/** Runs npm in the project. The registry answers meanwhile, so it cannot be waited for in one go. */
const npm = args =>
	new Promise((done, fail) => {
		const env = { ...process.env, npm_config_registry: at.url, npm_config_cache: path.join(temp, "cache"), npm_config_audit: "false", npm_config_fund: "false", npm_config_update_notifier: "false" };
		const child = spawn(`npm ${args}`, { cwd: dir, env, shell: true });
		let said = "";
		for (const from of [child.stdout, child.stderr]) from.on("data", text => (said += text));
		child.on("close", status => (status === 0 ? done(said) : fail(new Error(`npm ${args}: ${said}`))));
	});

try {
	fs.cpSync(path.join(from, "project"), dir, { recursive: true });
	const manifest = JSON.parse(fs.readFileSync(path.join(dir, "package.json"), "utf8"));
	fs.writeFileSync(path.join(dir, "package.json"), JSON.stringify({ ...manifest, private: true, scripts: { build: "bloodmoon" }, devDependencies: { bloodmoon: "*" } }));
	await npm("install");
	for (const p of ["types", "compiler-types"]) fs.cpSync(path.join(repo, "oracle/node_modules/@rbxts", p), path.join(dir, "node_modules/@rbxts", p), { recursive: true });
	console.log((await npm("exec --no -- bloodmoon --version")).trim());
	await npm("run build");
	const made = path.join(from, "made");
	const files = fs.readdirSync(made, { recursive: true, withFileTypes: true }).filter(e => e.isFile()).map(e => path.relative(made, path.join(e.parentPath, e.name)));
	for (const f of files) assert.equal(fs.readFileSync(path.join(dir, f), "utf8"), fs.readFileSync(path.join(made, f), "utf8"), f);
	console.log(`try: ${files.length} files are those of roblox-ts`);

	// `bloodmoon test` finds the program that lies beside its own, also through npm's link.
	const jest = path.join(dir, "node_modules/@rbxts/jest-globals");
	fs.mkdirSync(jest, { recursive: true });
	fs.writeFileSync(path.join(jest, "package.json"), JSON.stringify({ name: "@rbxts/jest-globals", version: "1.0.0", main: "init.luau", types: "index.d.ts" }));
	fs.writeFileSync(path.join(jest, "init.luau"), "return {}\n");
	fs.writeFileSync(path.join(jest, "index.d.ts"), "export declare function it(name: string, run: () => void): void;\nexport declare function expect(value: unknown): { toBe(this: unknown, other: unknown): void };\n");
	const spec = sum => fs.writeFileSync(path.join(dir, "src/a.spec.ts"), `import { expect, it } from "@rbxts/jest-globals";\nit("adds", () => expect(1 + 1).toBe(${sum}));\n`);
	spec(2);
	console.log((await npm("exec --no -- bloodmoon test")).trim());
	spec(3);
	await assert.rejects(npm("exec --no -- bloodmoon test"), /src\/a\.spec\.ts:2/, "a spec that is wrong fails, and says where");
} finally {
	at.close();
	fs.rmSync(temp, { recursive: true, force: true });
}
