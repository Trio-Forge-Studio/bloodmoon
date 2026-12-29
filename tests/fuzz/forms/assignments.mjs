// Every operator that writes, on everything that can be written to, everywhere it may stand.

const HEAD = "declare function use(...xs: unknown[]): any; declare const c: boolean; declare let n: number; declare const xs: number[]; declare const k: string; interface O { a: number; b?: number; s: string; o: O; f(): O; \"a b\": number; [i: `k${string}`]: number } declare const o: O; declare function get(): O; declare function at(): number; declare const m: Record<string, number>; declare const t2: [number, string]; declare const vec: { X: number }; declare const part: Part; declare function pair(): LuaTuple<[number, string]>;";

/** A name for the target, what declares it and the target; `|` splits off a function around the place. */
const TARGETS = {
	"a variable": ["let v = 1;", "v"], "a variable of a closure": ["let v = 1; use(() => v);", "v"], "a variable without a value": ["let v: number = undefined!;", "v"], "an exported variable": ["export let v = 1;", "v"], "a variable exported in a list": ["let v = 1; export { v, v as w };", "v"], "a variable exported as default": ["let v = 1; export { v as default };", "v"],
	"a variable of a namespace": ["namespace N { export let v = 1; use(v); }", "N.v"], "a variable of an exported namespace": ["export namespace N { export let v = 1; }", "N.v"],
	"a property": ["", "o.a"], "a property of a property": ["", "o.o.a"], "a property of a call": ["", "get().a"], "a property of a call of a call": ["", "get().f().a"], "a property by text": ["", "o[\"a\"]"], "a property by text that is no name": ["", "o[\"a b\"]"], "a property by a name": ["", "m[k]"], "a property by a call": ["", "m[use()]"], "a property by a step": ["", "m[`k${n++}`]"], "a property that may be nothing": ["", "o.b!"],
	"an element": ["", "xs[0]"], "an element by a name": ["", "xs[n]"], "an element by a step": ["", "xs[n++]"], "an element by a call": ["", "xs[at()]"], "an element by a sum": ["", "xs[n + 1]"], "an element of a call": ["", "(use() as number[])[at()]"], "an element of an element": ["const ys = [xs];", "ys[0][n]"], "an element of a tuple": ["", "t2[0]"], "an element of the length": ["", "xs[xs.size()]"],
	"in parentheses": ["let v = 1;", "(v)"], "a property in parentheses": ["", "(o.a)"], "with a type": ["let v = 1;", "(v as number)"], "with !": ["let v: number | undefined = 1;", "v!"], "a property with a type": ["", "(o.a as number)"], "a property of a value with a type": ["", "(o as O).a"], "a property of an instance": ["", "part.Transparency"],
	"this": ["", "this.p", "class C { p = 1; g() { $ } } use(C);"], "this by an index": ["", "this[\"p\"]", "class C { p = 1; g() { $ } } use(C);"], "a #private": ["", "this.#p", "class C { #p = 1; g() { $ } } use(C);"], "a static": ["class S { static p = 1; }", "S.p"], "this in a static method": ["", "this.p", "class C { static p = 1; static g() { $ } } use(C);"], "super": ["class B { p = 1; static q = 1; }", "super.q", "class C extends B { static g() { $ } } use(C);"], "a parameter": ["", "p", "function f(p: number) { $ } use(f);"], "a parameter with a default": ["", "p", "function f(p = 1) { $ } use(f);"], "a variable of a loop": ["", "i", "for (let i = 0; i < 9; i++) { $ }"], "a variable of a loop in a closure": ["", "i", "for (let i = 0; i < 9; i++) { use(() => i); $ }"], "a variable of a for of": ["", "x", "for (let x of xs) { $ }"], "a caught error": ["", "e", "try { use(1); } catch (e: any) { $ }"],
	"a constant of an enum": ["enum E { A }", "(E as unknown as { A: number }).A"],
};
const OPERATORS = {
	"= a number": "T = 2", "= a call": "T = at()", "= a step": "T = n++", "= itself": "T = T", "= a conditional": "T = c ? 1 : n++", "= another assignment": "T = n = 3", "= a tuple in part": "T = pair()[0]", "= a value or": "T = o.b ?? n++",
	"+=": "T += 2", "+= a step": "T += n++", "+= a sum": "T += n + 1", "-=": "T -= 2", "-= a sum": "T -= n - 1", "*=": "T *= 2", "*= a sum": "T *= n + 1", "/=": "T /= 2", "%=": "T %= 2", "**=": "T **= 2", "&=": "T &= 2", "|=": "T |= 2", "^=": "T ^= 2", "<<=": "T <<= 2", ">>=": "T >>= 2", ">>>=": "T >>>= 2", "&= a step": "T &= n++",
	"&&=": "T &&= 2", "||=": "T ||= 2", "??=": "T ??= 2", "&&= a step": "T &&= n++", "||= a step": "T ||= n++", "??= a step": "T ??= n++",
	"++ after": "T++", "++ before": "++T", "-- after": "T--", "-- before": "--T",
};
const PLACES = {
	"statement": "$;", "statement in parentheses": "($);", "const": "const r = $; use(r);", "let": "let r = $; use(r);", "assigned": "let r; r = $; use(r);", "argument": "use($);", "argument after another": "use(n, $);", "argument before a step": "use($, n++);", "argument twice": "use($, $);", "void": "void ($);", "void, kept": "use(void ($));", "comma": "use(1), $, use(2);", "the last of a comma": "use((use(1), $));",
	"if": "if ($) use(1);", "else if": "if (c) use(1); else if ($) use(2);", "not": "if (!($)) use(1);", "while": "while ($) { use(1); }", "do": "do { use(1); } while ($);", "the condition of a for": "for (; $; ) { use(1); }", "the step of a for": "for (; c; $) { use(1); }", "the start of a for": "for ($; c; ) { use(1); }", "both of a comma in a for": "for (; c; $, n++) { use(1); }",
	"conditional": "use(c ? $ : 0);", "conditional, statement": "c ? $ : use(1);", "the test of a conditional": "use($ ? 1 : 2);", "after &&": "use(c && $);", "after &&, statement": "c && $;", "after ||, statement": "c || $;", "after ??": "use(o.b ?? ($));", "after ??, statement": "o.b ?? ($);", "before ||": "use(($) || 1);",
	"sum": "use(($) + 1);", "sum after": "use(n + ($));", "comparison": "use(($) > n);", "template": "use(`${$}`);", "array": "use([$, n]);", "array after": "use([n, $]);", "object": "use({ a: $, b: n });", "object after": "use({ a: n, b: $ });", "index": "use(xs[$]);", "called on": "use(($).idiv(2));", "spread": "use(...[$]);", "typeOf": "typeOf($);",
	"arrow": "use(() => $);", "arrow, void": "const g: () => void = () => $; use(g);", "callback of forEach": "xs.forEach(() => $);", "callback of map": "use(xs.map(() => $));", "default": "function g(q = $) { return q; } use(g);", "field": "class D { q: unknown; constructor() { this.q = $; } } use(D);", "return": "use(() => { return $; });", "switch": "switch ($) { case 1: use(1); }", "case": "switch (n) { case 0: use(0); break; case $: use(1); }", "in a case": "switch (n) { case 0: $; break; default: $; }", "throw": "use(() => { throw $; });", "for of": "for (const q of [$]) use(q);", "if without a block": "if (c) $; else $;", "in a try": "try { $; } catch { $; }", "block": "{ $; }", "twice": "$; $;", "with a type": "use(($) as unknown);", "with !": "use(($)!);", "destructured": "const { q } = { q: $ }; use(q);",
};
const FEW_TARGETS = ["a variable", "an exported variable", "a property", "an element by a step", "a property of a call", "this", "a property that may be nothing"];
const FEW_OPERATORS = ["= a number", "= a step", "+= a step", "&=", "??= a step", "&&=", "++ after", "++ before"];

