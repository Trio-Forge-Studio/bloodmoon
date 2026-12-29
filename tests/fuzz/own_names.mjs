// node tests/fuzz/own_names.mjs [--every] [--only TEXT]
// Programs that use the names Bloodmoon gives its own variables, `_exp` or `_result`, as names of their own.
// Each form below makes it declare some. Each holder puts a name of the program around a form, or beside it. The names that come
// are read from the Luau itself, and then the program is given each of them. What it does must stay the same as with a
// name that nobody else has: JavaScript is not asked, since a name changes nothing there.
// Exits with 1 when one does otherwise. `--every` shows each program, and not only the first of its form and name.
//
// The binary is `$BLOODMOON`, or `bloodmoon.exe` at the top of the checkout.
import { parseArgs } from "node:util";
import { program } from "./gen.mjs";
import { run } from "./bloodmoon.mjs";
import { runLuau } from "./sides.mjs";

const { values } = parseArgs({ options: { every: { type: "boolean", default: false }, only: { type: "string", default: "" } } });

/** Values that read `v`, a number, beside or behind what needs a variable of ours. */
const VALUES = {
	"??": v => `mn() ?? ${v}`,
	"|| and &&": v => `(mn() || ${v}) && ${v}`,
	"a condition": v => `(fb() ? mn() : ${v}) ?? ${v}`,
	"?. to a method": v => `fo().o?.m(${v})`,
	"?.()": v => `fo().g?.(${v})`,
	"?.[]": v => `ma()?.[${v}]`,
	"a chain": v => `mo()?.o?.xs.map(x => x + ${v}).size() ?? ${v}`,
	"a spread in a list": v => `[...fa(), ${v}, ...fa()]`,
	"a spread in an object": v => `{ ...fk(), n: ${v}, ...{ s: "a" } }`,
	"a spread in a call": v => `fn(...fa(), ${v})`,
	map: v => `fa().map((x, i) => x + i + ${v})`,
	filter: v => `fa().filter(x => x < ${v})`,
	mapFiltered: v => `fa().mapFiltered(x => (x < ${v} ? x : undefined))`,
	reduce: v => `fa().reduce((sum, x) => sum + x + ${v}, ${v})`,
	find: v => `fa().find(x => x === ${v}) ?? ${v}`,
	findIndex: v => `fa().findIndex(x => x === ${v})`,
	"some and every": v => `fa().some(x => x === ${v}) || fa().every(x => x === ${v})`,
	sort: v => `fa().sort((a, b) => a + ${v} < b + ${v})`,
	push: v => `fa().push(${v}, ${v})`,
	pop: v => `(fa().pop() ?? ${v}) + ${v}`,
	unorderedRemove: v => `fa().unorderedRemove(${v} - 7) ?? ${v}`,
	"indexOf and includes": v => `fa().includes(${v}) ? 1 : fa().indexOf(${v})`,
	"a map": v => `fmap().set("k", ${v}).size() + ${v}`,
	"a set": v => `fset().add(${v}).size() + ${v}`,
	"a new map": v => `new Map([["a", ${v}], ...[["b", ${v}] as [string, number]]]).get("b")`,
	"a new set": v => `new Set([...fa(), ${v}]).size()`,
	"map.delete": v => `fmap().delete("a") ? ${v} : ${v} + 1`,
	"++ behind": v => `fo().n++ + ${v}`,
	"++ in front": v => `++fo().n + ${v}`,
	"+=": v => `(fo().n += ${v}) + ${v}`,
	"??=": v => `(fo().z ??= ${v}) + ${v}`,
	"||=": v => `(fo().n ||= ${v}) + ${v}`,
	"an assignment": v => `(fa()[fn()] = ${v}) + ${v}`,
	"a place": v => `fa()[fn() + ${v}] ?? ${v}`,
	"a tagged template": v => `tg\`a\${${v}}b\${fn()}\``,
	"a template": v => `\`\${${v}}\${mn() ?? ${v}}\``,
	"a comma": v => `(fn(), fo().n++, ${v})`,
	"a class": v => `new (class { x = ${v}; get() { return this.x + ${v}; } })().get()`,
	"a class that extends": v => `new (class extends (class { x = ${v} }) { y = ${v} })().y`,
	"a parameter with a value": v => `((a = ${v}, b: number = mn() ?? ${v}) => a + b)()`,
	"a parameter taken apart": v => `(({ n: a = ${v} }: { n?: number }, [b = ${v}]: number[]) => a + b)({}, [])`,
	"a tuple": v => `(ft()[0] as number) + ${v}`,
	"a comparison in order": v => `[fn(), ${v}, fo().n++, ${v}]`,
	"an object in order": v => `{ a: fn(), b: ${v}, [fs()]: fo().n++, c: ${v} }`,
	void: v => `(void fn(), ${v})`,
	"bits": v => `(fo().n <<= 1) | ${v}`,
	switch: v => `(() => { switch (fn()) { case ${v}: return 1; case mn() ?? ${v}: return ${v}; default: return ${v} + 1; } })()`,
	"a switch that falls": v => `(() => { let s = 0; switch (${v}) { case 7: s += ${v}; case fn(): s += ${v}; break; default: s = -1; } return s; })()`,
	try: v => `(() => { try { if (fb()) return ${v}; fn(); } catch (e) { return ${v} + 1; } finally { fn(${v}); } return ${v} + 2; })()`,
	"a try in a loop": v => `(() => { for (const x of [1, 2]) { try { if (x === 1) continue; break; } finally { fn(${v}); } } return ${v}; })()`,
	"a loop with closures": v => `(() => { const l = new Array<() => number>(); for (let i = 0; i < 2; i++) { if (i > 5) i++; l.push(() => i + ${v}); } return l.map(f => f()); })()`,
	"a loop over a map": v => `(() => { let s = 0; for (const [k, x] of fmap()) s += x + ${v}; return s; })()`,
	"a loop over a set": v => `(() => { let s = 0; for (const x of fset()) s += x + ${v}; return s; })()`,
	"a loop over a list": v => `(() => { let s = 0; for (const [i, x] of ipairs(fa())) s += i * x + ${v}; return s; })()`,
	"a loop over parts": v => `(() => { let s = 0; for (const { n, o: { n: m } = { n: ${v} } } of fos()) s += n + m + ${v}; return s; })()`,
	"a while that asks": v => `(() => { let n = 0; while ((mn() ?? ${v}) !== undefined && n++ < 2) fn(${v}); return ${v}; })()`,
	"a do that goes on": v => `(() => { let n = 0; do { if (n === 1) continue; fn(${v}); } while (n++ < (mn() ?? 2)); return ${v}; })()`,
	"a generator": v => `(() => { let s = 0; for (const x of (function* () { yield ${v}; yield* [1, ${v}]; })()) s += x; return s; })()`,
	"taken apart": v => `(() => { const { n: a, o: { n: b = ${v} } = { n: ${v} }, ...rest } = fo(); return a + b + ${v}; })()`,
	"a list taken apart": v => `(() => { const [a = ${v}, , ...rest] = fa(); return [a, rest, ${v}]; })()`,
	"assigned apart": v => `(() => { let a = 0, b = 0; [a, b] = [b + ${v}, a + 1]; ({ n: a } = fo()); return a + b + ${v}; })()`,
	"an if with work": v => `(() => { if (fb()) return ${v}; else if ((mn() ?? ${v}) > 1) return ${v} + 1; return ${v} + 2; })()`,
};
/** Statements of one line that need no `use`: they stand as a body without braces. */
const STATEMENTS = {
	"a place <<=": v => `[3][0] <<= 1 + ${v};`,
	"a place +=": v => `fa()[fn()] += ${v};`,
	"a place ??=": v => `fo().xs[fn()] ??= ${v};`,
	"a field ++": v => `fo().n++, use(${v});`,
	"forEach": v => `fa().forEach((x, i) => use(x, i, ${v}));`,
	"an if": v => `if (mn() ?? ${v}) use(${v}); else use(${v} + 1);`,
	"a switch": v => `switch (fn()) { case ${v}: use(1); case 1: use(${v}); break; default: use(${v}); }`,
	"apart": v => `{ const { n, xs: [a = ${v}] } = fo(); use(n, a, ${v}); }`,
};

