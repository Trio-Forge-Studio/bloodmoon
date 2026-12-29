// Every kind of value in every kind of place, for `matrix.mjs`.
import { PRELUDE } from "./gen.mjs";

/** What every use can name: a parameter each, so that all of them can be written to. */
export const PARAMS = "x: number, s: string, b: boolean, o: O, q: O | undefined, xs: number[], u: unknown";

export const VALUES = [
	// Numbers.
	"1", "-1", "0", "1e3", "x", "x++", "--x", "x = 2", "x += 1", "x ||= 2", "-x", "~x", "x + 1", "x + x++", "x ** 2", "x & 1", "x << 1", "x * (x + 1)", "x % 2 + 1", "fn()", "fn(x++)", "(x++, x)", "x as number", "x!",
	"xs[0]", "xs[x]", "xs[x++]", "xs[0]++", "xs[x] = 3", "xs.size()", "xs.pop()", "xs.push(1)", "xs.push(1, x)", "xs.shift()", "xs.unshift(1)", "xs.insert(0, x)", "xs.remove(0)", "xs.unorderedRemove(x)", "xs.indexOf(1)", "xs.findIndex(v => v > x)", "xs.reduce((p, c) => p + c)", "math.max(x, 1)", "math.floor(x)", "x.idiv(2)", "tonumber(s)", "$range(1, x)",
	"o.n", "o.n++", "++o.n", "o.n = 2", "o.n += x", "o.z ??= 1", "o.m(1)", "o.f(x)", "o[\"m\"](1)", "q?.n", "q?.m(1)", "q?.f(x)", "q?.k?.(1)", "o.k?.(x)", "q!.n", "q?.xs[x]", "q?.o?.o?.n", "b ? 1 : 2", "b ? fn() : x++", "q ? q.n : 0", "E.B", "en()", "Enum.KeyCode.A.Value",
	// Text.
	"\"a\"", "''", "s", "`a${x}`", "`a`", "`${x++}${s}`", "s + x", "x + s + x", "s += \"a\"", "s.upper()", "s.sub(1, x)", "s.size()", "s.split(\",\")", "typeOf(u)", "tostring(x)", "E[x]", "xs.join()", "s || \"b\"",
	// Truth.
	"true", "!b", "!x", "!q", "!!s", "b = false", "b && x > 1", "x === 1", "x !== x++", "x < 2 || b", "\"n\" in o", "typeIs(u, \"number\")", "classIs(got<Instance>(), \"Part\")", "u instanceof Base", "delete o.s", "xs.isEmpty()", "xs.includes(x)", "xs.some(v => v > x)", "fset().has(1)", "fmap().delete(s)",
	// Nothing, or something that may be.
	"undefined", "use()", "void x", "void use()", "xs.clear()", "xs.forEach(v => use(v))", "o.o", "q", "mn()", "ms()", "mn() ?? 2", "mn() || s", "mb() && 1", "x && s", "b || x", "q && q.n", "s && x++", "x ?? 1", "fmap().get(s)", "xs.find(v => v > 1)", "assert(q)", "error(\"no\")",
	// Tables.
	"[]", "[1, x++]", "[x, fn()]", "[...xs]", "[...xs, 1]", "[...s]", "[...fset()]", "[[x]]", "{}", "{ a: x }", "{ a: x++, b: x }", "{ x, s }", "{ [s]: x++ }", "{ ...o }", "{ ...q, a: 1 }", "{ m() { return 1; } }", "{ f: () => x }", "o", "o.o ?? o", "xs", "xs.map(v => v + x)", "xs.map((v, i) => [v, i])", "xs.filter(v => v > x)", "xs.sort()", "xs.sort((p, r) => p > r)",
	"new Array<number>()", "new Array<number>(3, x)", "new Map([[1, x++]])", "new Map<string, number>()", "new Set([x, fn()])", "new Set(xs)", "fmap()", "fmap().set(s, x)", "fset().add(x).add(1)", "[...fmap()]", "fmap().size()",
	// The engine's.
	"new Vector3(1, x, 3)", "new Vector3().X", "new Vector3().add(new Vector3(x))", "got<Vector3>().mul(x++)", "new Instance(\"Part\")", "game.Workspace", "got<Instance>().FindFirstChild(s)", "got<Instance>().GetChildren()", "Enum.KeyCode.A", "got<Instance | undefined>()?.Name",
	// Functions and classes.
	"() => x", "(p: number) => p + x", "() => x++", "() => {}", "() => ({ x })", "function () { return x; }", "function self(): unknown { return self; }", "function* () { yield x; }", "async () => x", "(p = x) => p", "({ n }: O) => n", "(...p: number[]) => p", "o.f", "o.g", "fn", "o.m", "q?.f", "(() => x)()", "(() => {})()", "((p: number) => p)(x++)", "print", "math.floor", "Base", "class {}", "class Own { n = x; }", "class extends Base { m() { return super.m(); } }", "new Base()", "new Base().n", "new Base().m()", "new (class { n = x; })()", "Base.st", "Base.st++",
	// Several values, and what waits.
	"ft()", "ft()[0]", "ft()[1]", "ft(x++)[0]", "[...ft()]", "pcall(fn)", "pcall(fn)[0]", "next(xs)", "b ? ft() : ft()", "ft() ?? 1", "ft() as unknown", "$tuple(x, fn())", "pn()", "await pn()", "await x", "await ft()", "got<Generator<number>>()", "got<Generator<number>>().next()", "got<Generator<number>>().next().value", "yield x", "yield",
	// Elements and the rest.
	"<Box />", "<Box a={x++}>{s}</Box>", "<></>", "tg`a${x}`", "same(x)", "same(ft())", "x satisfies number", "x as unknown", "(x as unknown) as string", "u", "u as O", "(u as O).n", "typeof x", "null", "this", "import(\"./shared\")",
];

