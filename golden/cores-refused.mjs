// node golden/cores-refused.mjs EXE [--cores N,N...] [--jobs N] [--large PROJECT]
// Holds that what is said of a wrong program does not hang on how many groups check it: the same
// problems with the same words in the same order. The cases of `golden/refused` become projects:
// - those TypeScript refuses 40 to a project, so that every group finds some;
// - those roblox-ts refuses one to a project, first or last in it, as it says these only of a
//   program without type errors.
// PROJECT is a program that is right. It gets mistakes of each kind all over, in its last part alone,
// and only warnings, and its files are compared where it is still right.
import crypto from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFile } from "node:child_process";

const args = process.argv.slice(2);
const option = (name, otherwise) => {
	const at = args.indexOf(name);
	return at < 0 ? otherwise : args.splice(at, 2)[1];
};
const counts = option("--cores", "1,2,3").split(",");
const jobs = Number(option("--jobs", "3"));
const large = option("--large", "");
if (args.length !== 1) throw new Error("name the compiler");
const exe = path.resolve(args[0]);
const oracle = path.join(import.meta.dirname, "../oracle");
const temp = fs.realpathSync.native(fs.mkdtempSync(path.join(os.tmpdir(), "bloodmoon-cores-")));
process.on("exit", () => fs.rmSync(temp, { recursive: true, force: true }));

/** The files under `dir` that are not of a package. */
const walk = dir => fs.readdirSync(dir, { withFileTypes: true }).flatMap(e => {
	if (e.name === "node_modules") return [];
	return e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)];
}).sort();

const build = (dir, words) => new Promise(resolve => {
	execFile(exe, words, { cwd: dir, encoding: "utf8", maxBuffer: 1 << 28 }, (why, out, err) => {
		const said = `${why ? why.code ?? why.signal : 0}\n${out}${err}`.replaceAll("\\", "/").replaceAll(dir.replaceAll("\\", "/"), "DIR");
		const made = why ? "" : walk(path.join(dir, "out")).map(f => `${path.relative(dir, f)} ${crypto.createHash("sha1").update(fs.readFileSync(f)).digest("hex")}`).join("\n");
		resolve({ said, made });
	});
});

const tally = new Map();
let different = 0;
/** Builds the project in `dir` from nothing with each number of cores. */
async function compare(kind, name, dir, words = []) {
	const results = [];
	for (const n of counts) {
		for (const d of ["out", "node_modules/.cache/bloodmoon"]) fs.rmSync(path.join(dir, d), { recursive: true, force: true });
		results.push(await build(dir, [...words, "--cores", n]));
	}
	const t = tally.get(kind) ?? { programs: 0, refused: 0, problems: 0, warned: 0 };
	tally.set(kind, t);
	t.programs++;
	const said = results[0].said;
	if (!said.startsWith("0\n")) t.refused++;
	t.problems += (said.match(/\berror\b/g) ?? []).length;
	t.warned += (said.match(/\bwarning\b/g) ?? []).length;
	results.forEach((r, i) => {
		if (r.said === said && r.made === results[0].made) return;
		different++;
		console.log(`${name}: ${counts[i]} cores differ from ${counts[0]}\n--- ${counts[0]}\n${said.slice(0, 800)}\n--- ${counts[i]}\n${r.said.slice(0, 800)}`);
	});
}

/** A project like the one of `oracle/`, of these files. */
function project(name, files) {
	const dir = path.join(temp, name);
	fs.mkdirSync(path.join(dir, "node_modules/@rbxts"), { recursive: true });
	fs.mkdirSync(path.join(dir, "src"));
	for (const p of ["types", "compiler-types"]) fs.symlinkSync(fs.realpathSync(path.join(oracle, "node_modules/@rbxts", p)), path.join(dir, "node_modules/@rbxts", p), "junction");
	for (const f of ["tsconfig.json", "default.project.json", "package.json"]) fs.copyFileSync(path.join(oracle, f), path.join(dir, f));
	for (const [file, text] of files) fs.writeFileSync(path.join(dir, "src", file), text);
	return dir;
}

