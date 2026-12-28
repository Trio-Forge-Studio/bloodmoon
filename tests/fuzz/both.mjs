// node tests/fuzz/both.mjs [OPTION...] [FILE...]
// Whether the Luau that Bloodmoon makes of generated programs, or of the files given, does what they do as
// JavaScript, and whether Luau can read it at all. Where the two part, the program is made small and its cause named: by its name in
// `docs/differences.md`, or it is new. Every one is counted. Exits with 1 when there is a new cause.
//   --seed N     the first program; each has a seed of its own
//   --count N    how many programs, unless --seconds N runs out first
//   --size N, --depth N   how long programs are, and how deep expressions nest
//   --there P    how often a list is read at a place that it most likely has, from 0 to 1
//   --skip WORD  as for `run.mjs`; `class` and `slow` are left out if it is not given
//   --keep FILE  what was found goes into FILE, and what is there already is not made small again
//   --stock      also what stock roblox-ts's Luau does with the small programs
//
// A program goes on behind a difference that is on purpose where its value explains itself, as 4294967294 for -2
// does. Where the two part for good behind one, nothing more can be said: such a program is counted as cut.
//
// The binary is `$BLOODMOON`, or `bloodmoon.exe` at the top of the checkout.
import fs from "node:fs";
import path from "node:path";
import { parseArgs } from "node:util";
import { compile, ts } from "./oracle.mjs";
import { program } from "./gen.mjs";
import { edits } from "./shrink.mjs";
import { run } from "./bloodmoon.mjs";
import { plain, present, runJs, runLuau } from "./sides.mjs";
import { refusals } from "../scripts/compiles.mjs";

const { values, positionals } = parseArgs({ allowPositionals: true, options: {
	seed: { type: "string", default: "1" },
	count: { type: "string", default: "200" },
	seconds: { type: "string", default: "600" },
	size: { type: "string", default: "20" },
	depth: { type: "string", default: "3" },
	there: { type: "string", default: "0.85" },
	skip: { type: "string", multiple: true, default: ["class", "slow"] },
	keep: { type: "string" },
	stock: { type: "boolean", default: false },
} });
const until = Date.now() + 1000 * +values.seconds;
const GROUP = 40;

/** The names in the two tables of `docs/differences.md`: what is on purpose, and the faults that are known. */
const names = (() => {
	const [purpose, faults] = fs.readFileSync(path.join(import.meta.dirname, "../../docs/differences.md"), "utf8").split(/^## Faults/m);
	const of = text => new Set([...(text ?? "").matchAll(/^\| `([a-z0-9-]+)` \|/gm)].map(m => m[1]));
	return { purpose: of(purpose), faults: of(faults) };
})();

const parse = text => ts.createSourceFile("p.ts", text, ts.ScriptTarget.ESNext, true);
const SHARED = /^\s*(interface [OK] |declare (function|enum) \w)/;
/** A program without the declarations that all of them share. */
const own = text => parse(text).statements.filter(s => !SHARED.test(s.getFullText())).map(s => s.getFullText()).join("").trim();

/** Drops the statements that stock refuses, and shows the values of the names at the top at the end. */
function settle(made) {
	const whole = p => p.prelude + p.statements.join("\n");
	const left = made.map(p => ({ ...p }));
	for (let round = 0; round < 8; round++) {
		const results = compile(left.map(whole));
		let changed = false;
		for (const [i, p] of left.entries()) {
			if (results[i].code !== undefined) continue;
			let at = p.prelude.length;
			const fine = p.statements.filter(s => {
				const from = at;
				at += s.length + 1;
				return !results[i].problems.some(problem => problem.at >= from && problem.at < at);
			});
			if (fine.length === p.statements.length) continue;
			left[i] = { ...p, statements: fine };
			changed = true;
		}
		if (!changed) break;
	}
	return left.map(p => {
		const variables = parse(p.statements.join("\n")).statements.filter(ts.isVariableStatement).flatMap(s => s.declarationList.declarations);
		const shown = new Set(variables.filter(d => ts.isIdentifier(d.name)).map(d => d.name.text));
		return whole({ ...p, statements: [...p.statements, ...[...shown].map(name => `use("${name}", ${name}!);`)] });
	});
}

/** The program with a way out at the start of each loop. */
function braked(text) {
	const file = parse(text);
	const put = [];
	const visit = node => {
		if (ts.isIterationStatement(node, false)) {
			const body = node.statement;
			if (ts.isBlock(body)) put.push([body.getStart(file) + 1, " if (stop()) break;"]);
			else put.push([body.getStart(file), "{ if (stop()) break; "], [body.end, " }"]);
		}
		ts.forEachChild(node, visit);
	};
	visit(file);
	for (const [at, more] of put.sort((x, y) => y[0] - x[0])) text = text.slice(0, at) + more + text.slice(at);
	return `declare function stop(): boolean;\n${text}`;
}

// ---- Where the two part ----

/** The parts of a line that can differ by themselves: texts, numbers, and what is between. */
const partsOf = line => line.match(/"(?:\\.|[^"\\])*"|-?\d+(?:\.\d+)?(?:e[+-]\d+)?|[^"\d-]+|-/g) ?? [];