export function* cases() {
	const make = ([before, target, around = "$"], operator, place) => {
		const code = place.replaceAll(/\$(?!\{)/g, () => operator.replaceAll("T", () => target));
		return `${HEAD}\n${before} ${around.replace("$", () => code)} export {};`;
	};
	for (const [t, target] of Object.entries(TARGETS)) for (const [o, operator] of Object.entries(OPERATORS)) for (const [p, place] of Object.entries(PLACES)) {
		// Each two of the three together; all three only for a few.
		const few = [FEW_TARGETS.includes(t), FEW_OPERATORS.includes(o), ["statement", "const"].includes(p)];
		if (few.filter(x => x).length < 1 || (!few[2] && !few[0] && !few[1])) continue;
		if (!few[2] && !(few[0] && few[1]) && !(few[0] && t === "a variable") && !(few[1] && o === "++ after") && !(few[1] && o === "= a step")) continue;
		yield [`${t}, ${o}; ${p}`, make(target, operator, place)];
	}
	// Text, and values of other types.
	for (const [what, before, target, value] of [["text", "let v = \"a\";", "v", "\"b\""], ["text of a property", "", "o.s", "`${n++}`"], ["text and a number", "let v = \"a\";", "v", "n"], ["text of an element", "const ss = [\"a\"];", "ss[n++]", "k"], ["any", "declare let v: any;", "v", "1"], ["a boolean", "let v = true;", "v", "c"], ["a table", "let v: O | undefined = o;", "v", "get()"], ["a number or nothing", "let v: number | undefined;", "v", "n++"], ["text or nothing", "let v: string | undefined;", "v", "k"]])
		for (const op of ["=", "+=", "??=", "||=", "&&="]) for (const [p, place] of Object.entries(PLACES)) yield [`${what}, ${op}; ${p}`, make([before, target], `T ${op} ${value}`, place)];
}
