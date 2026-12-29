// node tests/fuzz/forms.mjs [TABLE...] [--only TEXT] [--keep N] [--seed N --share N] [--all] [--list]
// Every form of a thing against everything it may have: each function there is, as a statement, a
// default export without a name, a method, …, with `async`, a pattern, a rest parameter and so on.
// Each case is a module of its own, as many forms are only there at its top, and must give the Luau
// of stock roblox-ts, or be refused where that refuses it. The tables are in `forms/`.
//   --only TEXT  the cases whose name has TEXT, with their whole difference
//   --keep N     how many cases to name of a kind of difference (3)
//   --share N    one case of N, drawn by --seed N (1), as are the programs of `orders`
//   --change HOW changes each case a little first: `blocks` or `lines` (comments), `wraps`, `names`, or
//                `any`, which draws one of them or none for each case
//   --part I/N   only that part of all cases
//   --save FILE  writes each case that differs there, with both answers, as JSON
//   --all        also those refused in other words
//   --list       names the cases, compiles nothing
//   --check      exit with 1 when one gives other Luau, or only one of the two refuses it, but for
//                what `KNOWN` and `OWN` below and `known.txt` have; also when a form of `known.txt` is right again
// $BLOODMOON is the binary, or ./bloodmoon.exe. The checks compile a share of the cases. All of them, and as
// many changed ones, take GitHub half an hour: `gh workflow run forms.yml -f run=RUN`.
import fs from "node:fs";
import path from "node:path";
import { parseArgs } from "node:util";
import { random } from "./gen.mjs";
import { reasons } from "../scripts/ours.mjs";
import { isName } from "../scripts/stock-words.mjs";
import { stepsHidden, writesHidden } from "./forms_hidden.mjs";

const { values, positionals } = parseArgs({ allowPositionals: true, options: {
	only: { type: "string" },
	keep: { type: "string", default: "3" },
	seed: { type: "string", default: "1" },
	share: { type: "string", default: "1" },
	part: { type: "string", default: "1/1" },
	change: { type: "string" },
	save: { type: "string" },
	all: { type: "boolean", default: false },
	list: { type: "boolean", default: false },
	check: { type: "boolean", default: false },
} });
const GROUP = 150;

const tables = fs.readdirSync(path.join(import.meta.dirname, "forms")).map(f => f.replace(".mjs", "")).filter(t => positionals.length === 0 || positionals.includes(t));
const cases = [];
const texts = new Set();
const draw = random(+values.seed);
for (const table of tables) {
	const { cases: all, ext = ".ts" } = await import(`./forms/${table}.mjs`);
	for (const [name, text, other] of all(+values.seed)) {
		const whole = { name: `${table}: ${name}`, text: `${text}\n`, ext, other };
		if (values.only && !whole.name.includes(values.only)) continue;
		if (texts.has(`${other}${text}`) || draw() * +values.share >= 1) continue;
		texts.add(`${other}${text}`);
		cases.push(whole);
	}
}
const [part, parts] = values.part.split("/").map(Number);
// Each part has some of each table.
const chosen = cases.filter((_, i) => i % parts === part - 1);
if (values.list) {
	console.log(chosen.map(c => c.name).join("\n"));
	process.exit(0);
}

const { compile } = await import("./oracle.mjs");
const { each, run } = await import("./bloodmoon.mjs");

if (values.change) {
	const { CHANGES } = await import("./forms_changed.mjs");
	for (const c of chosen) {
		const kinds = Object.keys(CHANGES);
		const kind = values.change === "any" ? kinds[Math.floor(draw() * (kinds.length + 1))] : values.change;
		const [text, how] = (kind && CHANGES[kind](c.text, c.ext, draw)) ?? [c.text, "not changed"];
		c.text = text;
		c.name += ` [${how}]`;
	}
}

const TITLES = {
	crash: "Bloodmoon ends without an answer",
	luau: "other Luau",
	stock: "stock's Luau, where `OWN` says that ours is another",
	taken: "roblox-ts refuses it, and Bloodmoon does not",
	refused: "Bloodmoon refuses it, and roblox-ts does not",
	place: "both refuse it, for another reason or at another place",
};
/**
 * What is known to differ, and stays so. `c` is the case, `x` the answer of roblox-ts, `y` that of
 * Bloodmoon.
 */
