// The built Bloodmoon as a function, through `--batch`.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";

const binary = path.join(import.meta.dirname, "../../bloodmoon.exe");
if (!fs.existsSync(binary)) throw new Error("run `blood build -o bloodmoon.exe` first");
const dir = fs.mkdtempSync(path.join(os.tmpdir(), "bloodmoon-fuzz-"));
process.on("exit", () => fs.rmSync(dir, { recursive: true, force: true }));

let project;
/** The same as `run`, for programs that make one project with `modules`, which they import. */
export function build(programs, { ext = ".ts", modules = {} } = {}) {
	if (programs.length === 0) return [];
	if (project === undefined) {
		project = path.join(dir, "project");
		const from = path.join(import.meta.dirname, "../../oracle");
		fs.mkdirSync(project);
		for (const file of ["tsconfig.json", "package.json", "default.project.json"]) fs.copyFileSync(path.join(from, file), path.join(project, file));
		// A link would not do: roblox-ts trusts `math` and the like only inside the project.
		fs.cpSync(path.join(from, "node_modules/@rbxts"), path.join(project, "node_modules/@rbxts"), { recursive: true });
	}
	for (const part of ["src", "out"]) {
		fs.rmSync(path.join(project, part), { recursive: true, force: true });
		fs.mkdirSync(path.join(project, part));
	}
	for (const [name, text] of Object.entries(modules)) fs.writeFileSync(path.join(project, "src", name), text);
	programs.forEach((text, i) => fs.writeFileSync(path.join(project, "src", `p${i}${ext}`), text));
	const done = spawnSync(binary, ["--project", project, "--noInclude"], { encoding: "utf8", timeout: 10_000 + 1_000 * programs.length, maxBuffer: 1 << 28 });
	if (done.status === 0) return programs.map((_, i) => ({ code: fs.readFileSync(path.join(project, "out", `p${i}.luau`), "utf8") }));
	// One that is refused stops the others: leave out those that are named.
	const said = new Map();
	for (const [line, i] of `${done.stdout}\n${done.stderr}`.matchAll(/^.*?\bp(\d+)\.tsx?:\d+:\d+: .*$/gm)) if (!said.has(+i)) said.set(+i, line);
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

/** `{ code }`, `{ refused }` or `{ crash }` for each program. */
export function run(programs) {
	if (programs.length === 0) return [];
	for (const file of fs.readdirSync(dir)) if (file !== "project") fs.unlinkSync(path.join(dir, file));
	programs.forEach((text, i) => fs.writeFileSync(path.join(dir, `${i}.ts`), text));
	const done = spawnSync(binary, ["--project", path.join(import.meta.dirname, "../../oracle"), "--batch", dir], { encoding: "utf8", timeout: 5_000 + 1_000 * programs.length });
	if (done.status !== 0) {
		if (programs.length === 1) return [{ crash: `exit ${done.status ?? done.signal}: ${done.stderr.slice(0, 2000)}` }];
		// One of them ends the process; halve until it is alone.
		const half = programs.length >> 1;
		return [...run(programs.slice(0, half)), ...run(programs.slice(half))];
	}
	return programs.map((_, i) => {
		const said = fs.readFileSync(path.join(dir, `${i}.out`), "utf8");
		const at = said.indexOf("\n");
		return said.slice(0, at) === "ok" ? { code: said.slice(at + 1) } : { refused: said.slice(at + 1).trim().replaceAll(/^\d+\.ts:/gm, "p.ts:") };
	});
}