/** Where the program has its name `n` around a statement `body`, which reads it as `v`. */
const HOLDERS = {
	"a const": (n, body) => `{ const ${n} = 7; ${body(n)} use(${n}); }`,
	"a let that is closed over": (n, body) => `{ let ${n} = 6; const get = () => ${n}; ${n}++; ${body(n)} use(get(), ${n}); }`,
	"for of": (n, body) => `for (const ${n} of [7]) ${body(n)}`,
	"for of, apart": (n, body) => `for (const [${n}] of [[7]]) ${body(n)}`,
	"for of a map": (n, body) => `for (const [, ${n}] of new Map([["a", 7]])) ${body(n)}`,
	for: (n, body) => `for (let ${n} = 7; ${n} < 8; ${n}++) ${body(n)}`,
	"a parameter": (n, body) => `((${n}: number) => { ${body(n)} use(${n}); })(7);`,
	"a parameter with a value": (n, body) => `((${n} = 7) => { ${body(n)} use(${n}); })();`,
	"a rest": (n, body) => `((...${n}: number[]) => { ${body(`${n}[0]`)} use(${n}); })(7);`,
	apart: (n, body) => `{ const { a: ${n} } = { a: 7 }; ${body(n)} use(${n}); }`,
	"a function": (n, body) => `{ function ${n}() { return 7; } ${body(`${n}()`)} use(${n}()); }`,
	"a function at the top": (n, body) => `function ${n}() { return 7; } ${body(`${n}()`)} use(${n}());`,
	"a function above, in one": (n, body) => `(() => { function ${n}() { return 7; } ${body(`${n}()`)} use(${n}()); })();`,
	"a class": (n, body) => `{ class ${n} { static v = 7; } ${body(`${n}.v`)} use(${n}.v); }`,
	"an enum": (n, body) => `{ enum ${n} { V = 7 } const at = (e: ${n}): number => e; ${body(`at(${n}.V)`)} }`,
	"a namespace": (n, body) => `namespace Space { export const ${n} = 7; ${body(n)} use(${n}); }`,
	"below it": (n, body) => `{ const later = () => { ${body(n)} }; const ${n} = 7; later(); use(${n}); }`,
	"a catch": (n, body) => `try { throw 7; } catch (${n}) { ${body(`(typeIs(${n}, "number") ? 7 : 7)`)} use(${n} !== undefined); }`,
	"an export": (n, body) => `export let ${n} = 7; ${body(n)} use(${n});`,
	// With the name that would come next beside it.
	"with the next": (n, body) => `{ const ${n} = 7, ${n}_1 = 8; ${body(n)} use(${n}, ${n}_1); }`,
};
// What nothing of ours is called.
const NEUTRAL = "owned";

