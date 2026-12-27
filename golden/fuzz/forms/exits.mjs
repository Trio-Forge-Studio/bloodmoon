// Every way out of a piece of code, through everything it may stand in, two deep.

const HEAD = "declare function use(...xs: unknown[]): any; declare const c: boolean; declare let n: number; declare const xs: number[]; declare const os: number[][]; declare const m: Map<string, number>; declare const st: Set<number>; declare const text: string; declare function gen(): Generator<number>; declare function it(): IterableFunction<LuaTuple<[number, string]>>; declare function pair(): LuaTuple<[number, string]>; declare const pn: Promise<number>;";

/** `$` is what stands in it. */
const AROUND = {
	"while": "while (c) { $ }", "while true": "while (true) { $ }", "while with a step": "while (n++ < 3) { $ }", "do": "do { $ } while (c);", "do with a step": "do { $ } while (n++ < 3);", "do false": "do { $ } while (false);", "for": "for (let i = 0; i < 3; i++) { $ }", "for, down": "for (let i = 3; i >= 0; i--) { $ }", "for with a closure": "for (let i = 0; i < 3; i++) { use(() => i); $ }", "for that writes": "for (let i = 0; i < 3; i++) { i += 1; $ }", "for of steps": "for (let i = n++; i < n++; i += n++) { $ }", "for ever": "for (;;) { $ }", "for without a step": "for (let i = 0; i < 3;) { i++; $ }", "for with two": "for (let i = 0, j = 1; i < j; i++, j--) { $ }",
	"for of": "for (const x of xs) { $ }", "for of a pattern": "for (const [x] of os) { $ }", "for of a Map": "for (const [k, v] of m) { $ }", "for of a Set": "for (const x of st) { $ }", "for of text": "for (const x of text) { $ }", "for of a generator": "for (const x of gen()) { $ }", "for of a function": "for (const [x, y] of it()) { $ }", "for of a range": "for (const x of $range(1, 3)) { $ }", "for of a let": "for (let x of xs) { x++; $ }", "for of an outer name": "let o1; for (o1 of xs) { $ }",
	"if": "if (c) { $ }", "else": "if (c) { use(1); } else { $ }", "else if": "if (c) { use(1); } else if (n > 1) { $ } else { use(2); }", "else if with a step": "if (c) { use(1); } else if (n++ > 1) { $ }", "if without a block": "if (c) $", "block": "{ $ }", "label": "a1: { $ }",
	"case": "switch (n) { case 1: $ case 2: use(2); break; default: use(3); }", "case in a block": "switch (n) { case 1: { $ } case 2: use(2); }", "last case": "switch (n) { case 1: use(1); break; case 2: $ }", "default": "switch (n) { case 1: use(1); break; default: $ }", "case after another": "switch (n) { case 1: use(1); case 2: $ }", "case of two": "switch (n) { case 1: case 2: $ break; case n++: use(1); }", "default first": "switch (n) { default: $ case 1: use(1); }",
	"try": "try { $ } catch (e) { use(e); }", "try with finally": "try { $ } finally { use(1); }", "try with both": "try { $ } catch { use(1); } finally { use(2); }", "catch": "try { use(1); } catch (e) { $ }", "catch with finally": "try { use(1); } catch { $ } finally { use(2); }", "finally": "try { use(1); } finally { $ }", "finally after catch": "try { use(1); } catch { use(2); } finally { $ }",
	"labelled while": "L1: while (c) { $ }", "labelled do": "L1: do { $ } while (c);", "labelled for": "L1: for (let i = 0; i < 3; i++) { $ }", "labelled for of": "L1: for (const x of xs) { $ }", "labelled for of a range": "L1: for (const x of $range(1, 3)) { $ }",
};
const EXITS = {
	"nothing": "use(0);", "break": "break;", "continue": "continue;", "return": "return;", "return a value": "return n;", "return a step": "return n++;", "return a tuple": "return $tuple(1, \"a\");", "return a tuple passed on": "return pair();", "return a tuple in a conditional": "return c ? pair() : $tuple(1, \"a\");", "return undefined": "return undefined;", "return a call": "return use(1);", "throw": "throw n;", "break L1": "break L1;", "continue L1": "continue L1;",
	"break in an if": "if (n > 2) break; use(0);", "continue in an if": "if (n > 2) continue; use(0);", "return in an if": "if (n > 2) return 1; use(0);", "return a tuple in an if": "if (n > 2) return pair(); use(0);", "break and continue": "if (n > 2) break; if (n > 1) continue; use(0);", "return, break and continue": "if (n > 2) break; if (n > 1) continue; if (n > 0) return 5; use(0);", "break after steps": "use(n++); break;", "code after break": "break; use(1);",
};
const AWAITS = { "await": "await pn;", "return await": "return await pn;", "return of an await in a condition": "if (await pn) return 1; use(0);" };
const YIELDS = { "yield": "yield 1;", "return in a generator": "if (c) return 1; yield 2;", "yield *": "yield* gen();" };