const cast = (type, text) => [text, text.replace(/\$(?!range)/, () => `($ as never as ${type})`)];
/** Where the value goes, as `$`. Where the type matters it stands there as it is and cast. */
export const PLACES = [
	// Expressions, which can stand in one another.
	"use($)", "use($, fn())", "use(fn(), $)", "use(x, $, x)", "use($, $)", "[$, fn()]", "[fn(), $, x]", "[$]", "{ a: $ }", "{ a: $, b: fn() }", "{ a: x++, b: $ }", "{ [s]: $, ...o }", "`${$}`", "`${$}a${x++}`", "tg`${$}`", "b ? $ : x", "b ? x++ : $", "$ ? 1 : 2", "$ && x", "b && $", "$ || x", "b || $", "$ ?? x", "mn() ?? $", "mn() || $", "!$", "$ === x", "u === $", "$ !== u", "($, 1)", "(1, $)", "same($)", "$ as unknown", "$!", "typeOf($)", "tostring($)", "typeIs($, \"number\")", "assert($)", "void $", "[$].size()", "[$][0]", "{ a: $ }.a",
	"() => $", "() => { return $; }", "() => { $; }", "async () => $", "function* () { yield $; }", "(p = $) => p", "(p: unknown = $) => p", "({ p = $ }: { p?: unknown }) => p", "(() => $)()", "xs.map(() => $)", "xs.forEach(() => $)", "xs.map(() => [$, x])", "new Map([[$, 1]])", "new Map([[1, $]])", "new Set([$])", "new Base($)", "class { a = $; }", "class { static a = $; }", "class { m(p = $) { return p; } }", "<Box a={$} b={fn()} />", "<Box>{$}</Box>", "<Box a={$}>{$}</Box>", "u = $", "ft($)[0]", "q?.k?.($ as never, x++)", "obj().f($ as never)",
	...cast("number", "$ + x++"), ...cast("number", "x++ + $"), ...cast("string", "$ + s"), ...cast("string", "s + $"), ...cast("number", "$ < x"), ...cast("number", "$ ** x"), ...cast("number", "x * $"), ...cast("number", "-$"), ...cast("number", "$ | x"),
	...cast("number", "x += $"), ...cast("number", "x = $"), ...cast("string", "s += $"), ...cast("number", "xs[$]"), ...cast("number", "xs[$] = 1"), ...cast("number", "xs[$]++"), ...cast("number", "xs[0] = $"), ...cast("number", "xs[x++] += $"), ...cast("number", "o.n = $"), ...cast("number", "o.z ??= $"), ...cast("number", "o.m($)"), ...cast("number", "q?.m($)"),
	...cast("number", "xs.push($)"), ...cast("number", "xs.push($, fn())"), ...cast("number", "xs.indexOf($)"), ...cast("number", "xs.insert($, x)"), ...cast("number", "math.max($, x)"), ...cast("string", "fmap().get($)"), ...cast("number", "fmap().set(s, $)"), ...cast("number", "fset().has($)"),
	...cast("O", "$.n"), ...cast("O", "$.m(x)"), ...cast("O", "$.n++"), ...cast("O | undefined", "$?.n"), ...cast("O | undefined", "$?.m(x)"), ...cast("() => number", "$()"), ...cast("(() => number) | undefined", "$?.()"), ...cast("number[]", "$[x]"), ...cast("number[]", "$.size()"), ...cast("number[]", "$.map(v => v)"), ...cast("string", "$.size()"), ...cast("string", "$.upper()"),
	...cast("number[]", "[...$]"), ...cast("number[]", "[...$, 1]"), ...cast("number[]", "use(...$)"), ...cast("object", "{ ...$ }"), ...cast("object", "{ a: 1, ...$ }"), ...cast("object", "<Box {...$} />"), ...cast("LuaTuple<[number, string]>", "$[0]"), ...cast("LuaTuple<[number, string]>", "[...$]"), ...cast("Map<string, number>", "[...$]"), ...cast("Promise<number>", "await $"), "\"n\" in $", ...cast("O", "\"n\" in $"),
].map(text => ({ text, statement: false }));
const STATEMENTS = [
	"$;", "return $;", "return [$, fn()];", "return $tuple($, fn());", "return $tuple(fn(), $);", "if (b) return $; return x;", "const a = $; use(a);", "let a = $; use(() => a); a = u as never;", "let a; a = $; use(a);", "let a: unknown = 1; a = $; use(a);", "var a = $; use(a);", "const a = $, c = fn(); use(a, c);", "const a: unknown = $; use(a);", "const [a] = [$]; use(a);", "const { a } = { a: $ }; use(a);", "const { a = $ } = {} as { a?: unknown }; use(a);", "const [a = $] = [] as unknown[]; use(a);", "let a: unknown, c: unknown; [a, c] = [$, x]; use(a, c);",
	"function g(a = $) { return a; } use(g);", "function g(a: unknown = $, c = x) { return [a, c]; } use(g);", "function g() { return $; } use(g);", "function g(): unknown { return $; } use(g());", "async function g() { return $; } use(g);", "function* g() { yield $; } use(g);", "function* g() { return $; } use(g);", "function* g(): Generator<unknown> { const a = yield $; use(a); } use(g);",
	"class A { a = $; } use(A);", "class A { static a = $; } use(A);", "class A { static { use($); } } use(A);", "class A { a: unknown; constructor() { this.a = $; } } use(A);", "class A extends Base { constructor() { super($); } } use(A);", "class A { m() { return $; } } use(A);", "class A { [$ as never as string]() {} } use(A);", "class A { constructor(readonly a = $) {} } use(A);",
	"if ($) use(1);", "if ($) use(1); else use(2);", "if (b) use(1); else if ($) use(2);", "if (!$) use(1);", "if ($ && b) use(1);", "while ($) { use(1); break; }", "do { use(1); } while ($);", "for (; $;) break;", "for (;; $) break;", "for (const a of [$]) use(a);", "for (let a = $; b; ) use(a);", "for ($; b; ) break;",
	"switch ($) { case 1: use(1); break; default: use(2); }", "switch ($) { case x: use(1); case fn(): use(2); }", "switch (u) { case $: use(1); }", "switch (u) { case fn(): break; case $: use(1); }", "switch (x) { case 1: $; break; case 2: return $; }", "switch (true) { case $: use(1); }",
	"throw $;", "try { use($); } catch { use(1); }", "try { return $; } catch { use(1); }", "try { use(1); } catch (e) { return $; }", "try { use(1); } finally { use($); }", "{ const x = $; use(x); }", "namespaceUse($); $;", "use(() => { const a = $; return () => a; });", "using($);",
	...cast("number", "for (let i = $; i < 3; i++) use(i);"), ...cast("number", "for (let i = 0; i < $; i++) use(i);"), ...cast("number", "for (let i = 0; i < 9; i += $) use(i);"), ...cast("number", "for (const i of $range($, 3)) use(i);"), ...cast("number", "for (const i of $range(1, 9, $)) use(i);"),
	...cast("number[]", "for (const a of $) use(a);"), ...cast("Map<string, number>", "for (const [a, c] of $) use(a, c);"), ...cast("Set<number>", "for (const a of $) use(a);"), ...cast("string", "for (const a of $) use(a);"), ...cast("Generator<number>", "for (const a of $) use(a);"), ...cast("IterableFunction<LuaTuple<[number, string]>>", "for (const [a, c] of $) use(a, c);"),
	...cast("number[]", "const [a, c] = $; use(a, c);"), ...cast("[number, string]", "const [, a = \"b\"] = $; use(a);"), ...cast("LuaTuple<[number, string]>", "const [a, c] = $; use(a, c);"), ...cast("LuaTuple<[number, string]>", "let a: number, c: string; [a, c] = $; use(a, c);"), ...cast("O", "const { n, ...r } = $; use(n, r);"), ...cast("O", "({ n: x } = $);"), ...cast("number[]", "[x] = $;"),
	...cast("O", "delete $.s;"), ...cast("O", "$.n = 1;"), ...cast("O", "$.n += x;"), ...cast("number[]", "$.push(1);"), ...cast("number[]", "$.forEach(v => use(v));"),
].map(text => ({ text, statement: true }));

