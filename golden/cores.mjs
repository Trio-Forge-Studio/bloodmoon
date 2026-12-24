// node golden/cores.mjs EXE [--steps N] [--seed N] [--cores N,N...] PROJECT...
// Holds that a project comes out the same on one core and on several: its files, and what is
// said when it is wrong. Each step changes something at random in a copy of the project, mostly
// for the worse, and builds it with each number of cores. The first step changes nothing. The
// same number can be given several times, to see that it does not matter which core is faster.
import crypto from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";

const args = process.argv.slice(2);
const option = (name, otherwise) => {
	const at = args.indexOf(name);
	return at < 0 ? otherwise : args.splice(at, 2)[1];
};
const steps = Number(option("--steps", "20"));
const seed = Number(option("--seed", "1"));
const counts = option("--cores", "1,2,3,4").split(",");
const [given, ...projects] = args;
if (projects.length === 0) throw new Error("name the compiler and the projects");
const exe = path.resolve(given);

let state = seed;
/** The next random number below `n`. */
const below = n => {
	state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
	return Math.floor((state / 2 ** 32) * n);
};
const pick = list => list[below(list.length)];

/** Puts something else for one match of `what`. */
const swap = (what, by) => text => {
	const m = pick([...text.matchAll(what), undefined]);
	return m && text.slice(0, m.index) + by(m[0]) + text.slice(m.index + m[0].length);
};
const CHANGES = [
	text => `${text}\nexport const zz: string = 1;\n`,
	text => `${text}\n// @ts-expect-error\nexport const zz = 1;\n`,
	text => `${text}\n// @ts-ignore\nexport const zz: string = missing;\n`,
	text => `${text}\nexport const zz = { a: 1 } as unknown as string | { a: number } | undefined;\nexport const zy: boolean = zz;\n`,
	text => `${text}\nvar zz = 1;\n`,
	swap(/\b(number|string|boolean)\b/g, () => pick(["number", "string", "boolean", "unknown", "undefined"])),
	swap(/\b(number|string|boolean)\b/g, t => `${t} | undefined`),
	swap(/\bexport (?=const|function|class|interface|type|enum|abstract)/g, () => ""),
	swap(/(?<=\bexport (const|function|class|interface|type|enum) )\w+/g, t => `${t}Z`),
	swap(/\)\s*:\s*[\w<>[\]]+(?=\s*(\{|=>))/g, () => ")"),
	swap(/\w+(?=: )/g, t => `${t}?`),
	swap(/(?<== )(\d+|"[^"]*"|true|false)(?=;|,)/g, () => pick(["1", '"one"', "true", "undefined", "[1]", "{ a: 1 }"])),
	swap(/(?<=\.)\w+/g, t => `${t}Z`),
	swap(/^import .*$/gm, () => ""),
	swap(/^export .*;$/gm, () => ""),
	swap(/===/g, () => "=="),
];

const oracle = path.join(import.meta.dirname, "../oracle/node_modules/@rbxts");
const flamework = path.join(import.meta.dirname, "../oracle-flamework/node_modules/rbxts-transformer-flamework/package.json");

/** A copy of a project without what builds make. Its packages are the same folders. */
function copy(from, to) {
	fs.mkdirSync(to, { recursive: true });
	if (path.resolve(from, "../..") === path.join(import.meta.dirname, "projects")) {
		// These come without the declarations of Roblox.
		fs.cpSync(from, to, { recursive: true });
		fs.mkdirSync(path.join(to, "node_modules/@rbxts"), { recursive: true });
		for (const p of ["types", "compiler-types"]) fs.symlinkSync(path.join(oracle, p), path.join(to, "node_modules/@rbxts", p), "junction");
		if (fs.existsSync(flamework)) fs.cpSync(flamework, path.join(to, "node_modules/rbxts-transformer-flamework/package.json"));
		return;
	}
	for (const e of fs.readdirSync(from)) {
		if (e === "out" || e === ".git") continue;
		const [a, b] = [path.join(from, e), path.join(to, e)];
		if (e !== "node_modules") {
			fs.cpSync(a, b, { recursive: true });
			continue;
		}
		// What a build keeps for the next one goes to the copy.
		fs.mkdirSync(b);
		for (const p of fs.readdirSync(a)) {
			if (!p.startsWith(".")) fs.symlinkSync(fs.realpathSync(path.join(a, p)), path.join(b, p), "junction");
		}
	}
}
/** The files under `dir` that are not of a package. */
const walk = dir => fs.readdirSync(dir, { withFileTypes: true }).flatMap(e => {
	if (e.name === "node_modules") return [];
	return e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)];
}).sort();

let different = 0;
let refused = 0;
let builds = 0;
for (const project of projects) {
	const temp = fs.realpathSync.native(fs.mkdtempSync(path.join(os.tmpdir(), "bloodmoon-cores-")));
	const sides = counts.map((n, i) => path.join(temp, `${i}`));
	for (const side of sides) copy(path.resolve(project), side);
	const code = walk(sides[0]).filter(f => /(?<!\.d)\.tsx?$/.test(f) ).map(f => path.relative(sides[0], f));
	const words = fs.existsSync(path.join(project, "../args.txt")) ? fs.readFileSync(path.join(project, "../args.txt"), "utf8").split(/\s+/).filter(Boolean) : [];
	for (let step = 0; step < steps; step++) {
		// By file: its text before and after. Every other step has mistakes in several files.
		const edits = new Map();
		for (let n = step === 0 ? 0 : step % 2 ? 1 : 2 + below(4); n > 0; n--) {
			const file = pick(code);
			const old = fs.readFileSync(path.join(sides[0], file), "utf8");
			const now = pick(CHANGES)(old);
			if (now !== undefined && now !== old) edits.set(file, [old, now]);
		}
		if (step > 0 && edits.size === 0) continue;
		const results = sides.map((side, i) => {
			for (const [file, [, now]] of edits) fs.writeFileSync(path.join(side, file), now);
			const done = spawnSync(exe, [...words, "--cores", counts[i]], { cwd: side, encoding: "utf8", maxBuffer: 1 << 28 });
			const said = `${done.status}\n${done.stdout}${done.stderr}`.replaceAll("\\", "/").replaceAll(side.replaceAll("\\", "/"), "DIR");
			const made = done.status === 0 ? walk(side).map(f => `${path.relative(side, f)} ${crypto.createHash("sha1").update(fs.readFileSync(f)).digest("hex")}`) : [];
			for (const [file, [old]] of edits) fs.writeFileSync(path.join(side, file), old);
			return { said, made: made.join("\n") };
		});
		builds++;
		if (!results[0].said.startsWith("0")) refused++;
		results.forEach((r, i) => {
			if (r.said === results[0].said && r.made === results[0].made) return;
			different++;
			console.log(`${project}, step ${step}, changes of ${[...edits.keys()].join(" and ")}: ${counts[i]} cores differ from ${counts[0]}${r.said !== results[0].said ? `\n--- ${counts[0]}\n${results[0].said.slice(0, 600)}\n--- ${counts[i]}\n${r.said.slice(0, 600)}` : " in the files made"}`);
		});
	}
	fs.rmSync(temp, { recursive: true, force: true });
}
console.log(`${builds} programs, ${refused} of them refused: ${different} differences`);
process.exit(different > 0 ? 1 : 0);
