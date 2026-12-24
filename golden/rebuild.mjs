// node golden/rebuild.mjs EXE [--steps N] [--seed N] [NAME...]
// Holds that a build which may lean on the last one leaves what a full build does. Two copies of
// each project of golden/projects get the same random edits; EXE builds both after each, one of
// them having forgotten the last build. Their files and what is said have to stay the same.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";

const here = path.join(import.meta.dirname, "projects");
const oracle = path.join(import.meta.dirname, "../oracle/node_modules");
const flamework = path.join(import.meta.dirname, "../oracle-flamework/node_modules/rbxts-transformer-flamework");
const args = process.argv.slice(2);
const option = (name, otherwise) => {
	const at = args.indexOf(name);
	return at < 0 ? otherwise : Number(args.splice(at, 2)[1]);
};
const steps = option("--steps", 60);
const seed = option("--seed", 1);
const [given, ...only] = args;
if (given === undefined) throw new Error("name the compiler to run");
const exe = path.resolve(given);

let state = 0;
/** The next random number below `n`. */
const below = n => {
	state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
	return Math.floor((state / 2 ** 32) * n);
};
const pick = list => list[below(list.length)];
const temp = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bloodmoon-rebuild-")));
const sides = ["again", "fresh"].map(n => path.join(temp, n));
const slashes = p => p.replaceAll("\\", "/");

/** Every file and folder of a project, but the declarations of Roblox and what builds keep. */
function files(dir) {
	const out = new Map();
	const walk = at => {
		for (const e of fs.readdirSync(path.join(dir, at), { withFileTypes: true })) {
			const name = at === "" ? e.name : `${at}/${e.name}`;
			if (name === "node_modules/.cache" || /^node_modules\/@rbxts\/(compiler-)?types$/.test(name)) continue;
			out.set(name, e.isDirectory() ? "a folder" : fs.readFileSync(path.join(dir, name), "latin1"));
			if (e.isDirectory()) walk(name);
		}
	};
	walk("");
	return out;
}

const run = (dir, words) => {
	const done = spawnSync(exe, words, { cwd: dir, encoding: "utf8" });
	const said = slashes(`${done.stdout}${done.stderr}`.replaceAll("\\\\", "/")).replaceAll(new RegExp(slashes(dir), "gi"), "DIR");
	return `${done.status}\n${said}`;
};

/** A random change to the project in `dir`: what it is, and what does it to either copy. */
function edit(dir, first, cases, n) {
	const all = files(dir);
	const texts = [...all].filter(([, t]) => t !== "a folder").map(([f]) => f);
	const out = f => /^(out|include|dist)\//.test(f);
	const own = texts.filter(f => !out(f) && f !== "flamework.build" && !f.startsWith("node_modules/"));
	const code = own.filter(f => /\.tsx?$/.test(f));
	const made = texts.filter(out);
	const put = (f, t) => side => {
		fs.mkdirSync(path.dirname(path.join(side, f)), { recursive: true });
		fs.writeFileSync(path.join(side, f), t, "latin1");
	};
	const gone = f => side => fs.rmSync(path.join(side, f), { recursive: true, force: true });
	const change = f => {
		const text = all.get(f);
		const digits = [...text.matchAll(/\d/g)];
		if (digits.length === 0) return [`add to ${f}`, put(f, `${text}\n`)];
		// As long as before, and maybe within the same tick of the clock.
		const at = pick(digits).index;
		return [`a digit of ${f}`, put(f, `${text.slice(0, at)}${(Number(text[at]) + 1) % 10}${text.slice(at + 1)}`)];
	};
	const kinds = [
		() => ["nothing", () => {}],
		() => ["nothing", () => {}],
		() => {
			const f = pick(code);
			return [`export from ${f}`, put(f, `${all.get(f)}\nexport const z${n} = ${n};\n`)];
		},
		() => {
			const f = pick(code);
			return [`a type error in ${f}`, put(f, `${all.get(f)}\nexport const z${n}: string = ${n};\n`)];
		},
		() => change(pick(own)),
		() => change(pick(own)),
		() => {
			const f = pick(own);
			return [`touch ${f}`, side => fs.utimesSync(path.join(side, f), n, n)];
		},
		() => {
			const f = pick(code);
			return [`remove ${f}`, gone(f)];
		},
		() => {
			const f = pick(own);
			const to = f.replace(/([^/]*?)(\.[^/]*)$/, `$1${n}$2`);
			return [`rename ${f} to ${to}`, side => fs.renameSync(path.join(side, f), path.join(side, to))];
		},
		() => {
			const f = `src/${pick(["added", "added.server", "shared/added", "deep/er/added"])}${pick(["", n])}${pick([".ts", ".d.ts", ".txt", ".json", ".luau", ".project.json"])}`;
			return [`write ${f}`, put(f, f.endsWith("json") ? `{ "name": "added", "tree": { "$path": "x" } }` : `export const added = ${n};\n`)];
		},
		() => {
			// Files the first build would have looked for before those it found.
			const f = pick(["node_modules/added/index.d.ts", "src/node_modules/added/index.d.ts", "package.json", "src/index.d.ts", "tsconfig.base.json"]);
			return [`write ${f}`, put(f, f.endsWith("json") ? `{ "name": "added${n}" }` : `export declare const added: ${n};\n`)];
		},
		() => {
			const f = pick(texts.filter(t => t.startsWith("node_modules/") && !t.includes("transformer")).concat(own));
			return change(f);
		},
		() => {
			if (made.length === 0) return ["nothing", () => {}];
			const f = pick(made);
			return pick([[`spoil ${f}`, put(f, `${all.get(f)}-- spoiled\n`)], [`remove ${f}`, gone(f)], [`remove ${path.dirname(f)}`, gone(path.dirname(f))]]);
		},
		() => {
			const f = `out/${pick(["old", "deep/old"])}${pick([".luau", ".txt", ".project.json"])}`;
			return [`write ${f}`, put(f, "{}")];
		},
		() => {
			const one = pick(cases);
			return [`the case ${one.title}`, side => one.files.forEach(([f, t]) => put(f, t)(side))];
		},
		() => {
			const one = pick(cases);
			return [`the case ${one.title}`, side => one.files.forEach(([f, t]) => put(f, t)(side))];
		},
	];
	// Back to the project as it was, before all of it is too broken to compile.
	if (n % 7 === 0 || code.length === 0) {
		return ["everything back", side => {
			for (const f of own) if (!first.has(f)) gone(f)(side);
			for (const [f, t] of first) if (t !== "a folder" && !out(f) && f !== "flamework.build") put(f, t)(side);
			for (const f of ["node_modules/added", "src/node_modules"]) gone(f)(side);
		}];
	}
	return pick(kinds)();
}

