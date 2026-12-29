// node tests/fuzz/matrix.mjs TABLE [OPTION...]
// Compares Bloodmoon with stock roblox-ts over a whole table of cases, both the Luau and what is
// refused, by place and code. Each case is a function on a line of its own, many to a file.
//   TABLE         `places` (every kind of value in every kind of place) or `unions` (a value of
//                 two kinds in every use of either) or `names` (members of one name that meet
//                 in a type, without end) or `wants` (calls whose types come out of a nested
//                 literal with callbacks, without end) or `crossed` (literals asked to be
//                 one of many types and one of many others at once, without end)
//   --deep        for `places`: a place in a place, drawn by chance, without end
//   --from N, --count N   which files of the table, --seconds N how long at most
//   --keep N      how many cases to show of a difference
//   --code        only the Luau, not what is refused
// $BLOODMOON is the binary, or ./bloodmoon.exe.
import { parseArgs } from "node:util";
import { compile } from "./oracle.mjs";
import { each } from "./bloodmoon.mjs";
import { random } from "./gen.mjs";
import { stockCode } from "../scripts/stock-words.mjs";

const { values, positionals } = parseArgs({ allowPositionals: true, options: {
	deep: { type: "boolean", default: false },
	from: { type: "string", default: "0" },
	count: { type: "string", default: "1000000" },
	seconds: { type: "string", default: "400" },
	keep: { type: "string", default: "3" },
	code: { type: "boolean", default: false },
} });
const table = await import(`./${positionals[0]}.mjs`);
const until = Date.now() + 1000 * +values.seconds;
const GROUP = 12;

const found = new Map();
let compared = 0;
let taken = 0;
function say(kind, detail, about) {
	const key = `${kind}: ${detail}`;
	if (!found.has(key)) found.set(key, []);
	found.get(key).push(about);
}

const write = file => `${file.head}\n${file.uses.map((use, i) => use.text.replace("NAME", `u${i}`)).join("\n")}\n`;

/** What is wrong by line, as `[{ line, column, code, text }]`. */
const theirProblems = (text, problems) => problems.map(({ at, code, text: said }) => {
	const before = text.slice(0, at);
	return { line: before.split("\n").length - 1, column: at - before.lastIndexOf("\n"), code: typeof code === "number" ? `TS${code}` : "roblox-ts", text: said.split("\n")[0] };
});
const ourProblems = said => [...said.matchAll(/^\S*?:(\d+):(\d+): (?:error )?(TS\d+|bloodmoon)?:? ?(.*)$/gm)]
	.map(([, line, column, code, text]) => ({ line: +line - 1, column: +column, code: stockCode(code, text) ?? "?", text }));
const blunt = text => text.replace(/'[^']*'/g, "'…'").replace(/`[^`]*`/g, "`…`").slice(0, 160);

