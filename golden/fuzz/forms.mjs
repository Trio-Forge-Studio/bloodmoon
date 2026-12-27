// node golden/fuzz/forms.mjs [TABLE...] [--only TEXT] [--keep N] [--seed N --share N] [--all] [--list]
// Every form of a thing against everything it may have: each function there is, as a statement, a
// default export without a name, a method, …, with `async`, a pattern, a rest parameter and so on.
// Each case is a module of its own, as many forms are only there at its top, and must give the Luau
// of stock roblox-ts, or be refused where that refuses it. The tables are in `forms/`.
//   --only TEXT  the cases whose name has TEXT, with their whole difference
//   --keep N     how many cases to name of a kind of difference (3)
//   --share N    one case of N, drawn by --seed N (1)
//   --part I/N   only that part of all cases
//   --save FILE  writes each case that differs there, with both answers, as JSON
//   --all        also those refused in other words
//   --list       names the cases, compiles nothing
//   --check      exit with 1 when any gives other Luau, or is taken and should not be
// $BLOODMOON is the binary, or ./bloodmoon.exe.
import fs from "node:fs";
import path from "node:path";
import { parseArgs } from "node:util";
import { random } from "./gen.mjs";

const { values, positionals } = parseArgs({ allowPositionals: true, options: {
	only: { type: "string" },
	keep: { type: "string", default: "3" },
	seed: { type: "string", default: "1" },
	share: { type: "string", default: "1" },
	part: { type: "string", default: "1/1" },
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
	for (const [name, text] of (await import(`./forms/${table}.mjs`)).cases()) {
		const whole = { name: `${table}: ${name}`, text: `${text}\n` };
		if (values.only && !whole.name.includes(values.only)) continue;
		if (texts.has(text) || draw() * +values.share >= 1) continue;
		texts.add(text);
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
const { run } = await import("./bloodmoon.mjs");

const TITLES = {
	crash: "Bloodmoon ends without an answer",
	luau: "other Luau",
	taken: "roblox-ts refuses it, and Bloodmoon does not",
	refused: "Bloodmoon refuses it, and roblox-ts does not",
	place: "both refuse it, for another reason or at another place",
};
const found = Object.fromEntries(Object.keys(TITLES).map(k => [k, new Map()]));
const say = (kind, key, c) => found[kind].set(key, [...(found[kind].get(key) ?? []), c]);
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
const ourProblems = said => [...said.matchAll(/^p\.ts:(\d+):(\d+): (?:error )?(TS\d+|roblox-ts|bloodmoon)?/gm)].map(([, l, c, code]) => `${l}:${c} ${code ?? "?"}`);
const same = (a, b) => [...new Set(a)].sort().join() === [...new Set(b)].sort().join();

/** The first lines that differ, with the names of the case taken out of them. */
function difference(theirs, ours) {
	const [a, b] = [theirs.split("\n"), ours.split("\n")];
	const at = a.findIndex((line, i) => line !== b[i]);
	const show = list => list.slice(Math.max(0, at), at + 3).map(l => l.trim()).join(" ⏎ ");
	return `\n  roblox-ts ${show(a)}\n  Bloodmoon ${show(b)}`;
}

for (let i = 0; i < chosen.length; i += GROUP) {
	const group = chosen.slice(i, i + GROUP);
	const programs = group.map(c => c.text);
	const theirs = compile(programs);
	const ours = run(programs);
	group.forEach((c, n) => {
		const [x, y] = [theirs[n], ours[n]];
		c.theirs = x.code ?? (x.crash ? `crash: ${x.crash}` : x.problems.map(p => `${p.code} ${flat(p.text)}`).join("\n"));
		c.ours = y.code ?? y.refused ?? y.crash;
		if (x.code !== undefined) taken++;
		if (y.crash !== undefined) return say("crash", y.crash.split("\n")[0].slice(0, 200), c);
		if (x.code !== undefined && y.code !== undefined) {
			if (x.code !== y.code) say("luau", difference(x.code, y.code), c);
		} else if (x.code !== undefined) say("refused", blunt(y.refused.split("\n")[0].replace(/^p\.ts:\d+:\d+: /, "")), c);
		else if (y.code !== undefined) say("taken", blunt(c.theirs), c);
		else {
			const [a, b] = [theirProblems(c.text, x), ourProblems(y.refused)];
			if (!x.crash && !same(a, b)) say("place", `${blunt(c.theirs)} | ${blunt(y.refused)}`, c);
		}
	});
	if (chosen.length > GROUP) process.stderr.write(`\r${Math.min(i + GROUP, chosen.length)} of ${chosen.length}`);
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
const count = kind => [...found[kind].values()].reduce((n, who) => n + who.length, 0);
console.log(`\n${chosen.length} cases, ${taken} that roblox-ts takes; ${Object.keys(TITLES).map(k => `${k} ${count(k)}`).join(", ")}`);
if (values.check && count("crash") + count("luau") + count("taken") > 0) process.exitCode = 1;
