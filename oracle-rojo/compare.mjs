// node oracle-rojo/compare.mjs PROGRAM FOLDER...
// Holds PROGRAM, Bloodmoon or `place/tool.blood` built alone, to Rojo over every project file in the folders:
// both sourcemaps, and the place or the model as XML. Writes nothing into them, and says where two differ first.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";

const [program, ...folders] = process.argv.slice(2);
if (folders.length === 0) throw new Error("usage: node oracle-rojo/compare.mjs PROGRAM FOLDER...");
const rojo = path.join(import.meta.dirname, "bin", process.platform === "win32" ? "rojo.exe" : "rojo");
const work = fs.mkdtempSync(path.join(os.tmpdir(), "compare-"));
const run = (tool, ...args) => {
	const done = spawnSync(tool, args, { encoding: "utf8", maxBuffer: 1 << 30 });
	if (done.error) throw done.error;
	return done;
};

function* projects(dir) {
	for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
		if (e.name === "node_modules" || e.name === ".git") continue;
		if (e.isDirectory()) yield* projects(path.join(dir, e.name));
		else if (/\.project\.jsonc?$/.test(e.name)) yield path.join(dir, e.name);
	}
}

/** What is not the same, or "". */
function difference(file) {
	for (const more of [[], ["--include-non-scripts"], ["--absolute"]]) {
		const theirs = run(rojo, "sourcemap", file, ...more);
		const ours = run(program, "sourcemap", file, ...more);
		if ((theirs.status === 0) !== (ours.status === 0)) return `Rojo: ${theirs.stderr.trim() || "fine"}\n  ours: ${ours.stderr.trim() || "fine"}`;
		if (theirs.status !== 0) return "";
		const at = [...theirs.stdout].findIndex((c, i) => c !== ours.stdout[i]);
		if (theirs.stdout !== ours.stdout) return `the sourcemap ${more} is ${ours.stdout.slice(Math.max(0, at - 60), at + 60)}\n  and not ${theirs.stdout.slice(Math.max(0, at - 60), at + 60)}`;
	}
	const [theirs, ours] = [rojo, program].map((tool, i) => {
		const to = path.join(work, `${i}.rbxlx`);
		fs.rmSync(to, { force: true });
		const built = run(tool, i === 0 ? "build" : "pack", file, "-o", to);
		return built.status === 0 ? fs.readFileSync(to, "utf8") : `refused: ${built.stderr}`;
	});
	if (theirs === ours || (theirs.startsWith("refused") && ours.startsWith("refused"))) return "";
	const [x, y] = [ours.split("\n"), theirs.split("\n")];
	const at = y.findIndex((line, i) => line !== x[i]);
	if (at < 0) return "the XML goes on after Rojo's";
	return `line ${at + 1} of the XML is ${x[at]?.slice(0, 200)}\n  and not ${y[at]?.slice(0, 200)}`;
}

let same = 0;
let refused = 0;
const all = folders.flatMap(dir => [...projects(path.resolve(dir))]);
for (const file of all) {
	const why = difference(file);
	if (why) console.log(`${file}: ${why}`);
	else if (run(rojo, "sourcemap", file).status === 0) same++;
	else refused++;
}
fs.rmSync(work, { recursive: true });
console.log(`${all.length} projects: ${same} the same, ${refused} refused by both, ${all.length - same - refused} not`);
process.exitCode = same + refused === all.length ? 0 : 1;
