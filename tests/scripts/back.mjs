// node tests/scripts/back.mjs EXE [NAME]
// Holds that one can go from roblox-ts to Bloodmoon and back in the same folder. With `incremental`,
// roblox-ts does not write the Luau of a source again that it has seen as it is, and would not see
// that Bloodmoon wrote another in between. So: stock builds, there is an edit, EXE builds, the edit is
// undone, and stock builds. What is there then has to be what it makes from nothing.
//
// Also holds that both say the same of a project whose `exclude` does not name its output, so that the
// `.d.ts` files of one build are in the program of the next (`built_tests.blood` has the answers).
import "../reference/typescript/on-six.mjs";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";

const here = path.join(import.meta.dirname, "../fixtures");
const oracle = path.join(here, "../reference/roblox-ts/node_modules");
const cli = path.join(oracle, "roblox-ts/out/CLI/cli.js");
const flamework = path.join(here, "../reference/flamework/node_modules/rbxts-transformer-flamework");
const [, , given, only] = process.argv;
if (given === undefined) throw new Error("name the compiler to run");
const exe = path.resolve(given);

const plain = {
	allowSyntheticDefaultImports: true, module: "commonjs", moduleResolution: "Node", noLib: true, moduleDetection: "force",
	strict: true, target: "ESNext", typeRoots: ["node_modules/@rbxts"], rootDir: "src", outDir: "out",
};
const small = {
	"package.json": '{ "name": "@rbxts/small" }',
	"src/index.ts": 'import { b } from "./other";\nexport const a = b;\n',
	"src/other.ts": "export const b = 3;\n",
};
const edited = { "src/other.ts": "export const b = 5;\n" };
const config = more => ({ "tsconfig.json": JSON.stringify({ compilerOptions: { ...plain, ...more }, include: ["src/**/*"] }) });
const asPackage = ["--type", "package"];
/** `files` are the project's, `edit` those that change and change back: `null` for one that goes. */
const projects = [
	{ name: "incremental", files: { ...small, ...config({ incremental: true }) }, edit: edited, args: asPackage },
	{ name: "a file gone", files: { ...small, ...config({ incremental: true }) }, edit: { "src/other.ts": null, "src/index.ts": "export const a = 1;\n" }, args: asPackage },
	{ name: "composite", files: { ...small, ...config({ composite: true, declarationMap: true, tsBuildInfoFile: "kept.tsbuildinfo" }) }, edit: { "src/other.ts": 'export const b = "five";\n' }, args: asPackage },
	{
		name: "flamework",
		from: path.join(here, "projects/flamework/project"),
		files: {
			"tsconfig.json": JSON.stringify({
				extends: "./tsconfig.base.json",
				compilerOptions: { rootDir: "src", outDir: "out", incremental: true, plugins: [{ transform: "rbxts-transformer-flamework", salt: "bloodmoon", idGenerationMode: "short" }] },
			}),
			"src/server/added.ts": 'import { id } from "../shared/macros";\n\nexport class Added {}\nprint(id<Added>(), 3);\n',
		},
		edit: { "src/server/added.ts": 'import { id } from "../shared/macros";\n\nexport class Added {}\nprint(id<Added>(), 5);\n' },
		args: [],
	},
];

const temp = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bloodmoon-back-")));
const put = (dir, files) => {
	for (const [f, text] of Object.entries(files)) {
		const at = path.join(dir, f);
		fs.mkdirSync(path.dirname(at), { recursive: true });
		text === null ? fs.rmSync(at, { recursive: true }) : fs.writeFileSync(at, text);
	}
};
function lay(dir, p) {
	fs.mkdirSync(dir);
	if (p.from !== undefined) {
		fs.cpSync(p.from, dir, { recursive: true });
		fs.renameSync(path.join(dir, "packages"), path.join(dir, "node_modules"));
		fs.symlinkSync(flamework, path.join(dir, "node_modules/rbxts-transformer-flamework"), "junction");
		fs.symlinkSync(path.join(oracle, "roblox-ts"), path.join(dir, "node_modules/roblox-ts"), "junction");
	}
	for (const lib of ["types", "compiler-types"]) fs.cpSync(path.join(oracle, "@rbxts", lib), path.join(dir, "node_modules/@rbxts", lib), { recursive: true });
	put(dir, p.files);
}
/** Every file of a project but those of packages and the notes on a build. */
function files(dir) {
	const out = new Map();
	for (const e of fs.readdirSync(dir, { recursive: true, withFileTypes: true })) {
		const name = path.relative(dir, path.join(e.parentPath, e.name)).replaceAll("\\", "/");
		if (e.isFile() && !name.startsWith("node_modules/") && !name.endsWith(".tsbuildinfo")) out.set(name, fs.readFileSync(path.join(dir, name), "utf8"));
	}
	return out;
}
function build(who, dir, args) {
	const done = who === "stock" ? spawnSync(process.execPath, [cli, ...args], { cwd: dir, encoding: "utf8" }) : spawnSync(exe, args, { cwd: dir, encoding: "utf8" });
	if (done.status !== 0) throw new Error(`${who}: ${done.stdout}${done.stderr}`);
}
/** The files that roblox-ts notes its builds in, with what they hold. */
const notes = dir => fs.readdirSync(dir, { recursive: true }).filter(f => /\.rbxtsc\.tsbuildinfo$/.test(f) && !f.startsWith("node_modules")).map(f => [f, fs.readFileSync(path.join(dir, f), "utf8")]);