/** The difference on purpose that makes `ours` of `js`, both a part of a line, or undefined. */
function explained(js, ours) {
	if (/^-?\d/.test(js) && /^-?\d/.test(ours)) return +ours - +js === 2 ** 32 ? "unsigned-bits" : undefined;
	if (!js.startsWith("\"") || !ours.startsWith("\"")) return undefined;
	if (js.replaceAll("undefined", "nil") === ours.replaceAll("undefined", "nil")) return "nil-as-text";
	const around = ours.split(/(?:table|function): 0x[0-9a-f]+/i);
	if (around.length === 1) return undefined;
	let at = 0;
	return around.every((part, i) => {
		const found = i === 0 ? (js.startsWith(part) ? 0 : -1) : js.indexOf(part, at);
		at = found + part.length;
		return found >= 0;
	}) ? "tables-as-text" : undefined;
}

/** `undefined` for the same line, the names that explain how it differs, or `null` when nothing does. */
function compared(js, ours) {
	if (plain(js) === ours) return undefined;
	const [a, b] = [partsOf(present(js)), partsOf(ours)];
	if (a.length !== b.length) return null;
	const found = a.flatMap((part, i) => (part === b[i] ? [] : [explained(part, b[i]) ?? null]));
	for (const [, keys] of js.matchAll(/\uE000 and ([^\uE001]*)\uE001/g)) found.push(/^\d/.test(keys) ? "no-holes" : "undefined-is-absent");
	return found.includes(null) ? null : found;
}

const kindOf = x => (x === undefined ? "nothing" : /^-?\d/.test(x) ? "a number" : x.startsWith("\"") ? "a text" : x.trim() || "nothing");

/** `{ passed, kind, js, ours }`: the names of what was passed over, and how the two part for good if they do. */
function verdict(js, ours) {
	if (ours === "endless") return { passed: [], kind: "Luau does not end", js: "", ours: "" };
	const passed = new Set();
	for (let i = 0; i < Math.max(js.lines.length, ours.lines.length); i++) {
		const [x, y] = [js.lines[i], ours.lines[i]];
		const found = x === undefined || y === undefined ? null : compared(x, y);
		if (found === undefined) continue;
		if (found !== null) {
			for (const name of found) passed.add(name);
			continue;
		}
		const at = { passed: [...passed], js: x === "error" ? `error: ${js.why}` : plain(x ?? "(nothing)"), ours: y === "error" ? `error: ${ours.why}` : y ?? "(nothing)" };
		if (y === "error") return { ...at, kind: `Luau stops: ${(ours.why ?? "").replace(/'[^']*'/g, "'…'").replace(/0x\w+/g, "0x…").slice(0, 100)}` };
		if (x === "error") return { ...at, kind: "only JavaScript stops" };
		if (x === undefined || y === undefined) return { ...at, kind: x === undefined ? "Luau does more" : "Luau does less" };
		const [a, b] = [partsOf(present(x)), partsOf(y)];
		if (a[0] !== b[0]) return { ...at, kind: "another call" };
		const j = a.findIndex((part, j) => compared(part, b[j] ?? "") === null);
		return { ...at, kind: `${kindOf(a[j])} in JavaScript, ${kindOf(b[j])} in Luau` };
	}
	return { passed: [...passed] };
}

/** What each program does: `{ none }`, `{ refused }`, or `{ code, js, ...verdict }`. */
function ask(texts) {
	const js = texts.map(text => runJs(ts, text));
	const made = run(texts);
	// What Luau cannot read is wrong whatever the program does.
	const unread = refusals(made.map(m => m.code ?? ""));
	const able = texts.map((_, i) => made[i].code !== undefined && typeof js[i] !== "string" && unread[i] === "");
	const ours = runLuau(made.filter((_, i) => able[i]).map(m => m.code));
	return texts.map((_, i) => {
		if (made[i].code === undefined) return { refused: made[i].refused ?? made[i].crash };
		if (unread[i] !== "") return { code: made[i].code, ran: js[i], passed: [], kind: `Luau cannot read it: ${unread[i].replace(/^line \d+: /, "")}`, js: "", ours: unread[i] };
		if (!able[i]) return { none: js[i] };
		return { code: made[i].code, ran: js[i], ...verdict(js[i], ours.shift()) };
	});
}

