// Loops that count, which may become Luau's own, and loops over everything that can be gone through.

const HEAD = "declare function use(...xs: unknown[]): any; declare const c: boolean; declare let n: number; declare const xs: number[]; declare const ns: number[][]; declare const ro: readonly number[]; declare const st: Set<number>; declare const m: Map<string, number>; declare const text: string; declare function pair(): LuaTuple<[number, number]>; declare function gen(): Generator<number>; declare function it(): IterableFunction<number>; declare function its(): IterableFunction<LuaTuple<[number, number]>>; declare const o: { a: number; b?: number }; declare const pairSet: Set<[number, number]>; declare const K: 3;";

const STARTS = ["let i = 0", "let i = 1", "let i = -1", "let i = 10", "let i = n", "let i = xs.size()", "let i = 0.5", "let i = K", "let i = 1 + 1", "let i: number = 0", "let i = 0 as number", "let i = (0)", "const i = 0", "let i = 0, j = 1", "let i = 1e3", "let i = xs.size() - 1", "i = 0", "let [i] = [0]"];
const TESTS = ["i < 10", "i <= 10", "i > 0", "i >= 0", "i !== 10", "10 > i", "0 <= i", "i < n", "i < xs.size()", "i <= xs.size()", "i < K", "i < 5 + 5", "(i < 10)", "i < 10 && c", "!(i > 9)", "i < 9.5", "i < -3", "true", "", "i < use()", "i < (10 as number)"];
const STEPS = ["i++", "++i", "i--", "--i", "i += 2", "i -= 2", "i = i + 1", "i = 1 + i", "i = i - 1", "i = 1 - i", "i += n", "i += K", "i += 0", "i += -1", "i -= -1", "i += 0.5", "i *= 2", "(i++)", "i++, n++", "", "i += 1 + 1", "i = i + 1 as number", "i += (2)"];
const BODIES = {
	"read": "use(i);", "closure": "use(() => i);", "written": "i += 1; use(i);", "written in a closure": "use(() => { i++; });", "continue": "if (c) continue; use(i);", "continue and a closure": "if (c) continue; use(() => i);", "break": "if (c) break; use(i);", "not used": "use(1);", "nothing": "", "another of the name": "{ let i = 5; i++; use(i); }", "written by a pattern": "[i] = [2]; use(i);", "written behind a rest": "[...[i]] = [2]; use(i);", "written under a mark": "i! += 1; use(i);",
	"in a loop": "for (let j = 0; j < i; j++) use(i, j);", "as an index": "use(xs[i], xs[i - 1], xs[i + 1]);", "return": "if (c) return i;", "written and a closure and continue": "if (c) continue; i++; use(() => i);", "in a try": "try { use(i); continue; } catch { break; }", "pushed": "xs.push(i);", "a switch": "switch (i) { case 1: continue; case 2: break; default: use(i); }",
};

