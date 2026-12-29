// node release/npm/try.mjs [DIR]
//
// Installs what `release/npm/pack.mjs` made in DIR (npm/out) into a project of `tests/fixtures/projects`, as somebody
// would, builds it with `npm run build`, and compares what comes out with what roblox-ts made of it.
// Then it tries every other command that CHANGELOG.md tells of, so that a list of what is new is true
// for whoever installs the packages, on each system.
// npm asks only a registry on this machine: nothing is looked up or published anywhere else.
import assert from "node:assert";
import fs from "node:fs";
import net from "node:net";
import os from "node:os";
import path from "node:path";
import { spawn } from "node:child_process";
import { serve } from "./registry.mjs";

const repo = path.join(import.meta.dirname, "../..");
const from = path.join(repo, "tests/fixtures/projects/long_loops");
const packages = path.resolve(process.argv[2] ?? path.join(import.meta.dirname, "out"));
const temp = fs.mkdtempSync(path.join(os.tmpdir(), "bloodmoon-npm-"));
const dir = path.join(temp, "project");
const at = await serve(packages);

/** Runs npm in the project. The registry answers meanwhile, so it cannot be waited for in one go. */
const npm = (args, more = {}) =>
	new Promise((done, fail) => {
		const env = { ...process.env, npm_config_registry: at.url, npm_config_cache: path.join(temp, "cache"), npm_config_audit: "false", npm_config_fund: "false", npm_config_update_notifier: "false", ...more };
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
	for (const p of ["types", "compiler-types"]) fs.cpSync(path.join(repo, "tests/reference/roblox-ts/node_modules/@rbxts", p), path.join(dir, "node_modules/@rbxts", p), { recursive: true });
	const types = path.join(dir, "node_modules/bloodmoon");
	for (const f of fs.readdirSync(types, { recursive: true }).filter(f => f.endsWith(".d.ts"))) assert.doesNotMatch(fs.readFileSync(path.join(types, f), "utf8"), /^\/\/ *(end )?held/m, f);
	assert.ok(fs.existsSync(path.join(types, "tsconfig.json")), "the options that a project extends are in the package");
	console.log((await npm("exec --no -- bloodmoon --version")).trim());
	await npm("run build");
	const made = path.join(from, "made");
	const files = fs.readdirSync(made, { recursive: true, withFileTypes: true }).filter(e => e.isFile()).map(e => path.relative(made, path.join(e.parentPath, e.name)));
	for (const f of files) assert.equal(fs.readFileSync(path.join(dir, f), "utf8"), fs.readFileSync(path.join(made, f), "utf8"), f);
	console.log(`try: ${files.length} files are those of roblox-ts`);

	// A second program of that name on PATH, as from `npm install --global`: the last build is still known for its own.
	const other = path.join(temp, "other");
	fs.mkdirSync(other);
	for (const name of ["bloodmoon", "bloodmoon.exe"]) fs.writeFileSync(path.join(other, name), "", { mode: 0o755 });
	const kept = path.join(dir, "node_modules/.cache/bloodmoon");
	fs.rmSync(kept, { recursive: true, force: true });
	const said = await npm("exec --no -- bloodmoon", { PATH: `${process.env.PATH}${path.delimiter}${other}` });
	assert.doesNotMatch(said, /warning/);
	assert.ok(fs.existsSync(kept) && fs.readdirSync(kept).length > 0, "a build is kept for the next");
	console.log("try: a build is kept beside another bloodmoon on PATH");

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

	const write = (file, text) => fs.writeFileSync(path.join(dir, file), text);
	const read = file => fs.readFileSync(path.join(dir, file), "utf8");
	const run = args => npm(`exec --no -- bloodmoon ${args}`);
	fs.rmSync(path.join(dir, "src/a.spec.ts"));

	write("src/ugly.ts", "export const list = [ 1,2 ]\nexport function first( ) { return list [0] }\n");
	await assert.rejects(run("fmt --check src/ugly.ts"), /src\/ugly\.ts/, "a file that is not formatted is named");
	await run("fmt src/ugly.ts");
	assert.equal(read("src/ugly.ts"), "export const list = [1, 2];\nexport function first() {\n  return list[0];\n}\n");
	await run("fmt --check src/ugly.ts");
	console.log("try: fmt");

	write("src/old.ts", "wait(1);\n");
	await assert.rejects(run("lint src/old.ts"), /src\/old\.ts:1:1.*roblox-ts\/prefer-task-library/, "the linter says where and which rule");
	await run("lint --fix src/old.ts");
	assert.equal(read("src/old.ts"), "task.wait(1);\n");
	const own = {
		find: "$X.size() === 0",
		types: { $X: "ReadonlySet<unknown>" },
		message: "Use $X.isEmpty().",
		fix: "$X.isEmpty()",
		valid: ["declare const list: number[]; print(list.size() === 0);"],
		invalid: ["declare const names: Set<string>; print(names.size() === 0);"],
	};
	const alone = {
		find: "$X.PlayerAdded.Connect($$$)",
		"not elsewhere": "$X.GetPlayers()",
		message: "Go over $X.GetPlayers() too.",
		valid: ["declare const p: Players; p.PlayerAdded.Connect(() => {}); print(p.GetPlayers());"],
		invalid: ["declare const p: Players; p.PlayerAdded.Connect(() => {});"],
	};
	write("bloodmoon.json", JSON.stringify({ lint: { own: { "try/is-empty": own, "try/alone": alone } } }));
	write("src/own.ts", "print(new Set<string>().size() === 0);\n");
	await run("lint --test-rules");
	await assert.rejects(run("lint src/own.ts"), /src\/own\.ts:1:7.*try\/is-empty/, "the linter knows the project's own rule");
	await run("lint --fix src/own.ts");
	assert.equal(read("src/own.ts"), "print(new Set<string>().isEmpty());\n");
	fs.rmSync(path.join(dir, "bloodmoon.json"));
	console.log("try: lint, with a rule of the project's own");

	await run("");
	await run("sourcemap -o sourcemap.json");
	assert.match(read("sourcemap.json"), /"filePaths":\["out[^"]*small\.luau"\]/);
	for (const file of ["game.rbxl", "game.rbxlx"]) await run(`pack -o ${file}`);
	assert.equal(fs.readFileSync(path.join(dir, "game.rbxl")).subarray(0, 8).toString("latin1"), "<roblox!");
	assert.match(read("game.rbxlx"), /<string name="Name">small<\/string>/);
	console.log("try: sourcemap and pack");

	// These two run until they are stopped, so they are started without npm between, which would be stopped alone.
	const windows = process.platform === "win32";
	const program = path.join(dir, `node_modules/@rofoundry/bloodmoon-${process.platform}-${process.arch}`, windows ? "bloodmoon.exe" : "bloodmoon");
	/** Starts the program, and stops it when `use` is through, which gets a way to wait until something is so. */
	const during = async (args, use) => {
		const child = spawn(program, args, { cwd: dir });
		const closed = new Promise(done => child.on("close", done));
		let said = "";
		for (const from of [child.stdout, child.stderr]) from.on("data", text => (said += text));
		const until = async (what, is) => {
			for (let i = 0; i < 300; i++) {
				if (await is(said)) return;
				assert.equal(child.exitCode, null, `${args.join(" ")} stopped: ${said}`);
				await new Promise(done => setTimeout(done, 100));
			}
			assert.fail(`${args.join(" ")}: ${what} did not come in 30 s: ${said}`);
		};
		try {
			await use(until);
		} finally {
			child.kill();
			await closed;
		}
	};
	await during(["-w"], async until => {
		await until("the first build", said => /Found 0 errors/.test(said));
		write("src/small.ts", "print(42);\n");
		await until("the build after a change", () => read("out/small.luau").includes("print(42)"));
	});
	console.log("try: -w");
	const port = await new Promise(done => {
		const free = net.createServer().listen(0, "127.0.0.1", () => {
			const { port } = free.address();
			free.close(() => done(port));
		});
	});
	const answers = async () => {
		const answer = await fetch(`http://127.0.0.1:${port}/api/rojo`).catch(() => undefined);
		return answer?.ok && Buffer.from(await answer.arrayBuffer()).includes("long_loops");
	};
	await during(["serve", "--port", String(port)], until => until("an answer", answers));
	await during(["-w", "--serve", "--port", String(port)], async until => {
		await until("an answer", answers);
		write("src/small.ts", "print(43);\n");
		await until("the build after a change", () => read("out/small.luau").includes("print(43)"));
	});
	console.log("try: serve and -w --serve answer as Rojo does");
} finally {
	at.close();
	fs.rmSync(temp, { recursive: true, force: true });
}
