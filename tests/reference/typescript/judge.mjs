// Who decides what Bloodmoon has to say and to write: the errors are those of TypeScript 7.1.2, and the Luau, the `.d.ts` files
// and what roblox-ts itself refuses are of stock roblox-ts on TypeScript 6.0.3 with the order of 7.1.2 (`stock.cjs`).
//
//   await errors({ "a.ts": text }, { each: true })   what 7.1.2 says of each, by name: [{ start, length, code, text }]
//   onSix(["script.mjs", ...], { seven })             runs a script of Node with stock on 6.0.3; `seven` has the errors of 7.1.2
//   await verdicts({ "a.ts": text })                  what is said of each file as a program of its own, by whoever has a say
//
// `start` and `length` count UTF-16 units. `code` is `TS1234`, `roblox-ts` or `crash`, as in
// `tests/reference/roblox-ts/diagnose.mjs`, or `stopped` where 7.1.2 itself gives no answer.
// Needs tests/reference/roblox-ts/setup.mjs and tests/reference/typescript/setup.mjs.
import fs from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";
import { spawn, spawnSync } from "node:child_process";
import { createInterface } from "node:readline";

const here = import.meta.dirname;
const root = path.join(here, "../../..");
const oracle = path.join(here, "../roblox-ts");
const work = path.join(oracle, "seven");
const read = file => fs.readFileSync(file, "utf8");
const json = file => JSON.parse(read(file));

// roblox-ts's part of some files, in a process of its own that runs with `stock.cjs`.
const list = process.argv[1] === import.meta.filename && process.argv[2]?.startsWith("--stock=") ? process.argv[2].slice(8) : undefined;
if (list) {
	await import("../roblox-ts/guesses.mjs");
	const { diagnose } = await import("../roblox-ts/diagnose.mjs");
	const written = process.argv[3] === "--written" ? {} : undefined;
	const said = diagnose(json(list), written);
	fs.writeFileSync(list, JSON.stringify({ said, written }));
	process.exit(0);
}

/**
 * Runs a script of Node with stock roblox-ts on 6.0.3, in `tests/reference/roblox-ts/` or `cwd`. `seven` has the errors of 7.1.2 by the end of a file's path,
 * `{ "src/a.ts": [error, ...] }`: for these files they are what stock says of the types.
 */
export function onSix(command, { seven, cwd = oracle, ...how } = {}) {
	const env = { ...process.env, NO_COLOR: "1" };
	delete env.SEVEN;
	if (seven) {
		fs.mkdirSync(work, { recursive: true });
		env.SEVEN = path.join(work, `errors-${process.pid}.json`);
		fs.writeFileSync(env.SEVEN, JSON.stringify(seven));
	}
	try {
		return spawnSync(process.execPath, ["--require", path.join(here, "stock.cjs"), ...command], { cwd, encoding: "utf8", maxBuffer: 1 << 28, env, ...how });
	} finally {
		if (seven) fs.rmSync(env.SEVEN, { force: true });
	}
}

/** What 7.1.2 says of the project of `config`, `{ "src/a.ts": [error, ...] }`, or of `files` of it: of one program, or with `each` of a program for each. */
export async function ofProject(config, { each = false, files = [] } = {}) {
	const said = {};
	// It loads TypeScript 6.0.3 by itself, as that is.
	const env = { ...process.env, NODE_OPTIONS: "" };
	const run = spawn(process.execPath, [path.join(here, "types.mjs"), "--errors", "--json", ...(each ? ["--each"] : []), config, ...files], { stdio: ["ignore", "pipe", "pipe"], env });
	let wrong = "";
	run.stderr.setEncoding("utf8").on("data", text => (wrong += text));
	const status = new Promise((done, failed) => run.on("error", failed).on("close", done));
	let ended = !each;
	for await (const line of createInterface({ input: run.stdout })) {
		if (line === "each") ended = true;
		if (!line.startsWith("{")) continue;
		const { file, ...error } = JSON.parse(line);
		(said[file] ??= []).push(error);
	}
	const code = await status;
	if (code !== 0 || !ended) throw Object.assign(new Error(`tests/reference/typescript/types.mjs stopped: ${wrong}`), { unreadable: code === 3 });
	for (const name in said) said[name].sort((a, b) => a.start - b.start || a.length - b.length);
	return said;
}