let wrong = 0;
const say = (name, what) => {
	wrong++;
	console.log(`${name}: ${what}`);
};
for (const [i, p] of projects.entries()) {
	if (only !== undefined && only !== p.name) continue;
	if (p.from !== undefined && !fs.existsSync(flamework)) {
		console.log(`${p.name}: left out, run \`node tests/reference/flamework/setup.mjs\` first`);
		continue;
	}
	const [back, fresh] = ["back", "fresh"].map(n => path.join(temp, `${i}-${n}`));
	lay(back, p);
	lay(fresh, p);
	build("stock", fresh, p.args);
	build("ours", back, p.args);
	if (notes(back).length > 0) say(p.name, "Bloodmoon has made notes for roblox-ts");
	build("stock", back, p.args);
	const [first] = notes(back);
	if (first === undefined) say(p.name, "roblox-ts makes no notes, so this says nothing");
	build("ours", back, p.args);
	if (notes(back)[0]?.[1] !== first?.[1]) say(p.name, "a build that changes nothing has changed the notes of roblox-ts");
	put(back, p.edit);
	build("ours", back, p.args);
	const between = files(back);
	put(back, Object.fromEntries(Object.keys(p.edit).map(f => [f, p.files[f]])));
	build("stock", back, p.args);
	const [a, b] = [files(back), files(fresh)];
	const differs = [...new Set([...a.keys(), ...b.keys()])].filter(f => a.get(f) !== b.get(f));
	if (differs.length > 0) say(p.name, `not what roblox-ts makes from nothing: ${differs.join(", ")}`);
	if (notes(back)[0]?.[1] !== first?.[1]) say(p.name, "roblox-ts has not made the same notes again");
	if ([...b].every(([f, text]) => between.get(f) === text)) say(p.name, "the edit changed nothing, so this says nothing");
	console.log(`${p.name}: ${b.size} files`);
}
/** What happens to such a project after a good build: files to write, or `null` for what goes. */
const changes = {
	"a note": { "NOTES.txt": "a note" },
	"other options": config({ incremental: true, declaration: true, noUnusedLocals: true }),
	"a source gone that nothing imports": { "src/lone.ts": null },
	"another global declaration": { "src/shared.d.ts": "interface Known { a: string }\n" },
	"the output gone": { out: null },
	"a global declaration gone": { "src/shared.d.ts": null },
	"Luau gone": { "out/lone.luau": null },
	"a new source": { "src/new.ts": "export const n = 1;\n" },
	"an edit": edited,
};
const inside = files => ({ ...files, "tsconfig.json": files["tsconfig.json"]?.replace(/}$/, ', "exclude": ["pages"] }').replace('"include":["src/**/*"], ', "") });
const own = inside({
	...small,
	...config({ incremental: true, declaration: true }),
	"src/lone.ts": "const unused = 1;\nexport const c = 2;\n",
	"src/shared.d.ts": "interface Known { a: number }\n",
	"src/uses.ts": "export const u: Known = { a: 1 };\n",
});
const status = (who, dir) => {
	const args = [...asPackage, "--noInclude"];
	const done = who === "stock" ? spawnSync(process.execPath, [cli, ...args], { cwd: dir, encoding: "utf8" }) : spawnSync(exe, args, { cwd: dir, encoding: "utf8" });
	return `${done.status} ${/TS5055/.test(done.stdout + done.stderr) ? "TS5055" : ""}`;
};
if (only === undefined || only === "own output") {
	const sides = ["stock", "ours"];
	for (const side of sides) lay(path.join(temp, side), { files: {} });
	for (const [what, change] of Object.entries(changes)) {
		const said = sides.map(side => {
			const dir = path.join(temp, side);
			for (const f of fs.readdirSync(dir)) if (f !== "node_modules") fs.rmSync(path.join(dir, f), { recursive: true, force: true });
			fs.rmSync(path.join(dir, "node_modules/.cache"), { recursive: true, force: true });
			put(dir, own);
			const first = status(side, dir);
			put(dir, "tsconfig.json" in change ? inside(change) : change);
			return [first, status(side, dir)].join(", then ");
		});
		if (!said[0].startsWith("0 ,")) say("own output", `the first build is wrong, so ${what} says nothing: ${said[0]}`);
		if (said[0] !== said[1]) say("own output", `after ${what}, roblox-ts ends with ${said[0]}, and Bloodmoon with ${said[1]}`);
		const [a, b] = sides.map(side => files(path.join(temp, side)));
		const differs = [...new Set([...a.keys(), ...b.keys()])].filter(f => a.get(f) !== b.get(f));
		if (differs.length > 0) say("own output", `after ${what}, other files: ${differs.join(", ")}`);
	}
	console.log(`own output: ${Object.keys(changes).length} changes`);
}
fs.rmSync(temp, { recursive: true, force: true });
process.exitCode = wrong === 0 ? 0 : 1;