/** A smaller program that parts in the same way, and passes over nothing before that. */
function smaller(text, kind) {
	const fails = texts => ask(texts).map(r => r.kind === kind && r.passed.length === 0);
	const all = parse(text).statements.map(s => s.getFullText());
	const shared = all.filter(s => SHARED.test(s) && !/^\s*declare function stop\b/.test(s)).join("");
	const rest = all.filter(s => !SHARED.test(s) || /^\s*declare function stop\b/.test(s));
	// Whole runs of statements go first.
	for (let size = rest.length; size > 0; size >>= 1) {
		for (let i = 0; i < rest.length && Date.now() < until;) {
			const less = rest.toSpliced(i, size);
			if (less.length > 0 && fails([shared + less.join("")])[0]) rest.splice(0, rest.length, ...less);
			else i += size;
		}
	}
	let now = rest.join("");
	// Cuts bigger than the last that worked are left for a second pass.
	let most = Infinity;
	while (Date.now() < until) {
		const size = ([from, to, by]) => to - from - by.length;
		const tried = new Map(edits(ts, now).filter(x => size(x) <= most).map(x => [now.slice(0, x[0]) + x[2] + now.slice(x[1]), size(x)]));
		const cuts = [...tried.keys()];
		let found = false;
		for (let i = 0; i < cuts.length && !found && Date.now() < until; i += GROUP) {
			const group = cuts.slice(i, i + GROUP);
			const at = fails(group.map(cut => shared + cut)).indexOf(true);
			if (at < 0) continue;
			now = group[at];
			most = tried.get(now);
			found = true;
		}
		if (found) continue;
		if (most === Infinity) break;
		most = Infinity;
	}
	return shared + now.replace(/\n\s*\n+/g, "\n");
}

