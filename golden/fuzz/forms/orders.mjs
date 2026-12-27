// Calls, operators, literals and assignments whose operands change each other's variables, drawn at
// random: what has to be kept in a variable, and in which order.
import { random } from "../gen.mjs";

const COUNT = 40000;

const HEAD = "declare function use(...xs: unknown[]): any; declare let G: number; declare class P { constructor(...a: unknown[]); m(...a: unknown[]): number; static s(...a: unknown[]): number; k: (...a: unknown[]) => number; tup(...a: unknown[]): LuaTuple<[number, number]>; p: number; } declare function pair(...a: unknown[]): LuaTuple<[number, number]>; declare function tag(t: TemplateStringsArray, ...a: unknown[]): number; ";
const BEFORE = "let x = 1, y = 2; const c0 = 7; const f = () => { x += 5; return x; }; const h = () => { x += 5; y = x; return [x, y]; }; const g = () => 1; const o = { a: 1, b: 2, m(...z: unknown[]) { x++; return 3; }, k: (...z: unknown[]) => 4, n: undefined as number | undefined }; let q = { a: 1, d: { a: 2 } as Record<string, number> }; const ys = [1, 2, 3]; let zs = [4, 5]; const map = new Map<number, number>(); const st = new Set<number>(); let s = 'ab'; const inst = new P(); const re = () => { q = { a: 9, d: {} }; zs = [0]; return 1; }; ";
const VALUES = [
	"x", "y", "c0", "f()", "g()", "x++", "++x", "(x = 3)", "(x += f())", "o.a", "o.a++", "o.m(x)", "o.k(x)", "q.a", "q.d.a", "re()", "zs[0]", "zs[x]",
	"ys[x++]", "ys.size()", "zs.push(x)", "-x", "x + f()", "f() + x", "x + 1", "(x > 1 ? x : f())", "(x > 1 ? 1 : x++)", "G", "(G = 2)", "o.n ?? x",
	"o.n ?? f()", "o.n?.toString()", "map.get(x)!", "map.size()", "s.size()", "inst.p", "inst.m(x)", "`${x}`", "`${f()}`", "[x][0]", "{ x }.x", "(x, y)",
	"(f(), x)", "pair(x)[0]", "typeIs(x, 'number')", "(() => x)()", "(x as number)", "x!", "(f)()", "inst.p++", "(o.a += x)", "(o.a ||= f())",
	"new P(x).p", "tag`${x}`", "!x", "~x", "x & y", "math.max(x, 1)", "ys.includes(x)", "ys.map(e => e + x)[0]",
];
/** Drawn nearly as often as all the others together. */
const USUAL = ["x", "f()", "x++", "y", "o.a", "q.a", "re()", "G"];
/** `A`, `B` and `D` stand for the operands. */
const FORMS = [
	"use(A, B)", "use(A, B, D)", "o.m(A, B)", "o.k(A, B)", "inst.m(A, B)", "new P(A, B)", "P.s(A, B)", "super.m(A, B)", "super.m(A, B, D)", "super(A, B)", "super(A, B, D)", "[A, B, D]", "[A, ...ys, B]",
	"[...ys, A, B]", "[...st, A, B]", "{ a: A, b: B }", "{ [A as number]: B }", "{ [A as number]: B, [D as number]: 1 }", "{ ...o, a: A, b: B }",
	"{ a: A, ...o, b: B }", "{ a: A, m() {}, b: B }", "A === B", "(A as number) + (B as number)", "(A as number) - (B as number)",
	"(A as number) < (B as number)", "`${A}${B}`", "`a${A} ${B} ${D}`", "tag`${A}${B}`", "(A as number) & (B as number) & (D as number)",
	"(A as number) << (B as number)", "(A, B)", "(o.a = A as number) + (B as number)", "(o.d_ = [A, B])", "ys[A as number] = B as number",
	"ys[A as number] += B as number", "(ys[A as number] = B as number)", "(ys[A as number] += B as number)", "q.d[A as string] = B as number",
	"(q.d[A as string] ??= B as number)", "q.d[A as string] ||= B as number", "x = (A as number) + (B as number)", "x += (A as number) * (B as number)",
	"(x += A as number) + (B as number)", "s += A", "(s += A) + B", "s = A + s + B", "o[A as 'a'] = B as number", "o.m(A)", "o[A as 'm'](B)",
	"o.m?.(A, B)", "(o as Partial<typeof o>).m?.(A, B)", "q?.d?.[A as string]", "ys.push(A as number, B as number)",
	"ys.insert(A as number, B as number)", "ys.move(A as number, B as number, D as number)", "ys.indexOf(A as number, B as number)",
	"ys.join(A as string)", "ys.forEach(e => use(e, A, B))", "ys.reduce((p, e) => p + e, A as number) + (B as number)",
	"map.set(A as number, B as number)", "map.set(A as number, B as number).get(D as number)", "st.add(A as number).has(B as number)",
	"st.delete(A as number) || B", "map.has(A as number) && B", "A && B", "A || B || D", "A ?? B", "(A as number | undefined) ?? B", "A ? B : D",
	"!(A && B)", "new Map([[A, B]])", "new Map([[A, B], [D, 1]])", "new Set([A, B])", "new Array(A as number, B as number)",
	"math.max(A as number, B as number)", "string.format('%d', A, B)", "s.sub(A as number, B as number)", "s.find(A as string, B as number)[0]",
	"pair(A, B)[0]", "pair(A, B)[D as 0]", "[...pair(A, B)]", "use(...pair(A, B))", "use(A, ...ys)", "use(A, ...zs, )", "use(A, ...[B, D])",
	"use(A, ...pair(B))", "use(A, ...st)", "assert(A, B as string)", "typeIs(A, 'string') === B", "identity(A) === B", "(A as number) in q.d",
	"use({ a: A }, B)", "use([A], [B])", "use(() => A, B)", "((e: unknown, r = B) => [e, r])(A)", "[y, x] = [A as number, B as number]",
	"[x, o.a] = [A as number, B as number]", "[ys[A as number], x] = [B as number, D as number]",
	"({ a: x, b: o.a } = { a: A as number, b: B as number })", "({ a: x = B as number } = q)", "[x = A as number, y = B as number] = zs",
	"delete q.d[A as string]", "use(ys[A as number], B)", "use(q.d[A as string], B)", "(A as { a: number }).a === B", "use((A as P).m(B))",
	"use(new P(A).m(B))", "new Vector3(A as number, B as number).add(new Vector3(D as number))", "(new Vector3(A as number)).mul(B as number)",
	"s === A && s !== B",
];

export function* cases(seed) {
	const draw = random(seed);
	const one = list => list[Math.floor(draw() * list.length)];
	for (let i = 0; i < COUNT; i++) {
		const operands = Object.fromEntries(["A", "B", "D"].map(k => [k, one(draw() < 0.4 ? USUAL : VALUES)]));
		const whole = one(FORMS).replace(/\b[ABD]\b/g, k => (operands[k].startsWith("{") ? `(${operands[k]})` : operands[k]));
		const held = whole.startsWith("{") ? `(${whole})` : whole;
		const isFirst = whole.startsWith("super(");
		const statement = isFirst ? `${held};` : one([`${held};`, `const r = ${held}; use(r, x);`, `use(${held}, x);`]);
		yield [statement, `${HEAD}\nclass C1 extends P { ${isFirst ? "constructor" : "t"}() {\n${BEFORE}\n${statement}\nuse(x, y, q, zs, s, h, re, f, g);\n} }\nuse(C1); export {};`];
	}
}