const OVER = {
	"an array": "xs", "a readonly array": "ro", "a call": "use() as number[]", "a literal": "[1, n++]", "a literal with a spread": "[...xs, 1]", "a tuple": "[1, 2] as [number, number]", "a const tuple": "[1, 2] as const", "arrays of numbers": "ns", "a Set": "st", "a new Set": "new Set([1, 2])", "a Set of pairs": "pairSet", "a Map": "m", "a new Map": "new Map([[\"a\", 1]])", "a readonly Map": "m as ReadonlyMap<string, number>", "text": "text", "text itself": "\"ab\"",
	"a generator": "gen()", "a function that iterates": "it()", "a function that iterates over pairs": "its()", "pairs": "pairs(o)", "ipairs": "ipairs(xs)", "a range": "$range(1, 3)", "a range with a step": "$range(3, 1, -1)", "a range of steps": "$range(n++, n++, n++)", "gmatch": "text.gmatch(\"%a+\")", "gmatch of two": "string.gmatch(text, \"(%a)(%d)\")", "several values": "pair()", "arrays or Sets": "(use() as number[] | Set<number>)", "arrays or nothing": "(use() as number[] | undefined)!",
	"Map entries": "[...m]", "filter": "xs.filter(x => x > 1)", "map to pairs": "xs.map(x => [x, x] as const)", "an object": "o as unknown as Iterable<number>", "a conditional": "c ? xs : [1]", "a value or": "(use() as number[] | undefined) ?? []", "of a class": "new (class { *[Symbol.iterator]() { yield 1; } })()", "with more to it": "xs as typeof xs & { z: 1 }", "in parentheses": "(xs)", "children": "game.GetChildren()", "a weak Map": "use() as WeakMap<object, number>", "a weak Set": "use() as WeakSet<object>", "SharedTable": "use() as SharedTable", "any": "use()", "ReadonlySet": "st as ReadonlySet<number>",
};
/** What stands before `of`, and the names to use inside. */
const HEADS = {
	"const": ["const x", "x"], "let": ["let x", "x"], "a pattern": ["const [x]", "x"], "a pattern of two": ["const [x, y]", "x, y"], "a pattern with a hole": ["const [, y]", "y"], "a pattern of a hole last": ["const [x, ,]", "x"], "a pattern of nothing": ["const []", "0"], "a pattern with a default": ["const [x = 1, y = n++]", "x, y"], "a pattern with a rest": ["const [x, ...r]", "x, r"], "a pattern in a pattern": ["const [[x], y]", "x, y"], "a let pattern": ["let [x, y]", "x, y"], "an object pattern": ["const { a }", "a"],
	"a name there": ["v1", "v1"], "a property": ["o.a", "o.a"], "an element by a step": ["xs[n++]", "n"], "a pattern there": ["[v1, v2]", "v1, v2"], "a pattern there with a default": ["[v1 = 1, o.a]", "v1"], "a pattern there with a rest": ["[v1, ...v2]", "v1, v2"], "an object there": ["{ a: v1 }", "v1"], "unused": ["const _", "0"],
};
const INSIDE = { "read": "use(N);", "closure": "use(() => [N]);", "written": "WRITE use(N);", "break": "if (c) break; use(N);", "continue": "if (c) continue; use(N);", "nothing": "", "return": "if (c) return; use(N);", "another loop": "for (const z of xs) { if (c) break; use(z, N); }" };

/** Where a loop is, and the constant it counts by. */
const AROUND = {
	"a static block": "const by = 2; class A { static { LOOP } } use(A);", "a constant in the static block": "class A { static { const by = 2; LOOP } } use(A);",
	"a static block in a function": "function f() { const by = 2; class A { static { LOOP } } return A; } use(f);", "a method": "const by = 2; class A { m() { LOOP } } use(A);",
	"a constant after it": "function f() { LOOP const by = 2; use(by); } use(f);", "a constant of a namespace": "namespace N { const by = 2; LOOP } use(1);", "a block": "{ const by = 2; { LOOP } }",
};

export function* cases() {
	for (const start of STARTS) for (const test of TESTS) for (const step of STEPS) for (const [what, body] of Object.entries(BODIES)) {
		// Two of the four are plain.
		const plain = [["let i = 0", "let i = 10", "let i = 1"].includes(start), ["i < 10", "i >= 0", "i < xs.size()"].includes(test), ["i++", "i--", "i += 2"].includes(step), ["read", "closure", "written", "continue and a closure"].includes(what)];
		if (plain.filter(x => x).length < 2) continue;
		yield [`for (${start}; ${test}; ${step}), ${what}`, `${HEAD}\n${start.startsWith("i ") ? "let i: number; " : ""}function f() { for (${start}; ${test}; ${step}) { ${body} } } use(f); export {};`];
	}
	for (const step of STEPS) for (const [where, whole] of Object.entries(AROUND)) {
		yield [`for (let i = 0; i < 10; ${step}), ${where}`, `${HEAD}\n${whole.replace("LOOP", () => `for (let i = 0; i < 10; ${step.replace("K", "by")}) use(i);`)} export {};`];
	}
	for (const [name, over] of Object.entries(OVER)) for (const [head, [left, names]] of Object.entries(HEADS)) for (const [what, inside] of Object.entries(INSIDE)) {
		const body = inside.replaceAll("N", () => names).replace("WRITE", () => (left.startsWith("let") ? `${names.split(",")[0]} = undefined!;` : "n++;"));
		const before = `${HEAD}\nlet v1: any, v2: any;`;
		yield [`for of ${name}; ${head}; ${what}`, `${before} function f() { for (${left} of ${over}) { ${body} } } use(f); export {};`];
		if (what !== "read") continue;
		yield [`for of ${name}; ${head}, without a block`, `${before} for (${left} of ${over}) use(${names}); export {};`];
		yield [`for of ${name}; ${head}, in an async function`, `${before} async function f() { for (${left} of ${over}) { await use(${names}); } } use(f); export {};`];
		yield [`for of ${name}; ${head}, with a label`, `${before} a: for (${left} of ${over}) { for (const z of xs) { if (c) continue a; use(z, ${names}); } } export {};`];
	}
}
