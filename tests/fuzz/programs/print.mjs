// A tree of `generate.mjs` as TypeScript. What it prints is compiled by Bloodmoon and, with its types taken off, run by Node: the
// two sides get one and the same program.
import { can, zero } from "./generate.mjs";

const TYPES = { int: "number", bool: "boolean", oint: "number | undefined", str: "string", any: "unknown", arr: "number[]", obj: "Obj", handle: "Running | undefined", fnv: "(x: number) => Prog<number>" };
export const type = t => t.startsWith("prog:") ? `Prog<${type(t.slice(5))}>` : TYPES[t];

/** The names that both sides give a program, `fuel` and its like, are declared here. */
const HEAD = `import { Effect, TaggedError, type Body, type Running } from "bloodmoon";

declare function t<T>(id: number, value: T): T;
declare function fuel(): boolean;
declare function kept(run: () => number): void;
declare function again(at: number): number;
declare function later(program: unknown): void;
declare function maybe(value: number | undefined): number | undefined;
declare function done(values: () => unknown): void;
declare const N0: number, N1: number, N2: number, N3: number, N4: number, N5: number, N6: number, N7: number;
declare const B0: boolean, B1: boolean, S0: string, S1: string, S2: string, U: number | undefined;

class ErrA extends TaggedError("A")<{ n: number | undefined }> {}
class ErrB extends TaggedError("B")<{ n: number | undefined }> {}
class ErrC extends TaggedError("C")<{ n: number | undefined }> {}
class Bug {
	constructor(readonly bug: number) {}
}
type Errs = ErrA | ErrB | ErrC;
type Gen<T> = Body<T, Effect<any, Errs>>;
type Prog<T> = Effect<T, Errs> | Errs;
type Obj = { a: number; b: number | undefined };
${can.constructors ? "" : `const given = <T>(value: T): Effect<T> => Effect.gen(function* (): Body<T, never> { return value; });
const dies = (value: unknown): Effect<never> => Effect.gen(function* (): Body<never, never> { throw value; });
`}`;

const TEXTS = { "": "S0", x: "S1", yy: "S2" };
/** A constant that TypeScript does not know the value of: it refuses `2 && x` and `1 === 2`. */
const unknown = v => v === undefined ? "U" : typeof v === "boolean" ? (v ? "B1" : "B0") : typeof v === "string" ? TEXTS[v] : "N" + v;

/** The names that something assigns: the others are `const`. */
function assigned(node, out = new Set()) {
	if (Array.isArray(node)) for (const n of node) assigned(n, out);
	else if (node && typeof node === "object") {
		if (node.k === "set" || node.k === "plus") out.add(node.n);
		if (node.k === "keep" && node.change) out.add(node.change);
		if (node.k === "logical" && node.to.k === "var") out.add(node.to.n);
		if (node.k === "unpack" && !node.declare) for (const x of node.items) out.add(x.n);
		for (const v of Object.values(node)) assigned(v, out);
	}
	return out;
}