/** The lines of the Luau of each function; what stands before the first is `head`. */
function byFunction(code) {
	const parts = new Map([["head", []]]);
	let at = "head";
	for (const line of code.split("\n")) {
		const start = /^local (?:function )?(u\d+)\b/.exec(line);
		if (start) parts.set(at = start[1], []);
		else if (/^return \{?/.test(line)) at = "end";
		if (!parts.has(at)) parts.set(at, []);
		parts.get(at).push(line);
	}
	return parts;
}

/** Compares `files`, and again without the cases that one of the two refuses, until both take the rest. */
function check(files) {
	for (let left = files, round = 0; left.length > 0 && round < 48; round++) {
		const texts = left.map(write);
		const theirs = compile(texts, { ext: ".tsx", modules: MODULES });
		const ours = each(texts, { ext: ".tsx", modules: MODULES });
		const next = [];
		left.forEach((file, i) => {
			const [x, y] = [theirs[i], ours[i]];
			if (x.crash || y.crash) {
				if (file.uses.length > 1) {
					const half = file.uses.length >> 1;
					next.push({ ...file, uses: file.uses.slice(0, half) }, { ...file, uses: file.uses.slice(half) });
				} else if (y.crash) say("CRASH", y.crash.slice(0, 200), file.uses[0].about);
				return;
			}
			if (x.code !== undefined && y.code !== undefined) {
				compared += file.uses.length;
				taken += file.uses.length;
				if (x.code === y.code) return;
				const [a, b] = [byFunction(x.code), byFunction(y.code)];
				for (const name of new Set([...a.keys(), ...b.keys()])) {
					const [p, q] = [a.get(name) ?? [], b.get(name) ?? []];
					const at = Array.from({ length: Math.max(p.length, q.length) }, (_, j) => j).find(j => p[j] !== q[j]);
					if (at === undefined) continue;
					const lines = part => part.slice(at, at + 3).join(" / ").replaceAll("\t", "").replaceAll(name, "u");
					say("LUAU", `\n  roblox-ts ${lines(p)}\n  Bloodmoon ${lines(q)}`, name.startsWith("u") ? file.uses[+name.slice(1)].about : `${name} of ${file.name}`);
				}
				return;
			}
			const first = file.head.split("\n").length;
			const stock = x.code === undefined ? theirProblems(texts[i], x.problems) : [];
			// Of each union TypeScript says only once that it cannot be gone through. It takes a type written
			// twice for two, where Bloodmoon goes by what it is.
			const mine = (y.refused === undefined ? [] : ourProblems(y.refused)).filter(p => p.code !== "TS2488" || stock.some(q => q.line === p.line && q.column === p.column));
			if (y.refused !== undefined && ourProblems(y.refused).length === 0) return say("UNREAD", y.refused.slice(0, 200), file.name);
			// Whoever finds type errors stops there, and says nothing of roblox-ts's own.
			const typed = [stock, mine].map(list => list.some(p => p.code.startsWith("TS")));
			const drop = new Set();
			for (const line of new Set([...stock, ...mine].map(p => p.line))) {
				const said = [stock, mine].map(list => list.filter(p => p.line === line));
				if (line < first) return say("HEAD", `${said[0][0]?.text} | ${said[1][0]?.text}`, file.name);
				if (typed[0] !== typed[1] && !said.flat().some(p => p.code.startsWith("TS"))) continue;
				drop.add(line - first);
				if (said[1].length > 0 && said[1].every(p => p.code === "TS2488") && said[0].every(p => !p.code.startsWith("TS"))) continue;
				said[0] = said[0].filter(p => p.code !== "TS2488" || mine.some(q => q.line === line && q.column === p.column) || !(y.refused ?? "").includes("TS2488"));
				const [a, b] = said.map(list => list.map(p => `${p.column} ${p.code}`).sort().join(", "));
				if (a === b || values.code) continue;
				// Only what the other does not say.
				const alone = (list, other) => list.filter(p => !other.some(q => q.column === p.column && q.code === p.code)).map(p => `${p.code} ${blunt(p.text)}`);
				const show = (list, other) => (list.length === 0 ? "takes it" : [...new Set(alone(list, other))].join("; ") || "nothing more");
				say("REFUSED", `\n  roblox-ts ${show(said[0], said[1])}\n  Bloodmoon ${show(said[1], said[0])}`, `${file.uses[line - first]?.about ?? file.name} (${a} | ${b})`);
			}
			for (const p of y.refused === undefined ? [] : ourProblems(y.refused)) if (p.code === "TS2488") drop.add(p.line - first);
			// Something is said past the last case, so one of them runs on: halve to find which.
			if ([...drop].some(j => j >= file.uses.length)) {
				const half = file.uses.length >> 1;
				if (half > 0) next.push({ ...file, uses: file.uses.slice(0, half) }, { ...file, uses: file.uses.slice(half) });
				return;
			}
			compared += drop.size;
			next.push({ ...file, uses: file.uses.filter((_, j) => !drop.has(j)) });
		});
		left = next.filter(file => file.uses.length > 0);
		if (round === 47 && left.length > 0) console.log(`not settled: ${left.map(file => file.name).join(", ")}`);
	}
}

// `import("./shared")` and the types of elements.
const MODULES = {
	"shared.ts": "export let sent = 1;\n",
	"elements.d.ts": "declare namespace JSX {\ninterface Element { made: true }\ninterface ElementChildrenAttribute { children: unknown }\n}\n",
};
const last = Math.min(+values.from + +values.count, values.deep ? Infinity : table.total);
let at = +values.from;
while (at < last && Date.now() < until) {
	check(table.files({ from: at, count: Math.min(GROUP, last - at), deep: values.deep, random }));
	at += GROUP;
}
for (const [key, who] of [...found].sort((x, y) => x[0].slice(0, 4).localeCompare(y[0].slice(0, 4)) || y[1].length - x[1].length)) {
	console.log(`\n${who.length}x ${key}\n    ${[...new Set(who)].slice(0, +values.keep).join("\n    ")}`);
}
console.log(`\ncompared ${compared} cases, ${taken} of which both take; ${found.size} kinds of differences; files ${values.from} to ${Math.min(at, last)}${values.deep ? "" : ` of ${table.total}`}`);
