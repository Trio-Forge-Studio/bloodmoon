// Who decides what Bloodmoon has to say and to write: the errors are those of TypeScript 7.1.2, and the Luau, the `.d.ts` files
// and what roblox-ts itself refuses are of stock roblox-ts on TypeScript 6.0.3 with the order of 7.1.2 (`stock.cjs`).
//
//   await errors({ "a.ts": text }, { each: true })   what 7.1.2 says of each, by name: [{ start, length, code, text }]
//   onSix(["script.mjs", ...], { past })              runs a script of Node with stock on 6.0.3; `past` has the errors of 7.1.2
//   await verdicts({ "a.ts": text })                  what is said of each file as a program of its own, by whoever has a say
//
// `start` and `length` count UTF-16 units. `code` is `TS1234`, `roblox-ts` or `crash`, as in `oracle/diagnose.mjs`.
// Needs oracle/setup.mjs and oracle-7/setup.mjs.
import fs from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";
import { spawn, spawnSync } from "node:child_process";
import { createInterface } from "node:readline";

const here = import.meta.dirname;
const root = path.dirname(here);
const oracle = path.join(root, "oracle");
const work = path.join(oracle, "seven");
const read = file => fs.readFileSync(file, "utf8");
const json = file => JSON.parse(read(file));

// roblox-ts's part of some files, in a process of its own that runs with `stock.cjs`.
const list = process.argv[1] === import.meta.filename && process.argv[2]?.startsWith("--stock=") ? process.argv[2].slice(8) : undefined;
if (list) {
	await import("../oracle/guesses.mjs");
	const { diagnose } = await import("../oracle/diagnose.mjs");
	const written = process.argv[3] === "--written" ? {} : undefined;
	const said = diagnose(json(list), written);
	fs.writeFileSync(list, JSON.stringify({ said, written }));
	process.exit(0);
}

/**
 * Runs a script of Node with stock roblox-ts on 6.0.3, in `oracle/` or `cwd`. `past` has the errors of 7.1.2 by the end of a file's path,
 * `{ "src/a.ts": [{ code, start }] }`: what 6.0.3 has besides them doesn't keep these files from being written.
 */
export function onSix(command, { past, cwd = oracle, ...how } = {}) {
	const env = { ...process.env, NO_COLOR: "1" };
	delete env.PAST;
	if (past) {
		fs.mkdirSync(work, { recursive: true });
		env.PAST = path.join(work, `past-${process.pid}.json`);
		fs.writeFileSync(env.PAST, JSON.stringify(Object.fromEntries(Object.entries(past).map(([f, all]) => [f, all.map(e => `${e.code}:${e.start}`)]))));
	}
	try {
		return spawnSync(process.execPath, ["--require", path.join(here, "stock.cjs"), ...command], { cwd, encoding: "utf8", maxBuffer: 1 << 28, env, ...how });
	} finally {
		if (past) fs.rmSync(env.PAST, { force: true });
	}
}

/** What 7.1.2 says of `texts`: of one program with the settings of `oracle/`, or with `each` of a program for each. */
export async function errors(texts, { each = false, at = `program-${process.pid}` } = {}) {
	const dir = path.join(work, at);
	fs.rmSync(dir, { recursive: true, force: true });
	fs.mkdirSync(dir, { recursive: true });
	for (const name in texts) fs.writeFileSync(path.join(dir, name), texts[name]);
	const config = path.join(dir, "tsconfig.json");
	fs.writeFileSync(config, JSON.stringify({ extends: "../../tsconfig.json", compilerOptions: { rootDir: ".", outDir: "out" }, include: ["."] }));
	const said = Object.fromEntries(Object.keys(texts).map(n => [n, []]));
	const run = spawn(process.execPath, [path.join(here, "types.mjs"), "--errors", "--json", ...(each ? ["--each"] : []), config], { stdio: ["ignore", "pipe", "pipe"] });
	let wrong = "";
	run.stderr.setEncoding("utf8").on("data", text => (wrong += text));
	const status = new Promise((done, failed) => run.on("error", failed).on("close", done));
	let ended = !each;
	for await (const line of createInterface({ input: run.stdout })) {
		if (line === "each") ended = true;
		if (!line.startsWith("{")) continue;
		const { file, ...error } = JSON.parse(line);
		if (!said[file]) throw new Error(`oracle-7/types.mjs spoke of ${file}: ${error.text}`);
		said[file].push(error);
	}
	if ((await status) !== 0 || !ended) throw new Error(`oracle-7/types.mjs stopped: ${wrong}`);
	for (const name in said) said[name].sort((a, b) => a.start - b.start || a.length - b.length);
	fs.rmSync(dir, { recursive: true, force: true });
	return said;
}

/** What stock on 6.0.3 says of each of `texts`, which 7.1.2 takes, and with `written` the Luau of those it takes. */
export function refusals(texts, { written = false } = {}) {
	fs.mkdirSync(work, { recursive: true });
	const file = path.join(work, `cases-${process.pid}.json`);
	fs.writeFileSync(file, JSON.stringify(texts));
	const run = onSix([import.meta.filename, `--stock=${file}`, ...(written ? ["--written"] : [])], { past: Object.fromEntries(Object.keys(texts).map(n => [`src/${n}`, []])) });
	if (run.status !== 0) throw new Error(`stock roblox-ts stopped: ${run.stderr}`);
	const answer = json(file);
	fs.rmSync(file);
	return answer;
}

/** How many files one process reads: its memory only grows. */
const PART = 250;
// What was said is kept, by all that decides it.
const kept = path.join(work, "judged.json");
const keyed = files => {
	const readers = files.map(f => read(path.join(root, f))).join("\0");
	return (name, text) => createHash("sha1").update(`${readers}\0${path.extname(name)}\0${text}`).digest("hex");
};

/**
 * What has to be said of each of `texts` as a program of its own. `jobs` is how many of 7.1.2 at once. With `asking` false nobody is
 * asked, and what is not known is missing in the answer.
 */
export async function verdicts(texts, { jobs = 4, asking = true } = {}) {
	const names = Object.keys(texts);
	const seventh = keyed(["oracle/package.json", "oracle/tsconfig.json", "oracle-7/package.json", "oracle-7/types.mjs", "oracle-7/settings.mjs", "oracle-7/library.mjs"]);
	const sixth = keyed(["oracle/package.json", "oracle/tsconfig.json", "oracle/diagnose.mjs", "oracle/guesses.mjs", "oracle-7/package.json", "oracle-7/stock.cjs", "oracle-7/six.cjs", "oracle-7/library.mjs"]);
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
		// What roblox-ts refuses only shows in a program without type errors. Its folder is one, so there is one asker.
		await ask("roblox-ts", names.filter(n => known[seventh(n, texts[n])].length === 0), sixth, 1, part => refusals(part).said);
	}
	const answers = {};
	for (const n of names) {
		const seven = known[seventh(n, texts[n])];
		const answer = seven?.length ? seven : seven && known[sixth(n, texts[n])];
		if (answer) answers[n] = answer;
	}
	return answers;
}
