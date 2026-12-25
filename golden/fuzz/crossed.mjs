// Literals asked to be one of many types and one of many others at once, `(A1 | A2 | …) & (B1 | B2 | …)`,
// where one side waits for a type parameter, for `matrix.mjs`. The compiler does not try each with each when
// it can tell that some of them say the same to the literal: nothing of that may show.
import { HEAD } from "./places.mjs";

export const total = Infinity;
const CASES = 12;

const NAMES = ["a", "b", "c", "d", "e", "kind"];
/** What a property may be, and values that fit it. `K` is one of many numbers. */
const TYPES = {
	"K": ["1", "2", "9"], "number": ["1", "x"], "string": ["\"text\"", "text"], "boolean": ["true"], "unknown": ["1"],
	"(by: K) => void": ["(v) => print(v)", "(v) => { print(v); }"], "(by: number) => void": ["(v) => print(v + 1)"], "(s: string) => string": ["(v) => v", "(v) => v.upper()"],
	"K[]": ["[1, 2]", "[7]"], "[K, K]": ["[1, 2]"], "() => K": ["() => 7"], "K | undefined": ["2", "undefined"], "\"x\" | \"y\"": ["\"x\""],
	"{ in: K }": ["{ in: 7 }"], "{ in?: K; f?: (v: K) => void }": ["{ f: (v) => print(v) }", "{ in: 2, f: (v) => print(v) }"], "{ [k: string]: K }": ["{ z: 3 }"],
};
const KINDS = { "\"x\"": ["\"x\""], "\"y\"": ["\"y\""], "K": ["1", "3"] };
const ANY_INDEX = ["unknown", "K", "number | string", "K | ((by: K) => void)"];
const ODD = ["1", "31", "\"x\"", "\"text\"", "true", "undefined", "() => 3", "[1, \"x\"]", "(v) => v", "(v: number) => print(v)", "function (v) { print(v); }"];
const numbers = count => Array.from({ length: count }, (_, i) => i + 1).join(" | ");

function draw(rand) {
	const chance = p => rand() < p;
	const pick = list => list[Math.floor(rand() * list.length)];
	const some = (least, most) => [...NAMES].sort(() => rand() - 0.5).slice(0, least + Math.floor(rand() * (most - least + 1)));
	/** What fits each name somewhere in the case. */
	const fits = new Map();
	const needed = new Set();
	const shape = () => {
		if (chance(0.12)) return `{ [name: string]: ${pick(ANY_INDEX)} }`;
		const props = some(1, 4).map(name => {
			const types = name === "kind" ? KINDS : TYPES;
			const type = pick(Object.keys(types));
			fits.set(name, [...fits.get(name) ?? [], ...types[type]]);
			const optional = chance(0.75);
			if (!optional) needed.add(name);
			return `${chance(0.1) ? "readonly " : ""}${name}${optional ? "?" : ""}: ${type}`;
		});
		return `{ ${props.join("; ")}${chance(0.08) ? "; [name: string]: unknown" : ""} }`;
	};
	const each = name => {
		const how = rand();
		const body = how < 0.2 ? `${shape()} | ${shape()}` : how < 0.35 ? `(K extends 1 | 2 | 3 ? ${shape()} : ${shape()})` : how < 0.43 ? `${shape()} & ${shape()}` : shape();
		return `type ${name}<K> = K extends unknown ? ${body} : never;`;
	};
	const types = `${each("Left")} ${each("Right")}`;
	const size = () => numbers(chance(0.15) ? 5 : 14 + Math.floor(rand() * 16));
	const [left, right] = [`Left<${size()}>`, `Right<${size()}>`];
	const T = `${chance(0.5) ? "const " : ""}T extends`;
	const [taker, nested] = pick([
		[`<${T} ${left}>(what: T & ${right}) => T`],
		[`<${T} { [name: string]: ${left} }>(what: T & Checked<T>) => T`, `type Checked<B> = { [N in keyof B]: B[N] extends string ? B[N] : ${right} };`],
		[`<${T} ${left}>(what: T & (T extends string ? T : ${right})) => T`],
		[`<${T} ${left}, U extends ${right}>(what: T & U) => [T, U]`],
		[`<${T} ${left}>(what: (T & ${right}) | ${pick(["undefined", "string", "{ a: string }"])}, then?: (got: T) => void) => T`],
	]);
	const value = (name, depth) => fits.has(name) && chance(0.85) ? pick(fits.get(name)) : depth < 1 && chance(0.1) ? literal(depth + 1) : pick(ODD);
	/** Most of them have all that is asked for, and nothing else. */
	const careful = chance(0.7);
	const names = () => careful && fits.size > 0 ? [...fits.keys()].filter(name => needed.has(name) || chance(0.5)) : some(1, 4);
	const literal = (depth = 0) => `{ ${names().map(name => {
		if (careful) return `${name}: ${pick(fits.get(name) ?? ODD)}`;
		const how = rand();
		if (how < 0.04) return `["${name}"]: ${value(name, depth)}`;
		if (how < 0.08) return `${name}(v) { print(v); }`;
		if (how < 0.11) return `"${name}": ${value(name, depth)}`;
		if (how < 0.14) return `other: ${value(name, depth)}`;
		return how < 0.16 ? "...rest" : `${name}: ${value(name, depth)}`;
	}).join(", ")} }`;
	const given = nested ? `{ left: ${literal(1)}, right: ${literal(1)} }` : literal();
	const text = `${types} ${nested ?? ""} const take = undefined as never as ${taker}; const rest = { a: 3 } as const;`;
	return { text: `export function NAME(x: number, text: string) { ${text} return take(${given}); }`, about: `${text} take(${given})` };
}

/** The files of the table: a dozen cases drawn by chance each. */
export function files({ from, count, random }) {
	return Array.from({ length: count }, (_, i) => {
		const rand = random(from + i);
		return { name: `crossed ${from + i}`, head: HEAD, uses: Array.from({ length: CASES }, () => draw(rand)) };
	});
}