/** The name of what makes a small program part, or undefined for a new cause. */
function causeOf(text, { kind }) {
	const file = parse(own(text));
	const has = test => {
		const find = node => test(node) || ts.forEachChild(node, child => find(child) || undefined) === true;
		return find(file);
	};
	const K = ts.SyntaxKind;
	const operator = (...kinds) => has(node => ts.isBinaryExpression(node) && kinds.includes(node.operatorToken.kind));
	// Something that may be missing though its type does not say so.
	const missing = has(node => ts.isElementAccessExpression(node) || ts.isNonNullExpression(node) || ts.isArrayBindingPattern(node) || ts.isAsExpression(node));
	if (/^Luau stops: (attempt to (perform arithmetic|compare|concatenate)|invalid argument).*\bnil\b/.test(kind) && missing) return "no-nan-from-undefined";
	const writes = node => (ts.isPrefixUnaryExpression(node) || ts.isPostfixUnaryExpression(node)) && [K.PlusPlusToken, K.MinusMinusToken].includes(node.operator) ? node.operand
		: ts.isBinaryExpression(node) && node.operatorToken.kind > K.EqualsToken && node.operatorToken.kind <= K.LastCompoundAssignment ? node.left : undefined;
	const calls = node => ts.isCallExpression(node) || ts.forEachChild(node, child => calls(child) || undefined) === true;
	if (has(node => {
		const target = writes(node);
		return target !== undefined && ts.isParenthesizedExpression(target) && calls(target);
	})) return "target-twice";
	if (/^a number in JavaScript, a number/.test(kind)) {
		if (operator(K.PercentToken, K.PercentEqualsToken)) return "floored-remainder";
		const shifts = operator(K.LessThanLessThanToken, K.GreaterThanGreaterThanToken, K.GreaterThanGreaterThanGreaterThanToken, K.LessThanLessThanEqualsToken, K.GreaterThanGreaterThanEqualsToken, K.GreaterThanGreaterThanGreaterThanEqualsToken);
		const big = has(node => ts.isNumericLiteral(node) && Math.abs(+node.text) >= 2 ** 32);
		if (shifts || big) return "bit-range";
		if (operator(K.AmpersandToken, K.BarToken, K.CaretToken, K.AmpersandEqualsToken, K.BarEqualsToken, K.CaretEqualsToken) || has(node => ts.isPrefixUnaryExpression(node) && node.operator === K.TildeToken)) return "unsigned-bits";
	}
	if (has(node => ts.isTaggedTemplateExpression(node) && /[`}]\\n/.test(node.getText(file)))) return "tagged-line-break";
	// The value of a function, not a call of it, above the line that declares it.
	const below = new Map(file.statements.filter(ts.isFunctionDeclaration).map(f => [f.name?.text, f.pos]));
	const reads = node => ts.isIdentifier(node) && node.pos < (below.get(node.text) ?? -1) && !(ts.isCallExpression(node.parent) && node.parent.expression === node);
	if (/function.* in JavaScript/.test(kind) && has(reads)) return "function-read-above";
	// A loop over the characters of a text with a list or an object in it has as many turns as that has characters.
	const isTable = node => ts.isArrayLiteralExpression(node) || ts.isObjectLiteralExpression(node);
	if (kind === "another call" && has(node => ts.isForOfStatement(node) && ts.isTemplateExpression(node.expression) && node.expression.templateSpans.some(span => isTable(span.expression)))) return "tables-as-text";
	return undefined;
}

// ---- The programs ----

const kept = values.keep && fs.existsSync(values.keep) ? JSON.parse(fs.readFileSync(values.keep, "utf8")) : {};
const count = { programs: 0, same: 0, "same but for what is on purpose": 0, "cut behind a difference on purpose": 0, "otherwise": 0, refused: 0, "left out": 0 };
const stopped = { both: 0, braked: 0 };
const passed = new Map();
const differ = [];
function look(texts, called) {
	texts = texts.map(text => {
		if (runJs(ts, text) !== "endless") return text;
		stopped.braked++;
		return braked(text);
	});
	for (const [i, r] of ask(texts).entries()) {
		count.programs++;
		if (r.refused !== undefined) {
			count.refused++;
			console.log(`refused: ${called[i]}: ${r.refused.slice(0, 200)}`);
			continue;
		}
		if (r.none !== undefined) {
			count["left out"]++;
			continue;
		}
		for (const name of r.passed) passed.set(name, (passed.get(name) ?? 0) + 1);
		if (r.kind === undefined) {
			count[r.passed.length > 0 ? "same but for what is on purpose" : "same"]++;
			if (r.ran.why !== undefined) stopped.both++;
		} else if (r.passed.length > 0) count["cut behind a difference on purpose"]++;
		else {
			count.otherwise++;
			differ.push({ name: called[i], text: texts[i], kind: r.kind });
		}
	}
}
if (positionals.length > 0) {
	const { prelude } = program(1);
	look(positionals.map(f => prelude + fs.readFileSync(f, "utf8")), positionals);
} else {
	for (let n = 0; n < +values.count && Date.now() < until; n += GROUP) {
		const seeds = Array.from({ length: Math.min(GROUP, +values.count - n) }, (_, i) => +values.seed + n + i);
		look(settle(seeds.map(seed => program(seed, { size: +values.size, depth: +values.depth, there: +values.there, skip: values.skip }))), seeds.map(seed => `seed ${seed}`));
	}
}

let late = 0;
const causes = new Map();
for (const { name, text, kind } of differ) {
	if (!kept[name]) {
		if (Date.now() > until) {
			late++;
			continue;
		}
		const small = positionals.length > 0 ? text : smaller(text, kind);
		const [r] = ask([small]);
		kept[name] = { cause: causeOf(small, r), kind, small: own(small), js: r.js, ours: r.ours };
		if (values.stock) {
			const [theirs] = compile([small]);
			kept[name].stock = theirs.code === undefined ? "refuses it" : theirs.code === r.code ? "writes the same" : verdict(r.ran, runLuau([theirs.code])[0]).kind === undefined ? "does as JavaScript does" : "does otherwise too";
		}
		if (values.keep) fs.writeFileSync(values.keep, `${JSON.stringify(kept, null, "\t")}\n`);
	}
	const cause = kept[name].cause ?? `new: ${kind}`;
	causes.set(cause, [...(causes.get(cause) ?? []), name]);
}
for (const [cause, found] of [...causes].sort((x, y) => y[1].length - x[1].length)) {
	const sort = names.purpose.has(cause) ? "on purpose" : names.faults.has(cause) ? "a known fault" : "NEW";
	console.log(`\n==== ${found.length} ${cause} (${sort})`);
	// The smallest of a cause that has a name says enough. New ones are all shown.
	const shown = sort === "NEW" ? found : [...found].sort((x, y) => kept[x].small.length - kept[y].small.length).slice(0, 1);
	for (const name of shown) {
		const { small, js, ours, stock } = kept[name];
		console.log(`---- ${name}${stock ? `; stock ${stock}` : ""}\n${small}\n  JavaScript: ${js.slice(0, 200)}\n  Luau:       ${ours.slice(0, 200)}`);
	}
}
console.log(`\n${Object.entries(count).map(([what, n]) => `${n} ${what}`).join(", ")}`);
console.log(`${stopped.both} of the same stop with an error on both sides. ${stopped.braked} got a way out of their loops.`);
if (passed.size > 0) console.log(`passed over: ${[...passed].map(([name, n]) => `${name} in ${n} programs`).join(", ")}`);
if (late > 0) console.log(`time is up: ${late} that differ are not made small${values.keep ? ", ask again" : ""}`);
const fresh = [...causes.keys()].some(cause => !names.purpose.has(cause) && !names.faults.has(cause));
process.exitCode = late > 0 ? 9 : fresh ? 1 : 0;