/** Whether `value` has to stand in parentheses inside something else. */
const isLoose = value => !/^(?:[\w$.]+|"[^"]*"|'[^']*'|`[^`]*`|\[[^\]]*\]|[\w$.]+\([^()]*\)|<.*>)$/.test(value) || /^(?:yield|await)\b/.test(value);
/** `place` with `value` in it. */
export function put(place, value) {
	// `$range` and `$tuple` are names.
	return place.replace(/\$(?!range|tuple|\{)|\$\{\$\}/g, (hole, at) => {
		if (hole === "${$}") return `\${${value}}`;
		const before = place.slice(0, at).trimEnd().at(-1) ?? "";
		const after = place.slice(at + 1).trimStart()[0] ?? "";
		const alone = /[([{,=:;]|^$/.test(before) && /[)\]},;]|^$/.test(after);
		const wide = value.startsWith("{") && /[{>]|^$|;/.test(before);
		return (alone || /\breturn $|\byield $|\bthrow $/.test(place.slice(0, at)) && /[;}]|^$/.test(after)) && !wide ? value : isLoose(value) ? `(${value})` : value;
	});
}

export const GOT = "declare function got<T>(...xs: unknown[]): T;";
export const HEAD = `${PRELUDE}${GOT}
declare const React: { createElement: (tag: unknown, props?: object, ...children: unknown[]) => { made: true }; Fragment: string };
declare function Box(props: { a?: unknown; b?: unknown; children?: unknown }): { made: true };
declare function obj(): { f: (x: unknown) => unknown };
declare class Base { constructor(x?: unknown); n: number; m(): number; static st: number; }`;

/** The files of the table: one for each place, with a function for each value. `deep` puts one place in another first. */
export function files({ from, count, deep, random }) {
	const out = [];
	const every = [...PLACES, ...STATEMENTS];
	for (let i = from; i < from + count; i++) {
		if (!deep && i >= every.length) break;
		const rand = random(i);
		const pick = list => list[Math.floor(rand() * list.length)];
		const first = deep ? pick(every) : every[i];
		const uses = VALUES.map(value => {
			let place = first;
			let inner = value;
			if (deep) {
				inner = put(pick(PLACES).text, value);
				if (rand() < 0.3) inner = put(pick(PLACES).text, inner);
			}
			const text = put(place.text, inner);
			// What ends in a type or starts like a block needs a statement around it.
			const body = place.statement ? text : rand() < 0.5 ? `return ${text.startsWith("{") ? text : text};` : /^[\w$[(`!<-]/.test(text) && !/^(?:function|class|async)\b/.test(text) ? `${text};` : `use(${text});`;
			const word = /\bawait\b/.test(value) || /^await\b/.test(first.text) ? "async function" : /^yield\b/.test(value) ? "function*" : "function";
			return { text: `export ${word} NAME(${PARAMS}) { ${body} }`, about: `${first.text} <- ${inner}` };
		});
		out.push({ name: `place ${i}: ${first.text}`, head: HEAD, uses });
	}
	return out;
}
export const total = PLACES.length + STATEMENTS.length;