// The format is described in golden_tests.blood.
const typed = [];
const lowered = [];
for (const f of fs.readdirSync(path.join(import.meta.dirname, "refused")).filter(f => /\.tsx?$/.test(f))) {
	const text = fs.readFileSync(path.join(import.meta.dirname, "refused", f), "utf8");
	const cut = text.indexOf("// ---\n");
	const said = fs.readFileSync(path.join(import.meta.dirname, "refused", f.replace(/\.tsx?$/, ".txt")), "utf8").split("\n");
	text.slice(cut + 7).trimEnd().split("\n").forEach((line, i) => {
		const one = { name: `${f}: ${i + 1}`, ext: path.extname(f), text: `${text.slice(0, cut)}${line.replace(/ \/\/ (missed|differs|wording): .*$/, "").replaceAll("⏎", "\n")}\n` };
		(/ roblox-ts /.test(said[i]) ? lowered : typed).push(one);
	});
}
const work = [];
for (let i = 0; i < typed.length; i += 40) {
	work.push(async () => {
		const files = typed.slice(i, i + 40).map((c, n) => [`c${String(n).padStart(2, "0")}${c.ext}`, c.text]);
		const dir = project(`t${i}`, files);
		await compare("cases of TypeScript, 40 to a project", `${typed[i].name} and the 39 after it`, dir);
		fs.rmSync(dir, { recursive: true });
	});
}
/** Code that is right, of as many nodes as a longer case. */
const filler = n => Array.from({ length: 12 }, (_, i) => `export const f${n}_${i} = (x: number, y: { a: string }) => x > ${i} ? y.a + "${i}" : [y.a, "b"].join("-");\n`).join("");
lowered.forEach((c, i) => {
	work.push(async () => {
		const files = [1, 2, 3, 4, 5, 6].map(n => [`m${n}.ts`, filler(n)]);
		const dir = project(`l${i}`, [...files, [`${i % 2 ? "a" : "z"}${c.ext}`, c.text]]);
		await compare("cases of roblox-ts, one to a project", c.name, dir);
		fs.rmSync(dir, { recursive: true });
	});
});
const next = work[Symbol.iterator]();
await Promise.all(Array.from({ length: jobs }, async () => {
	for (const one of next) await one();
}));

if (large) {
	const dir = path.join(temp, "large");
	fs.cpSync(path.resolve(large), dir, { recursive: true, verbatimSymlinks: true, filter: f => ![path.join(path.resolve(large), "out"), path.join(path.resolve(large), "include")].includes(f) });
	const code = walk(path.join(dir, "src")).filter(f => /(?<!\.d)\.tsx?$/.test(f));
	const spread = (n, from = 0) => Array.from({ length: n }, (_, i) => code[Math.floor(code.length * (from + (1 - from) * (i + 0.5) / n))]);
	const type = i => `\nexport const zz${i}: string | boolean = { a: ${i} } as unknown as number | { a: number } | undefined;\n`;
	const luau = i => i % 2 ? `\nvar zz${i} = 1;\n` : `\nexport const zz${i} = (a: unknown) => a == undefined;\n`;
	const warned = i => `\nexport const zw${i} = (a: string | undefined, b: number) => (a ? 1 : b ? 2 : 3);\n`;
	const silent = i => `\n// @ts-ignore\nexport const zs${i}: string = ${i};\n`;
	const unused = i => `\n// @ts-expect-error\nexport const ze${i} = ${i};\n`;
	const words = ["--logTruthyChanges", "--allowCommentDirectives"];
	const kinds = {
		"type errors all over": [[spread(24), type]],
		"type errors in the last part": [[spread(9, 0.8), type]],
		"type errors, some silenced, and comments that silence nothing": [[spread(24), type], [spread(17), silent], [spread(13), unused]],
		"only silenced type errors": [[spread(24), silent]],
		"a comment that silences nothing in the last part": [[spread(24), silent], [spread(1, 0.9), unused]],
		"errors of roblox-ts all over": [[spread(24), luau]],
		"errors of roblox-ts in the last part": [[spread(9, 0.8), luau]],
		"warnings all over": [[spread(24), warned]],
		"warnings and type errors": [[spread(24), warned], [spread(17), type]],
		"warnings and errors of roblox-ts": [[spread(24), warned], [spread(17), luau]],
		"warnings and errors of roblox-ts in the last part": [[spread(24), warned], [spread(9, 0.8), luau]],
	};
	for (const [name, edits] of Object.entries(kinds)) {
		const old = new Map();
		for (const [files, text] of edits) {
			files.forEach((f, i) => {
				if (!old.has(f)) old.set(f, fs.readFileSync(f, "utf8"));
				fs.appendFileSync(f, text(i));
			});
		}
		await compare(`the large program: ${name}`, name, dir, words);
		for (const [f, text] of old) fs.writeFileSync(f, text);
	}
}
for (const [kind, t] of tally) console.log(`${kind}: ${t.programs} programs, ${t.refused} refused, ${t.problems} errors and ${t.warned} warnings said`);
console.log(`${different} differences`);
process.exit(different > 0 ? 1 : 0);
