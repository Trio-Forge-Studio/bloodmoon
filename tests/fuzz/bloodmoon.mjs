// The built Bloodmoon as a function, through `--batch`.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { asStock } from "../scripts/stock-words.mjs";

const binary = process.env.BLOODMOON ?? path.join(import.meta.dirname, "../../bloodmoon.exe");
if (!fs.existsSync(binary)) throw new Error("run `blood build bloodmoon.main -o bloodmoon.exe` first");
const dir = fs.mkdtempSync(path.join(os.tmpdir(), "bloodmoon-fuzz-"));
process.on("exit", () => fs.rmSync(dir, { recursive: true, force: true }));

let project;
/** Makes one project of `programs` and of `modules`, which they import. */
function lay(programs, ext, modules) {
	if (project === undefined) {
		project = path.join(dir, "project");
		const from = path.join(import.meta.dirname, "../reference/roblox-ts");
		fs.mkdirSync(project);
		for (const file of ["tsconfig.json", "package.json", "default.project.json"]) fs.copyFileSync(path.join(from, file), path.join(project, file));
		// A link would not do: roblox-ts trusts `math` and the like only inside the project.
		fs.cpSync(path.join(from, "node_modules/@rbxts"), path.join(project, "node_modules/@rbxts"), { recursive: true });
	}
	for (const part of ["src", "out"]) {
		fs.rmSync(path.join(project, part), { recursive: true, force: true });
		fs.mkdirSync(path.join(project, part));
	}
	for (const [name, text] of Object.entries(modules)) {
		fs.mkdirSync(path.dirname(path.join(project, "src", name)), { recursive: true });
		fs.writeFileSync(path.join(project, "src", name), text);
	}
	programs.forEach((text, i) => fs.writeFileSync(path.join(project, "src", `p${i}${ext}`), text));
}

/** The same as `run`, for programs of one project, as somebody would build it. */
export function build(programs, { ext = ".ts", modules = {} } = {}) {
	if (programs.length === 0) return [];
	lay(programs, ext, modules);
	const done = spawnSync(binary, ["--project", project, "--noInclude"], { encoding: "utf8", timeout: 10_000 + 1_000 * programs.length, maxBuffer: 1 << 28 });
	if (done.status === 0) return programs.map((_, i) => ({ code: fs.readFileSync(path.join(project, "out", `p${i}.luau`), "utf8") }));
	// One that is refused stops the others: leave out those that are named.
	const said = new Map();
	for (const [line, i] of `${done.stdout}\n${done.stderr}`.matchAll(/^.*?\bp(\d+)\.tsx?:\d+:\d+: .*$/gm)) if (!said.has(+i)) said.set(+i, asStock(line));
	if (said.size > 0) {
		const rest = build(programs.filter((_, i) => !said.has(i)), { ext, modules });
		let next = 0;
		return programs.map((_, i) => (said.has(i) ? { refused: said.get(i).replace(/^.*?\bp\d+\.tsx?:/, "p.ts:") } : rest[next++]));
	}
	const broken = Object.keys(modules).find(name => `${done.stdout}${done.stderr}`.includes(`/${name}:`));
	if (broken) throw new Error(`Bloodmoon refuses ${broken}: ${done.stdout}${done.stderr}`);
	if (programs.length === 1) return [{ crash: `exit ${done.status ?? done.signal}: ${`${done.stdout}${done.stderr}`.slice(0, 2000)}` }];
	const half = programs.length >> 1;
	return [...build(programs.slice(0, half), { ext, modules }), ...build(programs.slice(half), { ext, modules })];
}

/** Asks about each of the files `names` of the project that is laid. */
const asked = (names, more = []) => {
	const list = path.join(project, "list.txt");
	fs.writeFileSync(list, names.map(name => `src/${name}\n`).join(""));
	return spawnSync(binary, ["--each", project, list, ...more], { timeout: 20_000 + 5_000 * names.length, maxBuffer: 1 << 30 });
};
function answers(stdout) {
	const out = [];
	for (let at = 0; at < stdout.length;) {
		const end = stdout.indexOf(10, at);
		const [, taken, size] = /^@@ \d+ (ok|no|code) (\d+)$/.exec(stdout.toString("utf8", at, end));
		const text = stdout.toString("utf8", end + 1, end + 1 + +size);
		if (taken === "code") out.at(-1).code = text;
		else out.push(taken === "ok" ? { code: text } : { refused: asStock(text.trim()) });
		at = end + 1 + +size + 1;
	}
	return out;
}

/** The same for files with names, `{ "folder/a.ts": text }`, which can import one another: an answer for each, in their order. */
export function eachFile(named, modules = {}) {
	lay([], ".ts", { ...modules, ...named });
	const names = Object.keys(named);
	const done = asked(names);
	return done.status === 0 ? answers(done.stdout) : names.map(() => ({ crash: `exit ${done.status ?? done.signal}: ${done.stderr.toString().slice(0, 2000)}` }));
}

/** The same, with all that is wrong with each program, whatever the others are like. With `anyway`, one that is refused has its `code` too. */
export function each(programs, { ext = ".ts", modules = {}, anyway = false } = {}) {
	if (programs.length === 0) return [];
	lay(programs, ext, modules);
	const done = asked(programs.map((_, i) => `p${i}${ext}`), anyway ? ["--anyway"] : []);
	if (done.status !== 0) {
		if (programs.length === 1) return [{ crash: `exit ${done.status ?? done.signal}: ${done.stderr.toString().slice(0, 2000)}` }];
		const half = programs.length >> 1;
		return [...each(programs.slice(0, half), { ext, modules, anyway }), ...each(programs.slice(half), { ext, modules, anyway })];
	}
	return answers(done.stdout);
}

/** `{ code }`, `{ refused }` or `{ crash }` for each program. */
export function run(programs) {
	if (programs.length === 0) return [];
	for (const file of fs.readdirSync(dir)) if (file !== "project") fs.unlinkSync(path.join(dir, file));
	programs.forEach((text, i) => fs.writeFileSync(path.join(dir, `${i}.ts`), text));
	const done = spawnSync(binary, ["--project", path.join(import.meta.dirname, "../reference/roblox-ts"), "--batch", dir], { encoding: "utf8", timeout: 5_000 + 1_000 * programs.length });
	if (done.status !== 0) {
		if (programs.length === 1) return [{ crash: `exit ${done.status ?? done.signal}: ${done.stderr.slice(0, 2000)}` }];
		// One of them ends the process; halve until it is alone.
		const half = programs.length >> 1;
		return [...run(programs.slice(0, half)), ...run(programs.slice(half))];
	}
	return programs.map((_, i) => {
		const said = fs.readFileSync(path.join(dir, `${i}.out`), "utf8");
		const at = said.indexOf("\n");
		return said.slice(0, at) === "ok" ? { code: said.slice(at + 1) } : { refused: asStock(said.slice(at + 1).trim()).replaceAll(/^\d+\.ts:/gm, "p.ts:") };
	});
}