const { prelude } = program(1);
const forms = [...Object.entries(VALUES).map(([name, f]) => [name, v => `use(${f(v)});`]), ...Object.entries(STATEMENTS)];
const cases = forms.flatMap(([form, f]) => Object.entries(HOLDERS).map(([holder, h]) => ({ called: `${form}, in ${holder}`, form, of: name => prelude + h(name, f) + "\n" })))
	.filter(c => c.called.includes(values.only));
const plain = run(cases.map(c => c.of(NEUTRAL)));

const named = [];
let refused = 0;
for (const [i, c] of cases.entries()) {
	if (plain[i].code === undefined) {
		refused++;
		console.log(`refused with a neutral name: ${c.called}: ${(plain[i].refused ?? plain[i].crash).split("\n")[0].slice(0, 200)}`);
		continue;
	}
	const ours = new Set(plain[i].code.match(/\b_\w*[A-Za-z]\w*\b/g));
	for (const name of ours) named.push({ i, name, text: c.of(name) });
}
const made = run(named.map(n => n.text));
const all = runLuau([...plain.map(p => p.code ?? ""), ...made.map(m => m.code ?? "")]);
/** What a program did, with the name in it made neutral again. */
const did = (r, name) => (typeof r === "string" ? r : JSON.stringify([r.lines, r.why])).replaceAll(new RegExp(`\\b${name}(?=_1\\b|\\b)`, "g"), NEUTRAL).replace(/0x[0-9a-f]+/gi, "0x");

const wrong = [];
for (const [k, { i, name, text }] of named.entries()) {
	const before = did(all[i], NEUTRAL);
	const after = made[k].code === undefined ? `refused: ${(made[k].refused ?? made[k].crash).split("\n")[0]}` : did(all[plain.length + k], name);
	if (before !== after) wrong.push({ ...cases[i], name, text: text.slice(prelude.length).trim(), before, after });
}
const seen = new Set();
for (const w of wrong) {
	const key = `${w.form} ${w.name}`;
	if (!values.every && seen.has(key)) continue;
	seen.add(key);
	console.log(`${w.called}, named ${w.name}\n  ${w.text}\n  neutral: ${w.before.slice(0, 200)}\n  named:   ${w.after.slice(0, 200)}`);
}
const names = new Set(named.map(n => n.name));
console.log(`${named.length} programs of ${forms.length} forms in ${Object.keys(HOLDERS).length} holders, with ${names.size} names of ours: ${[...names].sort().join(" ")}`);
console.log(`${wrong.length} do otherwise than with a neutral name, ${refused} refused with a neutral name`);
process.exitCode = wrong.length > 0 ? 1 : 0;
