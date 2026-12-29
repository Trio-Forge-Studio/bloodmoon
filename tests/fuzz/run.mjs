// node tests/fuzz/run.mjs [OPTION...] [FILE...]
// Compares Bloodmoon with stock roblox-ts on generated programs, or on the files given, and
// shrinks what differs.
//   --seed N     the first program; each has a seed of its own
//   --count N    how many programs, unless --seconds N runs out first
//   --keep N     how many differences of a kind to show; the rest are only counted
//   --size N, --depth N   how long programs are, and how deep expressions nest
//   --skip WORD  leave `destructured`, `class`, `slow` (async and generators), `space` (namespaces) or `try` out; can repeat
//   --refused    write a wrong type now and then, and look at what roblox-ts refuses: each such
//                statement goes back alone into the rest of its program
//   --bindings   cross what binds a name with what copies its value, a pair for each seed; --all
//                goes through every pair in order, from the one --seed says
//   --comments   put comments and line breaks between tokens
//   --fixtures   change the fixtures of `tests/fixtures/` a little instead of generating
//   --broken     damage the fixtures, and only look for crashes
//   --raw        do not shrink
import fs from "node:fs";
import { parseArgs } from "node:util";
import { compile, ts, typed } from "./oracle.mjs";
import { program, sprinkle } from "./gen.mjs";
import { damage, mutate } from "./mutate.mjs";
import { binding, modules, pairs } from "./bindings.mjs";
import { shrink } from "./shrink.mjs";
import { build, run } from "./bloodmoon.mjs";

const { values, positionals } = parseArgs({ allowPositionals: true, options: {
	seed: { type: "string", default: "1" },
	count: { type: "string", default: "300" },
	seconds: { type: "string", default: "120" },
	keep: { type: "string", default: "3" },
	size: { type: "string", default: "40" },
	depth: { type: "string", default: "4" },
	skip: { type: "string", multiple: true, default: [] },
	refused: { type: "boolean", default: false },
	bindings: { type: "boolean", default: false },
	all: { type: "boolean", default: false },
	comments: { type: "boolean", default: false },
	fixtures: { type: "boolean", default: false },
	broken: { type: "boolean", default: false },
	raw: { type: "boolean", default: false },
} });
const until = Date.now() + 1000 * +values.seconds;
const GROUP = values.bindings ? 300 : 40;

const plain = text => text.split("\n")[0].replace(/'[^']*'/g, "'…'").replace(/`[^`]*`/g, "`…`");

/** How the two disagree, or undefined. */
function verdict(theirs, ours) {
	if (ours.crash) return `crash: ${ours.crash.slice(0, 60)}`;
	if (theirs.crash) return undefined;
	if (theirs.code === undefined) return ours.code === undefined ? undefined : `accepted: ${theirs.problems[0].code} ${plain(theirs.problems[0].text)}`;
	if (ours.refused) return `refused: ${plain(ours.refused.replace(/^p\.ts:\d+:\d+: /, ""))}`;
	return theirs.code === ours.code ? undefined : "output";
}

const PROJECT = { ext: ".tsx", modules };
const stock = texts => compile(texts, values.bindings ? PROJECT : {});
/** Bloodmoon's side. Those that import have to be built together, where roblox-ts takes them. */
function own(texts, theirs) {
	if (!values.bindings) return run(texts);
	const built = build(texts.filter((_, i) => theirs[i].code !== undefined), PROJECT);
	const alone = run(texts.filter((_, i) => theirs[i].code === undefined));
	return theirs.map(t => (t.code !== undefined ? built.shift() : alone.shift()));
}

/** Whether each program shows `kind`. Asks Bloodmoon only when roblox-ts's side of it fits. */
function shows(texts, kind) {
	const theirs = stock(texts);
	const fits = theirs.map(t => kind.startsWith("crash") || (t.code !== undefined) !== kind.startsWith("accepted"));
	const ours = own(texts.filter((_, i) => fits[i]), theirs.filter((_, i) => fits[i]));
	let next = 0;
	return texts.map((_, i) => fits[i] && verdict(theirs[i], ours[next++]) === kind);
}

const whole = p => p.prelude + p.statements.join("\n");

