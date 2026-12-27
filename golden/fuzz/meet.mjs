// node golden/fuzz/meet.mjs [OPTION...]
// Programs in which several features meet, nested in each other and in any order, by stock roblox-ts and by
// Bloodmoon: the Luau must be the same, and the same refused. Each find is cut down while the two still disagree
// in the same way, and finds that come down to programs of one shape are told together. One form at a time is
// for `forms.mjs`, and Flamework for `flamework.mjs --met`. $BLOODMOON is the binary, or ./bloodmoon.exe.
//   --files      projects of several files, which import from one another in every way
//   --again      such projects, many in a folder, and 25 small edits after one another for each seed: what is built
//                over the last build must be what a build from nothing gives. Asks only Bloodmoon
//   --options    such projects under other options (`meet_options.mjs` has them), built by both command lines
//   --flamework  with --again: the same with services, components and guards; needs `node oracle-flamework/setup.mjs` once
//   --seed N     the first program (1); each has a seed of its own, so that a find comes back with it
//   --count N    how many (3000, 600 projects, 10 folders, or 15 options), unless --seconds N (60) runs out first
//   --keep N     how many finds of a kind to cut down (4); the rest are only counted
//   --raw        does not cut them down
//   --show       only writes the programs
//   --check      exit with 1 when anything is found
import { parseArgs } from "node:util";
import { meeting } from "./meetings.mjs";
import { JSX, project } from "./meet_files.mjs";

const { values } = parseArgs({ options: {
	files: { type: "boolean", default: false },
	again: { type: "boolean", default: false },
	options: { type: "boolean", default: false },
	flamework: { type: "boolean", default: false },
	seed: { type: "string", default: "1" },
	count: { type: "string" },
	seconds: { type: "string", default: "60" },
	keep: { type: "string", default: "4" },
	raw: { type: "boolean", default: false },
	show: { type: "boolean", default: false },
	check: { type: "boolean", default: false },
} });
const [first, count, keep] = [+values.seed, +(values.count ?? (values.files ? 600 : values.again ? 10 : values.options ? 15 : 3000)), +values.keep];
/** The files of a seed by name. A program alone is one, without a name. */
const make = seed => (values.files ? project(seed) : { "": meeting(seed).text });
const written = files => Object.entries(files).map(([name, text]) => `${name && `// ---- ${name}\n`}${text.trim()}\n`).join("");
if (values.show) {
	for (let i = 0; i < Math.min(count, 20); i++) console.log(`// seed ${first + i}\n${written(make(first + i))}`);
	process.exit(0);
}

const flat = text => text.replace(/\s+/g, " ").trim();
const blunt = text => flat(text).replace(/'[^']*'/g, "'…'").replace(/`[^`]*`/g, "`…`").slice(0, 160);
/** A line of Luau without its names and numbers. */
const plain = line => (line ?? "(nothing)").trim().replace(/"[^"]*"/g, "\"\"").replace(/\b(?!local|function|end|if|then|else|return|while|do|for|in|and|or|not|nil|true|false|repeat|until|continue|break|TS)[A-Za-z_]\w*/g, "x").replace(/\d+/g, "0");