/** `{ code, yields }`: the program, and the most `yield*` in one of its functions. */
export function print(program) {
	const changed = assigned(program.body);
	const binding = n => changed.has(n) ? "let" : "const";
	let yields = 0, most = 0;
	const within = make => {
		const was = yields;
		yields = 0;
		const text = make();
		most = Math.max(most, yields);
		yields = was;
		return text;
	};
	/** `opaque`: where TypeScript would look at the value of a literal */
	const e = (n, opaque = false) => {
		const bare = x => e(x, true);
		switch (n.k) {
			case "lit": return opaque ? unknown(n.v) : n.v === undefined ? "undefined" : JSON.stringify(n.v);
			case "var": return n.n;
			case "mark": return `t<${type(n.t)}>(${n.id}, ${e(n.e)})`;
			case "tick": return "fuel()";
			case "add": return `((${e(n.a)} + ${e(n.b)}) % 1000)`;
			case "less": {
				// `a < b<c>()` reads as a type argument, so it is `<=` where a `>` follows.
				const left = bare(n.a), right = bare(n.b);
				return `(${left} ${right.includes(">") ? "<=" : "<"} ${right})`;
			}
			case "same": return `(${bare(n.a)} === ${bare(n.b)})`;
			case "not": return `(!${bare(n.e)})`;
			// An `int` that is asked this is `never` to TypeScript where the answer is yes, so it goes through `maybe`.
			case "missing": return `(${n.e.k === "field" && n.e.f === "b" ? e(n.e) : `maybe(${bare(n.e)})`} === undefined)`;
			case "and": return `(${bare(n.a)} && ${bare(n.b)})`;
			case "or": return `(${bare(n.a)} || ${bare(n.b)})`;
			// TypeScript refuses `??` after what it can see is never `undefined`, as a sum, and takes what stands right of it for `never`
			// where that names the left side again.
			case "nullish": {
				const always = ["lit", "add", "cond", "and", "or", "nullish"].includes(n.a.k) || n.a.k === "var" && n.a.t === "int";
				return `(${always ? `maybe(${bare(n.a)})` : bare(n.a)} ?? ${bare(n.b)})`;
			}
			case "cond": return `(${bare(n.c.e)} ? ${e(n.a, opaque)} : ${e(n.b, opaque)})`;
			case "index": return `${e(n.a)}[${e(n.i)} % 3]`;
			case "field": return `${e(n.o)}.${n.f}`;
			case "array": return `[${n.items.map(x => e(x)).join(", ")}]`;
			case "object": return `({ a: ${e(n.a)}, b: ${e(n.b)} } as Obj)`;
			case "recall": return `again(${e(n.i)})`;
			case "call": return `${n.f}(${n.args.map(x => e(x)).join(", ")})`;
			case "callvalue": return `(${e(n.f)})(${e(n.a)})`;
			case "fnref": return n.f;
			case "arrow": return `((${n.n}: number): Prog<number> => { ${n.note ? `t<number>(${n.note}, ${n.n}); ` : ""}return ${e(n.p)}; })`;
			case "template": return `\`${n.parts.map(x => `\${${e(x)}}`).join("-")}\``;
			case "yield": {
				yields++;
				// What only fails gives `never`, and TypeScript lets nothing be done with that: these may be such a program.
				const text = `(yield* ${e(n.p)})`;
				return ["err", "fail", "die", "var", "cond", "mark"].includes(n.p.k) ? `(${text} as ${type(n.t)})` : text;
			}
			case "succeed": return `${can.constructors ? "Effect.succeed" : "given"}<${type(n.t)}>(${e(n.e)})`;
			case "fail": return `Effect.fail(${e(n.e)})`;
			case "die": return `${can.constructors ? "Effect.die" : "dies"}(${e(n.e)})`;
			case "sleep": return `Effect.wait(${e(n.e)})`;
			case "ask": return `Effect.waiting(() => ask<${type(n.t)}>(${e(n.s)}, ${e(n.e)}))`;
			case "orDie": return `Effect.orDie(${e(n.p)})`;
			case "err": return `new Err${n.tag}({ n: ${e(n.n)} })`;
			case "bug": return `new Bug(${e(n.n)})`;
			case "gen": return `Effect.gen(function* (): Gen<${type(n.gives)}> {\n${within(() => b(n.body))}})`;
			case "run": {
				// Nothing answers a failure yet, and `run` wants none left: the cast hides them, and leaves the Luau as it is. What the types
				// only know as a program or a failure has to run inside a program.
				const direct = n.p.k === "gen" || n.p.k === "call" && n.p.form === "fn";
				const p = direct ? e(n.p) : within(() => { yields++; return `Effect.gen(function* (): Gen<unknown> { return yield* ${e(n.p)}; })`; });
				return `Effect.run(${p} as unknown as Effect<unknown>)`;
			}
			case "catchTags": return `Effect.catchTags(${e(n.p)}, { ${n.handlers.map(h => `${h.tag}: (${h.n}) => { ${h.note ? `t(${h.note}, ${h.n}); ` : ""}return ${e(h.p)}; }`).join(", ")} })`;
		}
		throw Error("expression " + n.k);
	};
	const b = list => list.map(s).join("");
	const s = n => {
		switch (n.k) {
			case "let": return `${binding(n.n)} ${n.n}: ${type(n.t)} = ${e(n.e)};\n`;
			case "set": return `${n.n} = ${e(n.e)};\n`;
			case "plus": return `${n.n} += ${e(n.e)} % 1000;\n`;
			case "setindex": return `${e(n.a)}[${e(n.i)} % 3] ${n.plus ? "+=" : "="} ${e(n.e)} % 1000;\n`;
			case "setfield": return `${e(n.o)}.${n.f} ${n.plus ? "+=" : "="} ${e(n.e)} % 1000;\n`;
			case "logical": return `${e(n.to)} ${n.op} ${e(n.e)};\n`;
			case "unpack": {
				const value = x => x.n + (x.d ? ` = ${e(x.d, true)}` : "");
				const list = n.array
					? `[${Array.from({ length: n.items.at(-1).at + 1 }, (_, at) => { const x = n.items.find(x => x.at === at); return x ? value(x) : ""; }).join(", ")}]`
					: `{ ${n.items.map(x => `${x.at}: ${value(x)}`).join(", ")} }`;
				// Told what it takes apart: TypeScript would go by the pattern, by a `yield*` that only fails, or by what a property was
				// given last, and refuse it.
				const of = type(n.array ? "arr" : "obj");
				const value_of = `${e(n.e)} as ${of}`;
				if (n.declare) return `${n.items.some(x => changed.has(x.n)) ? "let" : "const"} ${list}: ${of} = ${value_of};\n`;
				return n.array ? `${list} = ${value_of};\n` : `(${list} = ${value_of});\n`;
			}
			case "do": {
				if (n.e.k !== "yield") return `${e(n.e)};\n`;
				yields++;
				return `yield* ${e(n.e.p)};\n`;
			}
			case "stop": return `${e(n.h)}?.stop();\n`;
			case "later": return `later(${e(n.p)});\n`;
			case "keep": return `kept((): number => { ${n.change ? `${n.change} += 1; ` : ""}return ${e(n.e)}; });\n`;
			case "if": return `if (${e(n.c.e, true)}) {\n${b(n.a)}}${n.b ? ` else {\n${b(n.b)}}` : ""}\n`;
			case "for": return `for (let ${n.n}: number = ${e(n.from)}; ${e(n.c.e, true)}; ${n.n} += ${e(n.step)}) {\n${b(n.body)}}\n`;
			case "while": return `while (${e(n.c.e, true)}) {\n${b(n.body)}}\n`;
			case "dowhile": return `do {\n${b(n.body)}} while (${e(n.c.e, true)});\n`;
			case "forof": return `for (${binding(n.n)} ${n.n} of ${e(n.of)}) {\n${b(n.body)}}\n`;
			case "switch": return `switch (${e(n.on, true)}) {\n${n.cases.map(c => `case ${e(c.v, true)}: {\n${b(c.body)}}\n${c.brk ? "break;\n" : ""}`).join("")}${n.dflt ? `default: {\n${b(n.dflt)}}\n` : ""}}\n`;
			case "break": return "break;\n";
			case "continue": return "continue;\n";
			case "return": return `return ${e(n.e)};\n`;
			case "throw": return `throw ${e(n.e)};\n`;
			case "guard": return `if (!fuel()) return ${e(zero(n.gives))};\n`;
			case "try": return `try {\n${b(n.body)}}${n.catch ? ` catch (${n.catch.n}) {\n${n.catch.note ? `t<unknown>(${n.catch.note}, ${n.catch.n});\n` : ""}${b(n.catch.body)}}` : ""}${n.finally ? ` finally {\n${b(n.finally)}}` : ""}\n`;
			case "function": {
				const name = p => p.rest ? `...${p.n}` : p.parts ? `{ a: ${p.parts.a}, b: ${p.parts.b} }` : p.n;
				const params = n.params.map(p => `${name(p)}: ${type(p.t)}${p.d ? ` = ${e(p.d)}` : ""}`).join(", ");
				const gives = n.form === "maker" ? `Prog<${type(n.gives)}>` : type(n.gives);
				if (n.form !== "fn") return `const ${n.n} = (${params}): ${gives} => {\n${b(n.body)}};\n`;
				// One that runs itself needs a type of its own, or TypeScript cannot tell it.
				const told = n.itself ? `: (${n.params.map(p => `${p.rest ? "..." : ""}${p.n}${p.d ? "?" : ""}: ${type(p.t)}`).join(", ")}) => Effect<${gives}, Errs>` : "";
				return `const ${n.n}${told} = Effect.fn(function* (${params}): Gen<${gives}> {\n${within(() => b(n.body))}});\n`;
			}
		}
		throw Error("statement " + n.k);
	};
	const code = `${HEAD}${b(program.body)}done(() => [${program.shown.join(", ")}]);\n`;
	return { code, yields: most };
}