let wrong = 0;
for (const name of fs.readdirSync(here)) {
	if (only.length > 0 && !only.includes(name)) continue;
	const project = path.join(here, name, "project");
	state = seed;
	const [again, fresh] = sides;
	const lay = side => {
		fs.rmSync(side, { recursive: true, force: true });
		fs.cpSync(project, side, { recursive: true });
		if (fs.existsSync(path.join(side, "packages"))) fs.renameSync(path.join(side, "packages"), path.join(side, "node_modules"));
		for (const p of ["types", "compiler-types"]) fs.cpSync(path.join(oracle, "@rbxts", p), path.join(side, "node_modules/@rbxts", p), { recursive: true });
		// Bloodmoon does the transformer's work itself, but asks for its version.
		if (fs.existsSync(flamework)) fs.cpSync(path.join(flamework, "package.json"), path.join(side, "node_modules/rbxts-transformer-flamework/package.json"));
	};
	lay(again);
	const given = path.join(here, name, "args.txt");
	const usual = fs.existsSync(given) ? fs.readFileSync(given, "utf8").split(/\s+/).filter(a => a !== "") : [];
	run(again, usual);
	fs.rmSync(fresh, { recursive: true, force: true });
	fs.cpSync(again, fresh, { recursive: true });
	const first = files(again);
	const list = path.join(here, name, "cases.txt");
	const cases = !fs.existsSync(list) ? [] : fs.readFileSync(list, "utf8").split(/^=== /m).slice(1).map(one => {
		const [title, ...rest] = one.split(/^--- /m);
		return { title: title.trim(), files: rest.map(f => [f.slice(0, f.indexOf("\n")), f.slice(f.indexOf("\n") + 1)]).filter(([f]) => f !== "args.txt") };
	});
	if (cases.length === 0) cases.push({ title: "none", files: [] });
	const past = [];
	let stood = 0;
	let good = 0;
	for (let n = 1; n <= steps; n++) {
		const [what, apply] = edit(again, first, cases, n);
		const words = below(8) === 0 ? [...usual, pick(["--json", "--noInclude", "--luau=false"])] : usual;
		past.push(`${what}${words === usual ? "" : ` with ${words.at(-1)}`}`);
		sides.forEach(apply);
		fs.rmSync(path.join(fresh, "node_modules/.cache"), { recursive: true, force: true });
		const kept = path.join(again, "node_modules/.cache/bloodmoon");
		const stamps = () => (fs.existsSync(kept) ? fs.readdirSync(kept).map(f => fs.statSync(path.join(kept, f)).mtimeMs).join() : "");
		const before = stamps();
		const said = sides.map(side => run(side, words));
		if (before === stamps()) stood++;
		if (said[1].startsWith("0\n")) good++;
		const [a, b] = sides.map(files);
		const differs = [...new Set([...a.keys(), ...b.keys()])].filter(f => a.get(f) !== b.get(f));
		if (said[0] === said[1] && differs.length === 0) continue;
		wrong++;
		console.log(`${name}, step ${n} of seed ${seed}: ${differs.join(", ")}\n  ${past.slice(-6).join("\n  ")}`);
		if (said[0] !== said[1]) console.log(`leaning on the last build: ${said[0].slice(0, 600)}\nin full: ${said[1].slice(0, 600)}`);
		break;
	}
	console.log(`${name}: ${past.length} steps, ${good} of them right, ${stood} without a build`);
}
fs.rmSync(temp, { recursive: true, force: true });
process.exitCode = wrong === 0 ? 0 : 1;