/** The text of the file that SEVEN names, of `said` by `ofProject(config)`: whole paths, and the star for all that has no error. */
export function forStock(config, said) {
	const named = f => path.resolve(path.dirname(config), f).replaceAll("\\", "/").replace(/^\//, "");
	return JSON.stringify({ "*": [], ...Object.fromEntries(Object.entries(said).map(([f, all]) => [named(f), all])) });
}

/**
 * The file for SEVEN of the project of `config`, or nothing when its settings cannot be read. `about` is all that the project is made
 * of besides its own folder: with the files there it tells whether what was said before still holds.
 */
export async function errorsOf(config, about = "") {
	const dir = path.dirname(config);
	// What is kept names the files with their folder, and says nothing of the same project in another one.
	const hash = createHash("sha1").update(`${version}\0${path.resolve(dir)}\0${about}`);
	for (const e of fs.existsSync(dir) ? fs.readdirSync(dir, { recursive: true, withFileTypes: true }) : []) {
		const file = path.join(e.parentPath, e.name);
		if (e.isFile() && !/node_modules[\\/](@rbxts[\\/](compiler-)?types|roblox-ts|rbxts-transform)/.test(file)) hash.update(`${path.relative(dir, file)}\0`).update(fs.readFileSync(file));
	}
	const kept = path.join(work, "projects", `${hash.digest("hex")}.json`);
	if (!fs.existsSync(kept)) {
		// Any other stop says nothing of the project, and must not be kept as if it did.
		const said = await ofProject(config).catch(error => {
			if (!error.unreadable) throw error;
		});
		fs.mkdirSync(path.dirname(kept), { recursive: true });
		fs.writeFileSync(kept, said ? forStock(config, said) : "");
	}
	return fs.statSync(kept).size > 0 ? kept : undefined;
}

/** What 7.1.2 says of each of `texts`: of one program with the settings of `tests/reference/roblox-ts/`, or with `each` of a program for each. */
export async function errors(texts, { each = false, at = `program-${process.pid}` } = {}) {
	const dir = path.join(work, at);
	fs.rmSync(dir, { recursive: true, force: true });
	fs.mkdirSync(dir, { recursive: true });
	for (const name in texts) fs.writeFileSync(path.join(dir, name), texts[name]);
	const config = path.join(dir, "tsconfig.json");
	fs.writeFileSync(config, JSON.stringify({ extends: "../../tsconfig.json", compilerOptions: { rootDir: ".", outDir: "out" }, include: ["."] }));
	const said = await ofProject(config, { each });
	for (const name in said) if (texts[name] === undefined) throw new Error(`tests/reference/typescript/types.mjs spoke of ${name}: ${said[name][0].text}`);
	fs.rmSync(dir, { recursive: true, force: true });
	return Object.fromEntries(Object.keys(texts).map(n => [n, said[n] ?? []]));
}

/** What stock on 6.0.3 says of each of `texts`, of which 7.1.2 has said `seven`, and with `written` the Luau of those it takes. */
export function answers(texts, seven, { written = false } = {}) {
	fs.mkdirSync(work, { recursive: true });
	const file = path.join(work, `cases-${process.pid}.json`);
	fs.writeFileSync(file, JSON.stringify(texts));
	const run = onSix([import.meta.filename, `--stock=${file}`, ...(written ? ["--written"] : [])], { seven: Object.fromEntries(Object.keys(texts).map(n => [`src/${n}`, seven[n]])) });
	if (run.status !== 0) throw new Error(`stock roblox-ts stopped: ${run.stderr}`);
	const answer = json(file);
	fs.rmSync(file);
	return answer;
}

/** A comment that roblox-ts refuses also beside type errors. */
const DIRECTIVE = /@ts-(ignore|expect-error|nocheck)/;
/** How many files one process reads: its memory only grows. */
const PART = 250;
// What was said is kept, by all that decides it: the versions that are installed, whatever is pinned, the scripts, and what ON_SIX asks for.
const kept = path.join(work, "judged.json");
const INSTALLED = ["tests/reference/roblox-ts/node_modules/roblox-ts", "tests/reference/roblox-ts/node_modules/@rbxts/types", "tests/reference/roblox-ts/node_modules/@rbxts/compiler-types", ...["5", "6", "7"].map(v => `tests/reference/typescript/node_modules/typescript-${v}`)];
const about = file => (fs.existsSync(file) ? json(file).version : "none");
const readers = files => [
	...INSTALLED.map(dir => `${dir} ${about(path.join(root, dir, "package.json"))}`),
	`ON_SIX=${process.env.ON_SIX ?? ""}`,
	...files.map(f => read(path.join(root, f)).replaceAll("\r\n", "\n")),
].join("\0");
const keyed = files => {
	const all = readers(files);
	return (name, text) => createHash("sha1").update(`${all}\0${path.extname(name)}\0${text}`).digest("hex");
};
const SEVENTH = ["tests/reference/roblox-ts/tsconfig.json", "tests/reference/typescript/judge.mjs", "tests/reference/typescript/types.mjs", "tests/reference/typescript/settings.mjs", "tests/reference/typescript/library.mjs"];
// It is told what 7.1.2 said.
const SIXTH = [...SEVENTH, "tests/reference/roblox-ts/diagnose.mjs", "tests/reference/roblox-ts/guesses.mjs", "tests/reference/typescript/stock.cjs", "tests/reference/typescript/six.cjs"];
/** A digest of all that decides: what somebody keeps of the answers is of this judge. */
export const version = createHash("sha1").update(readers(SIXTH)).digest("hex").slice(0, 12);

/**
 * What has to be said of each of `texts` as a program of its own. `jobs` is how many of 7.1.2 at once. With `asking` false nobody is
 * asked, and what is not known is missing in the answer.
 */
export async function verdicts(texts, { jobs = 4, asking = true } = {}) {
	const names = Object.keys(texts);
	const seventh = keyed(SEVENTH);
	const sixth = keyed(SIXTH);
	const known = fs.existsSync(kept) ? json(kept) : {};
	const ask = async (who, names, key, jobs, about) => {
		const fresh = names.filter(n => !known[key(n, texts[n])]);
		let [from, done] = [0, 0];
		await Promise.all(Array.from({ length: jobs }, async (_, job) => {
			while (from < fresh.length) {
				const part = fresh.slice(from, (from += PART));
				const said = await about(Object.fromEntries(part.map(n => [n, texts[n]])), job);
				for (const n of part) known[key(n, texts[n])] = said[n];
				done += part.length;
				fs.mkdirSync(work, { recursive: true });
				fs.writeFileSync(kept, JSON.stringify(known));
				console.error(`${who}: ${done} of ${fresh.length}`);
			}
		}));
	};
	if (asking) {
		await ask("7.1.2", names, seventh, jobs, (part, job) => errors(part, { each: true, at: `cases-${process.pid}-${job}` }));
		// What roblox-ts refuses only shows in a program without type errors, but for these comments. Its folder is one, so there is one asker.
		await ask("roblox-ts", names.filter(n => known[seventh(n, texts[n])].length === 0 || DIRECTIVE.test(texts[n])), sixth, 1, part => answers(part, Object.fromEntries(Object.keys(part).map(n => [n, known[seventh(n, part[n])]]))).said);
	}
	const all = {};
	for (const n of names) {
		const seven = known[seventh(n, texts[n])];
		const answer = seven?.length && !DIRECTIVE.test(texts[n]) ? seven : seven && known[sixth(n, texts[n])];
		if (answer) all[n] = answer;
	}
	return all;
}