const KNOWN = [
	["a rest parameter in a generator, which roblox-ts makes Luau of that does not load", (c, x, y) => x.code !== undefined && /rest parameters in a generator/.test(y.refused ?? "")],
	["a value nobody asks for in the head of a `for`, where roblox-ts crashes", (c, x, y) => /Cannot render None/.test(x.crash ?? "") && y.code !== undefined && !y.code.includes("= ()")],
	["a loop over a class that makes its own iterator, which roblox-ts refuses", (c, x, y) => /^loops: for of of a class;/.test(c.name) && x.code === undefined && y.code !== undefined],
	["everything of a file that is one type, taken whole, which Bloodmoon does not refuse", (c, x, y) => /^imports: export = a type; taken: all( taken and (passed on|given)|, not used)/.test(c.name) && y.code !== undefined],
	["a name for a value of a namespace, taken as a type in another file", (c, x) => /^imports: import =; /.test(c.name) && x.problems?.every(p => p.code === 2749)],
	["`await import()` of a file that is one type, which has no type here", (c, x) => /^imports: export = a type; taken: import\(\) awaited/.test(c.name) && x.code !== undefined],
	["a variable whose name Luau does not take, or the compiler uses, which goes by another one, shown by any_name.ts", (c, x, y) => y.code !== undefined && (/Invalid Luau Identifier: /.test(x.crash ?? "") || (x.problems?.length > 0 && x.problems.every(p => isName(p.text))))],
	["`[super: string]` in a type, which Bloodmoon takes for an index signature", (c, x, y) => /as super$/.test(c.name) && x.problems?.some(p => p.code === 2466) && y.code !== undefined],
];
/** The forms of `known.txt`, which a name begins with. `wrong` counts the cases that are wrong as it says, `right` those that no longer are. */
const LATER = fs.readFileSync(path.join(import.meta.dirname, "known.txt"), "utf8").split(/\r?\n/).filter(l => l && !l.startsWith("#")).map(line => {
	const [kind, code, form, why] = line.split("\t");
	if (!["taken", "refused"].includes(kind) || !why) throw new Error(`tests/fuzz/known.txt: not HOW, CODE, FORM and why, with tabs between them: ${line}`);
	return { kind, code, form, wrong: 0, right: 0 };
});
/** Whether `known.txt` has the case, wrong in this way. */
const isLater = (c, x, y) => {
	const only = codes => [...new Set(codes)].sort().join();
	const theirs = only((x.problems ?? []).map(p => (typeof p.code === "number" ? `TS${p.code}` : "roblox-ts")));
	const ours = only(ourProblems(y.refused ?? "").map(p => p.split(" ")[1]));
	const entry = LATER.find(l => c.name.startsWith(l.form) && (l.kind === "taken" ? theirs === l.code : x.code !== undefined));
	if (!entry) return false;
	if (entry.kind === "taken" ? y.code !== undefined : ours === entry.code) return ++entry.wrong > 0;
	if (entry.kind === "taken" ? y.refused !== undefined : y.code !== undefined) entry.right++;
	return false;
};
/**
 * What has Luau of our own: why, the fixture of `ours.txt` that shows by a run that it is right, and which cases,
 * by the case and by what both answer. Each of them has to differ from stock's.
 */