const FUNCTIONS = {
	"": "function f() { $ } use(f);", "arrow": "use(() => { $ });", "method": "class C { g() { $ } } use(C);", "method of an object": "use({ g() { $ } });", "constructor": "class C { constructor() { $ } } use(C);", "with code after": "function f() { $ use(9); return 8; } use(f);",
	"async": "async function f() { $ } use(f);", "async method": "class C { async g() { $ } } use(C);", "generator": "function* f() { yield 0; $ } use(f);", "generator method": "class C { *g() { yield 0; $ } } use(C);", "the module": "$ export {};", "a namespace": "namespace N { export const z = 1; $ } use(N);",
};
/** Those that are tried two and three deep. */
const DEEP = ["break", "continue", "return", "return a step", "return a tuple", "return undefined", "break L1", "continue L1", "return, break and continue"];
const isLoop = name => /\b(while|do|for)\b/.test(name);

export function* cases() {
	const put = (outer, inner) => outer.replace("$", () => inner);
	// What cannot be there is refused by TypeScript in a word; one case of it is enough.
	const fits = (names, exit) => {
		if (/L1/.test(exit)) return names.some(n => n.startsWith("labelled"));
		if (/continue/.test(exit)) return names.some(isLoop);
		if (/break/.test(exit)) return names.some(n => isLoop(n) || /case|default/.test(n));
		return true;
	};
	const twice = (a, b) => a.startsWith("labelled") && b.startsWith("labelled");
	for (const [name, around] of Object.entries(AROUND)) {
		for (const [exit, code] of Object.entries(EXITS)) {
			if (!fits([name], exit)) continue;
			for (const [where, f] of Object.entries(FUNCTIONS)) {
				if (/module|namespace/.test(where) && /return/.test(exit)) continue;
				if (where === "constructor" && /return (a|undefined|in)|return, /.test(exit)) continue;
				yield [`${exit}; in ${name}${where && `; ${where}`}`, `${HEAD}\n${put(f, put(around, code))}`];
			}
		}
		for (const [exit, code] of Object.entries(AWAITS)) for (const where of ["async", "async method"]) yield [`${exit}; in ${name}; ${where}`, `${HEAD}\n${put(FUNCTIONS[where], put(around, code))}`];
		for (const [exit, code] of Object.entries(YIELDS)) for (const where of ["generator", "generator method"]) yield [`${exit}; in ${name}; ${where}`, `${HEAD}\n${put(FUNCTIONS[where], put(around, code))}`];
		for (const [name2, around2] of Object.entries(AROUND)) {
			if (twice(name, name2)) continue;
			for (const [exit, code] of DEEP.map(e => [e, EXITS[e]])) {
				if (!fits([name, name2], exit)) continue;
				yield [`${exit}; in ${name2}, in ${name}`, `${HEAD}\n${put(FUNCTIONS[""], put(around, put(around2, code)))}`];
			}
		}
	}
	// Three deep, where `try` and `switch` meet a loop.
	const deep = ["while", "for", "for of", "labelled for of", "labelled while"];
	const middle = ["case", "last case", "try", "try with finally", "catch", "finally", "if", "block"];
	for (const a of deep) for (const b of middle) for (const d of middle) for (const [exit, code] of DEEP.map(e => [e, EXITS[e]])) {
		if (!fits([a, b, d], exit)) continue;
		yield [`${exit}; in ${d}, in ${b}, in ${a}`, `${HEAD}\n${put(FUNCTIONS[""], put(AROUND[a], `${put(AROUND[b], put(AROUND[d], code))} use(7);`))}`];
	}
	for (const b of middle) for (const e of deep) for (const d of middle) for (const [exit, code] of DEEP.map(e => [e, EXITS[e]])) {
		if (!/try|catch|finally/.test(b) || !/try|catch|finally/.test(d) || !fits([b, e, d], exit)) continue;
		yield [`${exit}; in ${d}, in ${e}, in ${b}`, `${HEAD}\n${put(FUNCTIONS[""], put(AROUND[b], put(AROUND[e], `${put(AROUND[d], code)} use(7);`)))}`];
	}
}