if (values.again) {
	const { edited, smaller } = await import("./meet_again.mjs");
	const until = Date.now() + 1000 * +values.seconds;
	let [steps, taken, all, known] = [0, 0, 0, 0];
	for (let seed = first; seed < first + count && Date.now() < until; seed++) {
		const { finds: met, tally } = await edited(seed, 25, { flamework: values.flamework });
		const finds = met.filter(({ found }) => !found.known);
		known += met.length - finds.length;
		steps += tally.steps;
		taken += tally.taken;
		all += finds.length;
		for (const { step, about, ...find } of finds.slice(0, keep)) {
			const { before, after, found } = (!values.raw && (await smaller(find))) || find;
			console.log(`\n==== ${found.what}${found.file ? ` in ${found.file}` : ""}: seed ${seed}, edit ${step + 1}, ${about}`);
			if (!values.raw) for (const name in after) console.log(`---- ${name}${before[name] === after[name] ? "" : ", edited"}\n${after[name].trim()}`);
			const [x, y] = [found.again.split("\n"), found.fresh.split("\n")];
			const at = Math.max(0, y.findIndex((line, i) => line !== x[i]) - 2);
			console.log(`---- built again\n${x.slice(at, at + 10).join("\n")}\n---- from nothing\n${y.slice(at, at + 10).join("\n")}`);
		}
		process.stderr.write(`\r${steps} edits, ${all} finds`);
	}
	console.log(`\n${steps} edits, ${taken} of which leave a project that is taken; ${all} finds${known > 0 ? `, and ${known} times the known fault of a call that stays old (#632)` : ""}`);
	process.exit(values.check && all > 0 ? 1 : 0);
}

if (values.options) {
	const { built } = await import("./meet_options.mjs");
	const until = Date.now() + 1000 * +values.seconds;
	let [builds, taken] = [0, 0];
	const kinds = new Map();
	for (let seed = first; seed < first + count && Date.now() < until; seed++) {
		const { finds, taken: some } = await built(seed);
		builds++;
		taken += some;
		for (const find of finds) {
			const [x, y] = [find.theirs.split("\n"), find.ours.split("\n")];
			const at = x.findIndex((line, i) => line !== y[i]);
			const key = find.file ? `${find.what}, ${find.file.replace(/^[^.]*/, "")}: ${plain(x[at])} | ${plain(y[at])}` : `${find.what}: ${blunt((find.theirs === "(taken)" ? find.ours : find.theirs).replace(/^\S*:\d+:\d+/, ""))}`;
			if (!kinds.has(key)) kinds.set(key, []);
			kinds.get(key).push({ ...find, at, x, y });
		}
		process.stderr.write(`\r${builds} builds, ${[...kinds.values()].reduce((sum, k) => sum + k.length, 0)} finds`);
	}
	for (const [key, finds] of [...kinds].sort((a, b) => b[1].length - a[1].length)) {
		console.log(`\n==== ${key}\n${finds.length} times`);
		for (const { options, project: which, file, x, y, at, files } of finds.slice(0, keep)) {
			const from = Math.max(0, at - 3);
			console.log(`options ${options}, project ${which}${file ? `, ${file}` : ""}\n${values.raw ? "" : written(files)}---- roblox-ts\n${x.slice(from, from + 8).join("\n")}\n---- Bloodmoon\n${y.slice(from, from + 8).join("\n")}`);
		}
	}
	const all = [...kinds.values()].reduce((sum, k) => sum + k.length, 0);
	console.log(`\n${builds} builds, ${taken} projects that both take; ${all} finds of ${kinds.size} kinds`);
	process.exit(values.check && all > 0 ? 1 : 0);
}

const { compile, compileFiles, ts } = await import("./oracle.mjs");
const { run, eachFile } = await import("./bloodmoon.mjs");
const { shrink } = await import("./shrink.mjs");
const GROUP = values.files ? 30 : 100;
const until = Date.now() + 1000 * +values.seconds;

/** How the two disagree about a program, or undefined: the first is what it is told as, the second what tells causes apart. */
function verdict(theirs, ours) {
	if (ours.crash) return ["Bloodmoon ends without an answer", ours.crash.split("\n")[0].slice(0, 120)];
	if (theirs.crash) return ours.code === undefined ? undefined : ["roblox-ts crashes, and Bloodmoon takes it", theirs.crash.slice(0, 120)];
	if (theirs.code === undefined) return ours.code === undefined ? undefined : ["roblox-ts refuses it, and Bloodmoon does not", `${theirs.problems[0].code} ${blunt(theirs.problems[0].text)}`];
	// Some that roblox-ts takes give Luau that does not load, and are refused on purpose.
	if (ours.refused && ours.refused.split("\n").every(line => !/^p\.ts:/.test(line) || /Bloodmoon does not support .*roblox-ts/.test(line))) return undefined;
	if (ours.refused) return ["Bloodmoon refuses it, and roblox-ts does not", blunt(ours.refused.split("\n")[0].replace(/^p\.ts:\d+:\d+: /, ""))];
	if (theirs.code === ours.code) return undefined;
	const [x, y] = [theirs.code.split("\n"), ours.code.split("\n")];
	const at = x.findIndex((line, i) => line !== y[i]);
	return ["other Luau", `${plain(x[at])} | ${plain(y[at])}`];
}
/** What both make of each of `cases`: `[{ name, theirs, ours }]` for the files of each. */
function answers(cases) {
	if (!values.files) {
		const texts = cases.map(files => files[""]);
		const [theirs, ours] = [compile(texts), run(texts)];
		return cases.map((_, i) => [{ name: "", theirs: theirs[i], ours: ours[i] }]);
	}
	// Each project has a folder in one.
	const [code, others] = [{}, { ...JSX }];
	cases.forEach((files, i) => Object.entries(files).forEach(([name, text]) => ((/\.tsx?$/.test(name) ? code : others)[`p${i}/${name}`] = text)));
	const [theirs, ours] = [compileFiles(code, others), eachFile(code, others)];
	const out = cases.map(() => []);
	Object.keys(code).forEach((path, n) => {
		const [, i, name] = /^p(\d+)\/(.*)$/.exec(path);
		const said = ours[n];
		out[i].push({ name, theirs: theirs[n], ours: said.refused ? { refused: said.refused.replace(/^\S*?(?=:\d+:\d+: )/gm, "p.ts") } : said });
	});
	return out;
}
/** The first file of a case over which the two disagree, and how. */
const disagree = files => {
	// What one file of a project is refused for stops the others too, and what is said of them says nothing then.
	const isRefused = files.some(({ theirs }) => theirs.code === undefined);
	if (isRefused && files.some(({ ours }) => ours.refused)) files = files.filter(({ ours }) => ours.crash);
	for (const { name, theirs, ours } of files) {
		if (isRefused && theirs.code !== undefined) continue;
		const found = verdict(theirs, ours);
		if (found) return { name, found, theirs, ours };
	}
	return undefined;
};
const ask = cases => answers(cases).map(disagree);

/** `files` cut down while `fails` holds: whole files first, then each. */
function cut(files, fails, end) {
	if (!values.files) return { "": shrink(ts, files[""], tried => fails(tried.map(text => ({ "": text }))), end) };
	let left = files;
	const names = () => Object.keys(left).filter(name => /\.tsx?$/.test(name));
	for (let round = 0; round < 2; round++) {
		for (const name of Object.keys(left)) {
			const { [name]: _, ...rest } = left;
			if (Object.keys(rest).length > 0 && fails([rest])[0]) left = rest;
		}
		for (const name of names()) left = { ...left, [name]: shrink(ts, left[name], tried => fails(tried.map(text => ({ ...left, [name]: text }))), end) };
	}
	return left;
}

/** The shape of a program: its syntax without names and values. */
function shape(text) {
	const out = [];
	const visit = node => {
		if (ts.isVariableStatement(node) && node.modifiers?.some(m => m.kind === ts.SyntaxKind.DeclareKeyword)) return;
		if (ts.isFunctionDeclaration(node) && !node.body || ts.isInterfaceDeclaration(node)) return;
		if (!ts.isIdentifier(node) && !ts.isLiteralExpression(node)) out.push(node.kind);
		out.push("(");
		node.forEachChild(visit);
		out.push(")");
	};
	visit(ts.createSourceFile("x.ts", text, ts.ScriptTarget.ESNext, true));
	return out.join("");
}

const seen = new Map();
let [compared, taken] = [0, 0];
for (let n = 0; n < count && Date.now() < until; n += GROUP) {
	const seeds = Array.from({ length: Math.min(GROUP, count - n) }, (_, i) => first + n + i);
	const cases = seeds.map(make);
	answers(cases).forEach((all, i) => {
		compared++;
		if (all.every(({ theirs }) => theirs.code !== undefined)) taken++;
		const it = disagree(all);
		if (it) {
			const { found } = it;
			const key = found.join(": ");
			if (!seen.has(key)) seen.set(key, { kind: found[0], detail: found[1], finds: [] });
			seen.get(key).finds.push({ seed: seeds[i], files: cases[i] });
		}
	});
	process.stderr.write(`\r${compared} done, ${[...seen.values()].reduce((sum, g) => sum + g.finds.length, 0)} finds`);
}
process.stderr.write("\n");

// Those of one kind may have several causes, and one cause several kinds: what is left of them tells.
const causes = new Map();
const groups = [...seen.values()].sort((x, y) => y.finds.length - x.finds.length);
for (const { kind, detail, finds } of groups) {
	const fails = tried => ask(tried).map(v => v?.found[0] === kind && (kind === "other Luau" || v.found[1] === detail));
	for (const { seed, files } of finds.slice(0, keep)) {
		const small = values.raw ? files : cut(files, fails, Date.now() + 40_000);
		const key = `${kind}${Object.values(small).map(shape).join("|")}`;
		if (!causes.has(key)) causes.set(key, { kind, detail, small, seeds: [], like: finds.length });
		causes.get(key).seeds.push(seed);
	}
}
for (const { kind, detail, small, seeds, like } of causes.values()) {
	const { name, theirs, ours } = ask([small])[0];
	console.log(`\n==== ${kind}: ${detail}\nseeds ${seeds.join(", ")}; ${like} of this kind${name && `; in ${name}`}\n${written(small).trim()}`);
	const [x, y] = [theirs.code ?? theirs.crash ?? theirs.problems.map(p => `${p.code} ${p.text}`).join("\n"), ours.code ?? ours.refused ?? ours.crash].map(text => text.split("\n"));
	const at = kind === "other Luau" ? Math.max(1, x.findIndex((line, j) => line !== y[j]) - 3) : 0;
	console.log(`---- roblox-ts\n${x.slice(at, at + 14).join("\n")}\n---- Bloodmoon\n${y.slice(at, at + 14).join("\n")}`);
}
const finds = groups.reduce((sum, g) => sum + g.finds.length, 0);
console.log(`\n${compared} ${values.files ? "projects" : "programs"}, ${taken} of which roblox-ts takes; ${finds} finds of ${groups.length} kinds, ${causes.size} shapes`);
if (values.check && finds > 0) process.exitCode = 1;