/** Drops the statements roblox-ts refuses, until it takes the rest. `lost` gets those dropped. */
function settle(made, lost = []) {
	const left = made.map(p => ({ ...p, places: p.statements.map((_, i) => i) }));
	for (let round = 0; round < 6; round++) {
		const results = compile(left.map(whole));
		let changed = false;
		left.forEach((p, i) => {
			if (results[i].code !== undefined) return;
			let at = p.prelude.length;
			const fine = p.statements.map(s => {
				const from = at;
				at += s.length + 1;
				return !results[i].problems.some(problem => problem.at >= from && problem.at < at);
			});
			if (fine.every(Boolean)) return;
			fine.forEach((ok, j) => ok || lost.push({ program: i, place: p.places[j], text: p.statements[j] }));
			left[i] = { ...p, statements: p.statements.filter((_, j) => fine[j]), places: p.places.filter((_, j) => fine[j]) };
			changed = true;
		});
		if (!changed) break;
	}
	return left;
}

/** The programs with one of the lost statements each. */
const restored = (left, lost) => lost.map(({ program: i, place, text }) => {
	const p = left[i];
	const at = p.places.filter(other => other < place).length;
	return whole({ ...p, statements: p.statements.toSpliced(at, 0, text) });
});

const seen = new Map();
let compared = 0;
let taken = 0;
function check(texts, names) {
	// Broken programs have nothing to compare; roblox-ts's side only says whether it takes them.
	const theirs = values.broken ? texts.map(() => ({ crash: "not asked" })) : stock(texts);
	const ours = own(texts, theirs);
	for (let i = 0; i < texts.length; i++) {
		compared++;
		if (theirs[i].code !== undefined) taken++;
		const kind = verdict(theirs[i], ours[i]);
		if (kind === undefined) continue;
		const group = seen.get(kind) ?? { count: 0, cases: new Set() };
		seen.set(kind, group);
		group.count++;
		if (group.cases.size >= +values.keep || Date.now() > until) continue;
		const small = values.raw ? texts[i] : shrink(ts, texts[i], tried => shows(tried, kind), until);
		if (group.cases.has(small)) continue;
		group.cases.add(small);
		const [left] = stock([small]);
		const [right] = own([small], [left]);
		// The shared declarations only matter when they are what is left.
		console.log(`==== ${names[i]}: ${kind}\n${small.replace(/^(interface O |declare function \w+\(\.\.\.xs: unknown).*\n/gm, "")}`);
		if (kind === "output") {
			const [x, y] = [left.code.split("\n"), right.code.split("\n")];
			const at = Math.max(1, x.findIndex((line, j) => line !== y[j]) - 2);
			console.log(`---- roblox-ts\n${x.slice(at, at + 14).join("\n")}\n---- Bloodmoon\n${y.slice(at, at + 14).join("\n")}`);
		}
		else console.log(`---- roblox-ts\n${left.code ?? left.problems.map(p => `${p.code} ${p.text}`).join("\n")}\n---- Bloodmoon\n${right.refused ?? right.crash ?? right.code}`);
	}
}

if (positionals.length > 0) {
	check(positionals.map(f => fs.readFileSync(f, "utf8")), positionals);
} else {
	for (let n = 0; n < +values.count && Date.now() < until; n += GROUP) {
		const seeds = Array.from({ length: Math.min(GROUP, +values.count - n) }, (_, i) => +values.seed + n + i);
		if (values.fixtures || values.broken) {
			check(seeds.map(seed => (values.broken ? damage(ts, seed) : mutate(ts, typed, seed))), seeds.map(seed => `seed ${seed}`));
			continue;
		}
		if (values.bindings) {
			// 7919 is prime, so that a short run already sees every part of the table.
			const made = seeds.map(seed => binding(values.all ? seed : seed * 7919, seed));
			check(made.map(m => m.text), made.map((m, i) => `seed ${seeds[i]}, ${m.about}`));
			continue;
		}
		const made = seeds.map(seed => {
			const p = program(seed, { size: +values.size, depth: +values.depth, skip: values.skip, wrong: values.refused ? 0.02 : 0 });
			if (values.comments) p.statements = p.statements.map((s, i) => sprinkle(ts, s, seed * 31 + i, 0.08));
			return p;
		});
		const lost = [];
		const left = settle(made, lost);
		if (values.refused) check(restored(left, lost), lost.map(l => `seed ${seeds[l.program]}`));
		else check(left.map(whole), seeds.map(seed => `seed ${seed}`));
	}
}
console.log(`compared ${compared} programs, ${taken} of which roblox-ts takes${values.bindings ? `, of ${pairs} pairs` : ""}`);
for (const [kind, { count }] of [...seen].sort((x, y) => y[1].count - x[1].count)) console.log(`${count}\t${kind}`);