const OWN = [
	["what `pairs` gives is gone over with a `for`", "spread_pairs.ts", (c, x, y) => x.code !== y.code && gathers(x.code ?? "") > gathers(y.code ?? "") && /^\s*for _\w+, _\w+ in /m.test(y.code ?? "")],
	["a `continue` in a `switch` goes on with the loop", "switch_continue.ts", c => /^exits: (continue|return, break and continue); in (?=[^;]*\bcase\b)[^,;]+, in [^,;]+, in (labelled )?(while|for|for of)( \[|$)/.test(c.name)],
	["a search in a list begins where JavaScript does", "search_from.ts", c => /^orders: .*\bys\.indexOf\(/.test(c.name)],
	["equal entries of a sorted list keep their order", "sort_stable.ts", (c, x, y) => x.code !== y.code && y.code?.includes("TS.sort(") && unsorted(x.code ?? "") === unsorted(y.code)],
	["what may be no object is spread only when it is one", "spread_no_table.tsx", (c, x, y) => x.code !== y.code && /^\s*if type\(\w+\) == "table" then$/m.test(y.code ?? "") && untested(x.code ?? "") === untested(y.code)],
	["a `continue` in a `do` makes the test, with all that the test does", "do_continue.ts", c => /^exits: (continue( in an if)?|(return, )?break and continue); in ((?!(labelled )?(while|for|for of|do)\b)[^,;]+, in )*do with a step\b/.test(c.name)],
	["a class sets its fields before the defaults of its constructor", "fields_first.ts", c => /:constructor\((\w+)\)\n(\t+)if \1 == nil then\n(\t+(--.*|local _original\w* = n|n \+= 1|\1 = _original\w*)\n)+\2end\n(\t+--.*\n)*\2local _original\w* = n\n/.test(c.theirs)],
	["the cases after a `default` are reached", "switch_default.ts", c => /^exits: .*\bin default first\b/.test(c.name)],
	["a counting loop sees a write to its variable behind a `!`, a cast or a `...`", "miscompiled_loops.ts", c => writesHidden(c.text) && /^\s*for \S+ = /m.test(c.theirs)],
	["a name in brackets is no place of a list", "listed_keys.ts", c => /\["\w+" \+ 1\]/.test(c.theirs)],
	["the names that the compiler makes are apart from the program's", "temporary_names.ts", (c, x, y) => /\[with \w+ as _\w*\]$/.test(c.name) && x.code !== y.code && unnumbered(x.code) === unnumbered(y.code)],
	["a variable named as something that the compiler uses goes by another name", "any_name.ts", (c, x, y) => x.code !== y.code && renamed(c.name, y.code) === x.code],
	["`yield*` goes over a list", "yield_star.ts", c => /^functions: .*; yield \*/.test(c.name)],
	["`[Symbol.iterator]` is a string as a key", "differs_symbol_iterator.ts", c => /^classes: .*; a generator by a symbol\b/.test(c.name)],
	["the clauses of a `switch` see what the others declare", "switch_scope.ts", c => /^(functions|classes): statement, in a case and used in another\b/.test(c.name)],
	["`++` and `--` work out a target in parentheses once", "miscompiled_target_twice.ts", c => stepsHidden(c.text) && /^\s*(?!\s|\w+(\.\w+|\[(\w+|"[^"]*")\])? [-+]= 1$).+ [-+]= 1$/m.test(c.theirs)],
	["a method that a static field or block calls through `super` gets the class", "static_super.ts", c => /^classes: .*; base: super (in a static block|static in a field)\b/.test(c.name)],
	["the defaults and patterns of a generator run at the call", "generator_defaults.ts", (c, x, y) => x.code !== y.code && /\bgenerator; /.test(c.name) && /TS\.generator\(function\(\)\n\s*(if|local) /.test(x.code ?? "")],
	["a `try` is a `pcall`, and what comes after it stands as it is", "try_leaves.ts", (c, x) => x.code !== undefined && x.code.includes("TS.try(")],
	["a function is there from the start of its list", "functions_above.ts", c => /^functions: statement, (used before|exported (by a namespace )?and used before|default and used|in a function)[;,]/.test(c.name)],
	["the left side of `in` runs before the right one", "effects_in.ts", (c, x, y) => keptKey.test(y.code ?? "") && flat(inPlace(y.code)) === flat(x.code ?? "")],
	["an imported `let` is read from its module at each use", "modules/imported_lets", (c, x, y) => x.code !== y.code && /^imports: a list of a let; /.test(c.name) && /^local _\w+ = TS\.import\(/m.test(y.code)],
];
/** The Luau of a case in which a variable was given the name that ends `name`, with that name for it. */
const renamed = (name, luau) => {
	const given = /\[with \w+ as (\w+)\]$/.exec(name)?.[1];
	return given && luau?.replaceAll(new RegExp(`\\b${given}_1\\b`, "g"), given);
};
/** Without the numbers that keep names of the compiler apart: `_exp_1` is `_exp`, and `_2` is `_`. */
const unnumbered = luau => luau?.replace(/\b(_[a-zA-Z]\w*?)_\d+\b/g, "$1").replace(/\b_\d+\b/g, "_");
/** With Luau's own sort, and without the import of the runtime library. */
const unsorted = luau => luau.replaceAll("TS.sort(", "table.sort(").replace(/^local TS = .*\n/m, "");
/** What calls something on the left of `in` and is kept for that: `local _key = f()`, then `q[_key] ~= nil`. */
const keptKey = /^\s*local (_key\w*) = (.*\w\(.*)\n(?=.*\[\1\] ~= nil)/m;
/** With that key where stock has it. */
const inPlace = luau => luau.replace(new RegExp(`${keptKey.source}(.*\\[)\\1(?=\\] ~= nil)`, "m"), (_, name, value, before) => before + value);
/** Without what the loops that copy fields ask before. */
const untested = luau => luau.replace(/^(\s*)if .* then(?=\n\s*for _k)/gm, "$1if");
// What takes several files is in `tests/fixtures/modules/`, which `modules.mjs` runs.
for (const [, fixture] of OWN) if (fixture.startsWith("modules/") ? !fs.existsSync(path.join(import.meta.dirname, "../fixtures", fixture)) : !reasons().has(fixture)) throw new Error(`\`OWN\` names ${fixture}, which tests/fixtures/ours.txt does not list`);
/** How many loops call an iterator themselves. */
const gathers = luau => luau.match(/^\s*while true do\n\s*local _\w+ = \{ _\w+\(\) \}$/gm)?.length ?? 0;
/** Files that some cases need beside them. */
const SHARED = { "shared.ts": "export const sent = 1;\n" };
const ELEMENTS = { "elements.d.ts": "declare namespace JSX {\ninterface Element { made: true }\ninterface ElementChildrenAttribute { children: unknown }\ninterface IntrinsicElements { [name: string]: any }\n}\n" };
const found = Object.fromEntries(Object.keys(TITLES).map(k => [k, new Map()]));
const say = (kind, key, c) => found[kind].set(key, [...(found[kind].get(key) ?? []), c]);
const knowns = new Map();
let taken = 0;
const flat = text => text.replace(/\s+/g, " ").trim();
const blunt = text => flat(text).replace(/'[^']*'/g, "'…'").slice(0, 200);

/** What is refused and where, one line each. */
const theirProblems = (text, { problems, crash }) => {
	if (crash) return ["crash"];
	return problems.map(({ at, code }) => {
		const before = text.slice(0, at).split("\n");
		return `${before.length}:${before.at(-1).length + 1} ${typeof code === "number" ? `TS${code}` : "roblox-ts"}`;
	});
};
const ourProblems = said => [...said.matchAll(/^\S*?p\d*\.tsx?:(\d+):(\d+): (?:error )?(TS\d+|roblox-ts|bloodmoon)?/gm)].map(([, l, c, code]) => `${l}:${c} ${code ?? "?"}`);
const same = (a, b) => [...new Set(a)].sort().join() === [...new Set(b)].sort().join();

/** The first lines that differ, with the names of the case taken out of them. */
function difference(theirs, ours) {
	const [a, b] = [theirs.split("\n"), ours.split("\n")];
	const at = a.findIndex((line, i) => line !== b[i]);
	const show = list => list.slice(Math.max(0, at), at + 3).map(l => l.trim()).join(" ⏎ ");
	return `\n  roblox-ts ${show(a)}\n  Bloodmoon ${show(b)}`;
}

const groups = [];
for (const c of chosen) {
	const last = groups.at(-1);
	if (last && last.length < GROUP && last[0].ext === c.ext && (last[0].other === undefined) === (c.other === undefined)) last.push(c);
	else groups.push([c]);
}
let done = 0;
for (const group of groups) {
	const programs = group.map((c, n) => c.text.replaceAll("./other", `./m${n}`));
	// `run` is faster, but knows no other files, and no `.tsx`.
	const modules = Object.fromEntries(group.flatMap((c, n) => (c.other ? [[`m${n}.ts`, c.other]] : [])));
	const needs = { ext: group[0].ext, modules: { ...modules, ...(group[0].other ? SHARED : {}), ...(group[0].ext === ".tsx" ? ELEMENTS : {}) } };
	const theirs = compile(programs, needs);
	const ours = Object.keys(needs.modules).length > 0 ? each(programs, needs) : run(programs);
	group.forEach((c, n) => {
		const [x, y] = [theirs[n], ours[n]];
		c.theirs = x.code ?? (x.crash ? `crash: ${x.crash}` : x.problems.map(p => `${p.code} ${flat(p.text)}`).join("\n"));
		c.ours = y.code ?? y.refused ?? y.crash;
		if (x.code !== undefined) taken++;
		const known = KNOWN.find(([, is]) => is(c, x, y));
		if (known && (x.code === undefined) !== (y.code === undefined)) return knowns.set(known[0], (knowns.get(known[0]) ?? 0) + 1);
		if (isLater(c, x, y)) return;
		if (y.crash !== undefined) return say("crash", y.crash.split("\n")[0].slice(0, 200), c);
		if (x.code !== undefined && y.code !== undefined) {
			const own = OWN.find(([, , is]) => is(c, x, y));
			const why = own && `${own[0]}, shown by ${own[1]}`;
			if (own && x.code === y.code) say("stock", why, c);
			else if (own) knowns.set(why, (knowns.get(why) ?? 0) + 1);
			else if (x.code !== y.code) say("luau", difference(x.code, y.code), c);
		} else if (x.code !== undefined) say("refused", blunt(y.refused.split("\n")[0].replace(/^\S*?p\d*\.tsx?:\d+:\d+: /, "")), c);
		else if (y.code !== undefined) say("taken", blunt(c.theirs), c);
		else {
			const [a, b] = [theirProblems(c.text, x), ourProblems(y.refused)];
			if (!x.crash && !same(a, b)) say("place", `${blunt(c.theirs)} | ${blunt(y.refused)}`, c);
		}
	});
	if (chosen.length > GROUP) process.stderr.write(`\r${(done += group.length)} of ${chosen.length}`);
}
if (chosen.length > GROUP) process.stderr.write("\n");

for (const kind of Object.keys(TITLES)) {
	const list = [...found[kind]].sort((a, b) => b[1].length - a[1].length);
	if (list.length === 0 || (kind === "place" && !values.all)) continue;
	console.log(`\n==== ${TITLES[kind]}: ${list.reduce((n, [, who]) => n + who.length, 0)} cases, ${list.length} kinds`);
	for (const [key, who] of list) {
		console.log(`\n${who.length}x ${key}\n    ${who.slice(0, +values.keep).map(c => c.name).join("\n    ")}`);
		if (values.only) for (const c of who.slice(0, +values.keep)) console.log(`---- ${c.name}\n${c.text}---- roblox-ts\n${c.theirs}\n---- Bloodmoon\n${c.ours}`);
	}
}
if (values.save) fs.writeFileSync(values.save, JSON.stringify(Object.keys(TITLES).flatMap(kind => [...found[kind]].flatMap(([key, who]) => who.map(c => ({ kind, key, ...c }))))));
for (const [why, n] of knowns) console.log(`\nknown, ${n}x: ${why}`);
const count = kind => [...found[kind].values()].reduce((n, who) => n + who.length, 0);
// The smallest that `--check` fails for, whole.
const failing = ["crash", "luau", "stock", "taken", "refused"].flatMap(kind => [...found[kind].values()].flat().map(c => ({ kind, c })));
const smallest = failing.sort((a, b) => a.c.text.length - b.c.text.length)[0];
if (smallest && !values.only) {
	const { kind, c } = smallest;
	console.log(`\nThe smallest, ${TITLES[kind]}:\n---- ${c.name}\n${c.text}${c.other ? `---- the other file\n${c.other}\n` : ""}---- roblox-ts\n${c.theirs}\n---- Bloodmoon\n${c.ours}`);
}
if (+values.share > 1 || values.change) console.log(`\nSeed ${values.seed}: the same options give the same cases again.`);
console.log(`\n${chosen.length} cases, ${taken} that roblox-ts takes; ${Object.keys(TITLES).map(k => `${k} ${count(k)}`).join(", ")}`);
for (const l of LATER) if (l.wrong > 0) console.log(`known.txt, ${l.wrong}x: ${l.form}…, ${l.code}`);
// A form is only told right when it was asked, and in no case is wrong.
const right = LATER.filter(l => l.right > 0 && l.wrong === 0).map(l => l.form);
if (right.length > 0) console.log(`Right now, so take them out of tests/fuzz/known.txt:\n  ${right.join("\n  ")}`);
if (values.check && failing.length + right.length > 0) process.exitCode = 1;
