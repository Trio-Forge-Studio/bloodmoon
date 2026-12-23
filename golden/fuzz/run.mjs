// node golden/fuzz/run.mjs [OPTION...] [FILE...]
// Compares Bloodmoon with stock roblox-ts on generated programs, or on the files given, and
// shrinks what differs.
//   --seed N     the first program; each has a seed of its own
//   --count N    how many programs, unless --seconds N runs out first
//   --keep N     how many differences of a kind to show; the rest are only counted
//   --size N, --depth N   how long programs are, and how deep expressions nest
//   --skip WORD  leave `destructured`, `class`, `slow` (async and generators) or `try` out; can repeat
//   --comments   put comments and line breaks between tokens
//   --fixtures   change the fixtures of `golden/` a little instead of generating
//   --broken     damage the fixtures, and only look for crashes
//   --raw        do not shrink
import fs from "node:fs";
import { parseArgs } from "node:util";
import { compile, ts } from "./oracle.mjs";
import { program, sprinkle } from "./gen.mjs";
import { damage, mutate } from "./mutate.mjs";
import { shrink } from "./shrink.mjs";
import { run } from "./bloodmoon.mjs";

const { values, positionals } = parseArgs({ allowPositionals: true, options: {
	seed: { type: "string", default: "1" },
	count: { type: "string", default: "300" },
	seconds: { type: "string", default: "120" },
	keep: { type: "string", default: "3" },
	size: { type: "string", default: "40" },
	depth: { type: "string", default: "4" },
	skip: { type: "string", multiple: true, default: [] },
	comments: { type: "boolean", default: false },
	fixtures: { type: "boolean", default: false },
	broken: { type: "boolean", default: false },
	raw: { type: "boolean", default: false },
} });
const until = Date.now() + 1000 * +values.seconds;
const GROUP = 40;

const plain = text => text.split("\n")[0].replace(/'[^']*'/g, "'…'").replace(/`[^`]*`/g, "`…`");

/** How the two disagree, or undefined. */
function verdict(theirs, ours) {
	if (ours.crash) return `crash: ${ours.crash.slice(0, 60)}`;
	if (theirs.crash) return undefined;
	if (theirs.code === undefined) return ours.code === undefined ? undefined : `accepted: ${theirs.problems[0].code} ${plain(theirs.problems[0].text)}`;
	if (ours.refused) return `refused: ${plain(ours.refused.replace(/^p\.ts:\d+:\d+: /, ""))}`;
	return theirs.code === ours.code ? undefined : "output";
}

/** Whether each program shows `kind`. Asks Bloodmoon only when roblox-ts's side of it fits. */
function shows(texts, kind) {
	const theirs = compile(texts);
	const fits = theirs.map(t => kind.startsWith("crash") || (t.code !== undefined) !== kind.startsWith("accepted"));
	const ours = run(texts.filter((_, i) => fits[i]));
	let next = 0;
	return texts.map((_, i) => fits[i] && verdict(theirs[i], ours[next++]) === kind);
}

const whole = p => p.prelude + p.statements.join("\n");

/** Drops the statements roblox-ts refuses, until it takes the rest. */
function settle(made) {
	const left = [...made];
	for (let round = 0; round < 6; round++) {
		const results = compile(left.map(whole));
		let changed = false;
		left.forEach((p, i) => {
			if (results[i].code !== undefined) return;
			let at = p.prelude.length;
			const kept = p.statements.filter(s => {
				const from = at;
				at += s.length + 1;
				return !results[i].problems.some(problem => problem.at >= from && problem.at < at);
			});
			if (kept.length === p.statements.length) return;
			left[i] = { ...p, statements: kept };
			changed = true;
		});
		if (!changed) break;
	}
	return left.map(whole);
}

const seen = new Map();
let compared = 0;
let taken = 0;
function check(texts, names) {
	// Broken programs have nothing to compare; roblox-ts's side only says whether it takes them.
	const theirs = values.broken ? texts.map(() => ({ crash: "not asked" })) : compile(texts);
	const ours = run(texts);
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
		const [left] = compile([small]);
		const [right] = run([small]);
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
			check(seeds.map(seed => (values.broken ? damage : mutate)(ts, seed)), seeds.map(seed => `seed ${seed}`));
			continue;
		}
		const made = seeds.map(seed => {
			const p = program(seed, { size: +values.size, depth: +values.depth, skip: values.skip });
			if (values.comments) p.statements = p.statements.map((s, i) => sprinkle(ts, s, seed * 31 + i, 0.08));
			return p;
		});
		check(settle(made), seeds.map(seed => `seed ${seed}`));
	}
}
console.log(`compared ${compared} programs, ${taken} of which roblox-ts takes`);
for (const [kind, { count }] of [...seen].sort((x, y) => y[1].count - x[1].count)) console.log(`${count}\t${kind}`);
