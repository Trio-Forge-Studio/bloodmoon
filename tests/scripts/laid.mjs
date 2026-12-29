// Where the files of a project of tests/fixtures/projects stand when it is compiled, for the scripts that do
// that with roblox-ts: `projects.mjs`, which writes what it makes of them, and `../reference/roblox-ts/files.mjs`.
import fs from "node:fs";
import path from "node:path";

const here = path.join(import.meta.dirname, "../fixtures/projects");
const oracle = path.join(import.meta.dirname, "../reference/roblox-ts/node_modules");
const flamework = path.join(import.meta.dirname, "../reference/flamework/node_modules/rbxts-transformer-flamework");
const others = path.join(import.meta.dirname, "../reference/transformers/node_modules");
const LIBRARY = ["types", "compiler-types"];

const put = (file, text) => {
	fs.mkdirSync(path.dirname(file), { recursive: true });
	fs.writeFileSync(file, text);
};

/** The projects of tests/fixtures/projects. */
export const projects = () => fs.readdirSync(here);

/** The cases of `name`, each as its title and its files, `[path, text]`. */
export function casesOf(name) {
	const list = path.join(here, name, "cases.txt");
	if (!fs.existsSync(list)) return [];
	return fs.readFileSync(list, "utf8").split(/^=== /m).slice(1).map(one => {
		const [title, ...rest] = one.split(/^--- /m);
		return [title, rest.map(f => [f.slice(0, f.indexOf("\n")), f.slice(f.indexOf("\n") + 1)])];
	});
}

/** Whether a package in the project at `dir` has declarations for some versions of TypeScript only. */
export const hasVersions = dir => fs.globSync("**/package.json", { cwd: dir }).some(f => fs.readFileSync(path.join(dir, f), "utf8").includes('"typesVersions"'));

/**
 * Lays the project `name` in `dir`, in place of what is there, with the files `extra` over it. The declarations of
 * Roblox have to be in the project itself, since roblox-ts knows them by their path: they wait in `own`
 * between two projects. Gives what the command line and the environment say, the transformers that are not
 * Flamework's, and whether that one is there. For whom only `reads` the project, they need not be installed.
 */
export function lay(dir, own, name, extra, reads = false) {
	const inside = path.join(dir, "node_modules/@rbxts");
	for (const p of LIBRARY) {
		if (fs.existsSync(path.join(inside, p))) fs.renameSync(path.join(inside, p), path.join(own, p));
		else if (!fs.existsSync(path.join(own, p))) fs.cpSync(path.join(oracle, "@rbxts", p), path.join(own, p), { recursive: true });
	}
	for (const f of fs.readdirSync(dir)) fs.rmSync(path.join(dir, f), { recursive: true, force: true });
	fs.cpSync(path.join(here, name, "project"), dir, { recursive: true });
	if (fs.existsSync(path.join(dir, "packages"))) fs.renameSync(path.join(dir, "packages"), path.join(dir, "node_modules"));
	fs.mkdirSync(inside, { recursive: true });
	for (const p of LIBRARY) fs.renameSync(path.join(own, p), path.join(inside, p));
	const configs = () => fs.readdirSync(dir).filter(f => f.endsWith(".json")).map(f => fs.readFileSync(path.join(dir, f), "utf8")).join("\n");
	const hasFlamework = configs().includes("rbxts-transformer-flamework") || extra.some(([, text]) => text.includes("rbxts-transformer-flamework"));
	if (hasFlamework && !(reads && !fs.existsSync(flamework))) {
		if (!fs.existsSync(flamework)) throw new Error("run `node tests/reference/flamework/setup.mjs` first");
		fs.symlinkSync(flamework, path.join(dir, "node_modules/rbxts-transformer-flamework"), "junction");
		// It makes its program with the TypeScript of the roblox-ts it finds in the project.
		fs.symlinkSync(path.join(oracle, "roblox-ts"), path.join(dir, "node_modules/roblox-ts"), "junction");
	}
	// Git does not keep a folder of its own name, and a file of the other could be a real one.
	for (const own of ["git", "env"]) {
		if (fs.existsSync(path.join(dir, `dot-${own}`))) fs.renameSync(path.join(dir, `dot-${own}`), path.join(dir, `.${own}`));
	}
	const read = file => (fs.existsSync(path.join(here, name, file)) ? fs.readFileSync(path.join(here, name, file), "utf8") : "");
	let args = read("args.txt");
	let env = read("env.txt");
	for (const [file, text] of extra) {
		if (file === "args.txt") args = text;
		else if (file === "env.txt") env = text;
		else put(path.join(dir, file), text);
	}
	const links = path.join(dir, "links.txt");
	if (fs.existsSync(links)) {
		for (const line of fs.readFileSync(links, "utf8").split("\n").filter(line => line !== "")) {
			const [at, to] = line.split(" ");
			fs.mkdirSync(path.dirname(path.join(dir, at)), { recursive: true });
			fs.symlinkSync(path.join(dir, to), path.join(dir, at), "junction");
		}
		fs.rmSync(links);
	}
	// Stock reads the settings of a build from `rbxts` in `tsconfig.json`, Bloodmoon from `bloodmoon.json`.
	for (const f of fs.globSync("**/bloodmoon.json", { cwd: dir, exclude: f => path.basename(f) === "node_modules" })) {
		const { build } = JSON.parse(fs.readFileSync(path.join(dir, f), "utf8"));
		// A scoped name makes a package of it for stock, so that says nothing more.
		const about = path.join(dir, path.dirname(f), "package.json");
		if (build?.type === "package" && fs.existsSync(about) && /"name"\s*:\s*"@[^"/]+\//.test(fs.readFileSync(about, "utf8"))) delete build.type;
		const config = path.join(dir, path.dirname(f), "tsconfig.json");
		// Before the last brace, so that no line moves.
		if (Object.keys(build ?? {}).length > 0 && fs.existsSync(config)) put(config, fs.readFileSync(config, "utf8").replace(/\}(?=\s*$)/, `, "rbxts": ${JSON.stringify(build)}}`));
	}
	const other = [...new Set(configs().match(/rbxts-transform-(?:debug|env)\b/g))];
	for (const one of other) {
		if (reads && !fs.existsSync(path.join(others, one))) continue;
		if (!fs.existsSync(path.join(others, one))) throw new Error("run `node tests/reference/transformers/setup.mjs` first");
		// What it declares is in the project, for `blood test` too.
		fs.symlinkSync(path.join(others, one, "out"), path.join(dir, "node_modules", one, "out"), "junction");
	}
	return { args: args.split(/\s+/).filter(a => a !== ""), env, other, hasFlamework };
}
