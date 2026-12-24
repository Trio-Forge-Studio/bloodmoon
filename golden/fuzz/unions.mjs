// A value that is one of two kinds, in every use either of them has, for `matrix.mjs`. How the
// types are reached (`extends`, aliases and the like) is not varied here.
import { HEAD } from "./places.mjs";
import { USES } from "./uses.mjs";

/** Each kind of type, and the uses in `uses.mjs` that it has. */
const KINDS = {
	number: ["number", "num"], text: ["string", "str"], truth: ["boolean", "bool"], one: ["1", "num"], zero: ["0 | 2", "num"], empty: ["\"\"", "str"], letters: ["\"a\" | \"b\"", "lit"], yes: ["true", "bool"], no: ["false", "bool"],
	nothing: ["undefined", "maybeObj"], blank: ["void", "maybeNum"], unknown: ["unknown", "bool"], defined: ["defined", "bool"], other: ["{ other: number }", "made"], bare: ["{}", "bool"], table: ["object", "bool"],
	object: ["O", "obj"], list: ["number[]", "arr"], fixed: ["readonly string[]", "strs"], pair: ["[number, string]", "strs"], objects: ["O[]", "objs"], map: ["Map<string, number>", "map"], set: ["Set<number>", "set"], weak: ["WeakMap<Instance, number>", "map"],
	func: ["(x: number) => number", "fun"], values: ["LuaTuple<[number, string]>", "strs"], gives: ["() => LuaTuple<[number, string]>", "fun"], iterable: ["IterableFunction<number>", "arr"], generator: ["Generator<number>", "arr"],
	choice: ["E", "kind"], code: ["Enum.KeyCode", "bool"], instance: ["Instance", "inst"], part: ["Part", "inst"], vector: ["Vector3", "bool"], promise: ["Promise<number>", "bool"], maker: ["typeof Base", "class"], made: ["Base", "made"], any: ["any", "obj"],
};
const NAMES = Object.keys(KINDS);
const PAIRS = NAMES.flatMap((one, i) => NAMES.slice(i + 1).map(two => [one, two]));
export const total = PAIRS.length;

const PARAMS = "x: number, xs: number[], ob: O, ob2: Record<string | number, unknown>, obs: O[], zs: string[], mb1: O | undefined, mxs: number[] | undefined, words: Map<string, number>, nums: Set<number>, vec: Vector3";
const NUMBERS = ["1", "x", "fn()", "x++"];
const STRINGS = ["\"k\"", "fs()", "`${x++}`"];
const THINGS = ["x++", "fn()", "1", "() => x"];
/** Uses that only a union has. */
const MORE = [
	["typeIs(V, \"number\") ? V : D", "typeIs(V, \"string\") && V", "typeIs(V, \"table\") ? V : P", "typeIs(V, \"function\") || V", "typeIs(V, \"boolean\") && V", "typeIs(V, \"nil\") || V", "typeOf(V) === \"number\" ? V : P", "V ? V : D", "V && V", "(V || D) && P", "[V, D].size()", "V === D || V", "V === undefined || V", "[...V]", "[...V, P]", "use(...V)", "V[0]", "V[N]", "V.size()", "V.isEmpty()", "V()", "V?.()", "V(N)", "V.n", "V?.n", "V.n = N", "{ ...V }", "{ a: P, ...V }", "V + N", "V + S", "V < N", "-V", "V as number", "(V as never as number) + N", "V instanceof Base", "\"n\" in V", "\"other\" in V && V.other", "V === 1", "V === \"\"", "V === false", "V === true ? P : V", "!V && P", "`${V}`", "await V", "tostring(V)", "delete V.n", "xs[V]", "ob2[V]", "ob2[V] = P", "new Set([V])", "new Map([[V, P]])", "<Box a={V}>{V}</Box>", "<Box {...V} />"],
	["for (const q of V) use(q);", "for (const [q, r] of V) use(q, r);", "const [q] = V; use(q);", "const [q, r] = V; use(q, r);", "const [q, ...r] = V; use(q, r);", "let q; [q] = V; use(q);", "const { n } = V; use(n);", "const { ...r } = V; use(r);", "const q = V; if (q) use(q); else use(P);", "if (V === undefined) return; use(V);", "while (V) { use(V); W = D; }", "W ||= D;", "W &&= D;", "W ??= D;", "W += N;", "switch (typeOf(V)) { case \"number\": use(V); }", "const q = () => V; return q;", "const q = (): T => V; const [r] = q(); use(r);", "const q = (): T => V; return q();", "function q(r: T = V) { return r; } use(q());", "function q([r]: T) { return r; } use(q(V));", "throw V;", "return V;", "return $tuple(V, P);", "return [V];", "for (const q of [V]) use(q);", "const q = pcall(() => V); use(q);", "if (typeIs(V, \"number\")) use(V); else use(V);", "if (!typeIs(V, \"table\")) return; use(V);"],
];

/** The files of the table: one for each two kinds. */
export function files({ from, count, random }) {
	return PAIRS.slice(from, from + count).map(([one, two], i) => {
		const rand = random(from + i);
		const pick = list => list[Math.floor(rand() * list.length)];
		const type = `${KINDS[one][0].includes("=>") ? `(${KINDS[one][0]})` : KINDS[one][0]} | ${KINDS[two][0].includes("=>") ? `(${KINDS[two][0]})` : KINDS[two][0]}`;
		const all = new Map();
		for (const use of [...USES[KINDS[one][1]], ...USES[KINDS[two][1]], ...MORE[0].map(text => ({ text, statement: false })), ...MORE[1].map(text => ({ text, statement: true }))]) all.set(use.text, use);
		const uses = [...all.values()].map(({ text, statement }) => {
			const put = { V: () => "v", W: () => "v", D: () => "d", T: () => type, N: () => pick(NUMBERS), S: () => pick(STRINGS), P: () => pick(THINGS) };
			const filled = text.replaceAll("\n", " ").replace(/\b[VWDTNSP]\b/g, word => put[word]());
			const body = statement ? filled : rand() < 0.5 ? `return ${filled};` : `use(${filled});`;
			return { text: `export ${/\bawait v\b/.test(filled) ? "async " : ""}function NAME(v: ${type}, d: ${type}, ${PARAMS}) { ${body} }`, about: `${type} in ${text.replaceAll("\n", " ")}` };
		});
		return { name: `union ${from + i}: ${type}`, head: HEAD, uses };
	});
}
