// Calls of generic functions that work their types out from a nested literal with callbacks in it,
// for `matrix.mjs`: what a parameter wants is a mapped type, an intersection with an open
// conditional type, a union of shapes, or goes by a big union of keys. The type a callback's
// parameter gets shows in the Luau: `+` or `..`, how it is tested, `#`, a loop, a LuaTuple.
// Drawn by chance, without end.
import { HEAD } from "./places.mjs";

export const total = Infinity;

/** The kinds of value a callback can be given: the type, values of it, and uses of `v` that depend on it. */
const KINDS = {
	num: { type: "number", values: ["1", "x", "x++", "-x"], uses: ["v + 1", "v ? 1 : 2", "`${v}`", "v > 1", "!v", "v || 3", "[v, x]", "v === 1"] },
	str: { type: "string", values: ["\"a\"", "s", "`${x}`"], uses: ["v + 1", "v ? 1 : 2", "v.size()", "v + v", "!v", "v || \"z\"", "v.sub(1, 2)", "v === \"a\""] },
	bool: { type: "boolean", values: ["true", "x > 1"], uses: ["v ? 1 : 2", "!v", "v && x", "v || x", "`${v}`"] },
	arr: { type: "number[]", values: ["[1, x]", "xs", "[]"], uses: ["v.size()", "[...v, 1]", "v[0]", "v.map(y => y + 1)", "v.includes(1)", "v[x] ? 1 : 2", "v.isEmpty()"] },
	opt: { type: "number | undefined", values: ["1", "x", "undefined"], uses: ["v ?? 1", "v ? 1 : 2", "v === undefined", "v! + 1"] },
	either: { type: "number | string", values: ["1", "s"], uses: ["v ? 1 : 2", "typeIs(v, \"string\") ? v + \"a\" : v + 1", "`${v}`", "!v"] },
	map: { type: "Map<string, number>", values: ["new Map<string, number>()", "new Map([[\"a\", 1]])"], uses: ["v.get(\"a\")", "v.size()", "v.has(s) ? 1 : 2", "[...v]"] },
	set: { type: "Set<number>", values: ["new Set<number>()", "new Set([1, x])"], uses: ["v.has(1)", "v.size()", "[...v]"] },
	obj: { type: "{ n: number; t: string }", values: ["{ n: 1, t: \"a\" }", "{ n: x, t: s }"], uses: ["v.n + 1", "v.t + 1", "v.n ? v.t : 1", "{ ...v, n: 2 }"] },
	fun: { type: "(y: number) => number", values: ["y => y + 1", "(y: number) => y"], uses: ["v(1)", "v(x) + 1", "v(x) ? 1 : 2"] },
	tup: { type: "LuaTuple<[number, string]>", values: ["$tuple(1, \"a\")", "ft(x)"], uses: ["v[0]", "v[1] + 1", "[v[0], v[1]]"] },
	en: { type: "Enum.KeyCode", values: ["Enum.KeyCode.A", "Enum.KeyCode.B"], uses: ["v === Enum.KeyCode.A", "v.Name + 1", "v.Value + 1"] },
};
const SMALL = ["num", "str", "bool", "arr", "opt", "either", "obj"];

/** Names of slots: a few, and unions of many. */
const FEW = ["a", "b", "c"];
const many = n => Array.from({ length: n }, (_, i) => `k${i}`);
const union = names => names.map(k => `"${k}"`).join(" | ");

export function files({ from, count, random }) {
	return Array.from({ length: count }, (_, i) => {
		const rand = random((from + i) * 6151 + 29);
		const chance = p => rand() < p;
		const pick = list => list[Math.floor(rand() * list.length)];
		const some = (least, most) => least + Math.floor(rand() * (most - least + 1));
		const few = (list, least, most) => [...list].map(k => [rand(), k]).sort(([a], [b]) => a - b).slice(0, some(least, most)).map(([, k]) => k);
		const kind = () => pick(chance(0.6) ? SMALL : Object.keys(KINDS));

		/** What a callback does with its first parameter, called `v`. */
		const body = k => {
			const use = () => pick(KINDS[k].uses);
			const form = pick(["E", "E", "E", "S", "S", "T"]);
			if (form === "E") return use().replace(/^\{.*$/s, "($&)");
			if (form === "S") return `{ const w = ${use()}; use(w, v); return x; }`;
			return `{ if (${use()}) return ${use()}; return ${use()}; }`;
		};
		/** A callback as a property called `name`; `rest` are the names of further parameters. */
		const callback = (name, k, rest = "") => {
			const text = body(k);
			const block = text.startsWith("{") ? text : `{ return ${text}; }`;
			return pick([
				`${name}: v => ${text}`, `${name}: v => ${text}`, `${name}: (v${rest}) => ${text}`, `${name}: v => ${text}`,
				`${name}(v${rest}) ${block}`, `${name}: function (v${rest}) ${block}`, `${name}: (v = ${pick(KINDS[k].values)}) => ${text}`,
			]);
		};
		const value = k => pick(KINDS[k].values);
		const names = () => (chance(0.3) ? few(many(pick([8, 24, 60])), 1, 3) : few(FEW, 1, 3));
		const readonly = () => pick(["", "", "const "]);

		/** Each way to want something: `[declarations, call]`. */
		const WAYS = {
			/** The type of each slot from a value in it, for the callback beside it. */
			each() {
				const optional = pick(["", "?"]);
				const deep = chance(0.3);
				const item = `interface Item<T> { init: T; on${optional}: (v: T, k: string) => unknown; ${deep ? "more?: { on: (v: T[]) => unknown }; " : ""}}`;
				const wants = pick(["{ [K in keyof S]: Item<S[K]> }", "{ readonly [K in keyof S]: Item<S[K]> }", "{ [K in keyof S]: Item<S[K]> } & { [K in keyof S]?: unknown }", "{ [K in keyof S]: Item<S[K]> | undefined }"]);
				const slots = names().map(n => {
					const k = kind();
					const parts = [`init: ${value(k)}`, callback("on", k, ", k")];
					if (chance(0.2)) parts.reverse();
					if (deep && chance(0.5)) parts.push(`more: { ${callback("on", "arr").replace(/v = [^)]*\)/, "v)")} }`);
					return `${n}: { ${parts.join(", ")} }`;
				});
				return [`${item} function make<${readonly()}S extends object>(spec: ${wants}): S { return spec as never; }`, `make({ ${slots.join(", ")} })`];
			},
			/** The literal's own type, held to a mapped type of open conditions. */
			checked() {
				const k = pick(["num", "str", "arr", "either", "obj"]);
				const bound = `interface Item { init: unknown; on?: (v: ${KINDS[k].type}) => unknown }`;
				const check = pick([
					"type Check<S> = { [K in keyof S]: S[K] extends { on: (v: infer V) => unknown } ? ([V] extends [never] ? \"never\" : unknown) : unknown };",
					"type Check<S> = { [K in keyof S]: [Exclude<keyof S[K], \"init\" | \"on\">] extends [never] ? unknown : `${K & string} has more` };",
					"type Check<S> = { [K in keyof S]: S[K] extends Item ? S[K] : never };",
					"type Check<S> = { [K in keyof S]: K extends \"zz\" ? never : { [P in keyof S[K]]: P extends keyof Item ? S[K][P] : `no ${P & string}` } };",
				]);
				const wants = pick(["S & Check<S>", "S & Check<S>", "Check<S> & S", "S & NoInfer<Check<S>>", "Check<S>"]);
				const slots = names().map(n => `${n}: { init: ${value(kind())}${chance(0.8) ? `, ${callback("on", k)}` : ""}${chance(0.1) ? ", other: 1" : ""} }`);
				return [`${bound} ${check} function make<${readonly()}S extends Record<string, Item>>(spec: ${wants}): S { return spec as never; }`, `make({ ${slots.join(", ")} })`];
			},
			/** Slots that go by their name, out of a union of keys. */
			named() {
				const all = chance(0.5) ? many(pick([12, 40, 90])) : FEW;
				const kinds = new Map(few(all, 2, 3).map(n => [n, kind()]));
				const rest = all.filter(n => !kinds.has(n));
				const slots = `interface Slots { ${[...kinds].map(([n, k]) => `${n}: ${KINDS[k].type};`).join(" ")} } type Keys = keyof Slots${rest.length > 0 ? ` | ${union(rest)}` : ""}; type Of<K> = K extends keyof Slots ? Slots[K] : boolean;`;
				const wants = pick([
					"{ [K in Keys]?: (v: Of<K>) => unknown }", "S & { [K in keyof S]: K extends Keys ? (v: Of<K>) => unknown : never }",
					"{ [K in keyof S]: K extends Keys ? (v: Of<K>) => unknown : never }", "{ [K in keyof S & Keys]: (v: Of<K>) => unknown }",
					"S & Partial<{ [K in Keys]: (v: Of<K>) => unknown }>",
				]);
				const given = [...kinds].map(([n, k]) => callback(n, k));
				if (rest.length > 0 && chance(0.5)) given.push(callback(pick(rest), "bool"));
				return [`${slots} function make<${readonly()}S${pick(["", "", " extends Partial<Record<Keys, unknown>>", " extends { [K in Keys]?: (v: Of<K>) => unknown }"])}>(spec: ${wants}): S { return spec as never; }`, `make({ ${given.join(", ")} })`];
			},
			/** Keys made of others, as `onA` of `a`. */
			spelled() {
				const kinds = new Map(few(FEW, 2, 3).map(n => [n, kind()]));
				const slots = `interface Slots { ${[...kinds].map(([n, k]) => `${n}: ${KINDS[k].type};`).join(" ")} }`;
				const [wants, name] = pick([
					["{ [K in keyof T as `on${Capitalize<K & string>}`]?: (v: T[K]) => unknown }", n => `on${n.toUpperCase()}`],
					["{ [K in `${keyof T & string}/${\"in\" | \"out\"}`]?: K extends `${infer N}/${string}` ? (v: T[N & keyof T]) => unknown : never }", n => `"${n}/${pick(["in", "out"])}"`],
				]);
				return [`${slots} type On<T> = ${wants}; function make<T>(t: T, on: On<T>) { use(t, on); }`, `make${pick(["", "<Slots>"])}(${pick(["{} as Slots", "u as Slots"])}, { ${[...kinds].map(([n, k]) => callback(name(n), k)).join(", ")} })`];
			},
			/** One of several shapes, told apart by a member, in a list or a record or alone. */
			shapes() {
				const kinds = few(Object.keys(KINDS), 2, 5);
				const mark = pick(["kind", "is"]);
				const shape = kinds.map(k => `{ ${mark}: "${k}"; on: (v: ${KINDS[k].type}) => unknown; init?: ${KINDS[k].type} }`).join(" | ");
				const one = () => {
					const k = pick(kinds);
					const parts = [`${mark}: "${k}"`, callback("on", k)];
					if (chance(0.4)) parts.push(`init: ${value(k)}`);
					if (chance(0.3)) parts.reverse();
					return `{ ${parts.join(", ")} }`;
				};
				const [wants, given] = pick([
					["S[]", () => `[${one()}, ${one()}]`], ["S", one], ["Record<string, S>", () => `{ a: ${one()}, b: ${one()} }`],
					["S & { [K in keyof S]: unknown }", one], ["readonly [S, ...S[]]", () => `[${one()}, ${one()}]`], ["() => S", () => `() => (${one()})`],
				]);
				return [`type Shape = ${shape}; function make<${readonly()}S extends Shape>(spec: ${wants}): S { return spec as never; }`, `make(${given()})`];
			},
			/** What each step gives goes to the next. */
			steps() {
				const n = some(2, 3);
				const kinds = Array.from({ length: n }, kind);
				const uses = [];
				const [decls, call] = pick([
					["interface Chain<S> { add<K extends string, V>(k: K, v: V): Chain<S & Record<K, V>>; done(back: (all: S) => unknown): void } const make = u as Chain<{}>;",
						() => `make${kinds.map((k, j) => `.add("${FEW[j]}", ${value(k)})`).join("")}.done(all => { ${kinds.map((k, j) => `const v${j} = all.${FEW[j]}; use(${pick(KINDS[k].uses).replace(/\bv\b/g, `v${j}`)});`).join(" ")} })`],
					["interface Pipe<T> { to<U>(back: (v: T) => U): Pipe<U>; get(): T } function make<T>(v: T) { return u as Pipe<T>; }",
						() => `make(${value(kinds[0])})${kinds.map((k, j) => `.to(v => { use(${pick(KINDS[k].uses)}); return ${j + 1 < n ? `(${value(kinds[j + 1])}) as ${KINDS[kinds[j + 1]].type}` : "v"}; })`).join("")}.get()`],
				]);
				uses.push(call());
				return [decls, uses[0]];
			},
			/** Inside a generic function, where the condition stays open. */
			open() {
				const [k, l] = [pick(["num", "arr", "obj"]), pick(["str", "bool", "either"])];
				const type = pick([
					`T extends string ? ${KINDS[k].type} : ${KINDS[l].type}`, `T extends string ? { v: ${KINDS[k].type} } : { v: ${KINDS[k].type}; w: 1 }`,
					`T extends string ? { v: ${KINDS[k].type} } : never`,
				]);
				const inner = type.includes("{ v:");
				const param = pick([`v: T & (${type})`, `v: { a: T } & (${type})`, `v: ${type}`, `v: (${type}) & { b: number }`]);
				const access = inner ? "v.v" : "v";
				const text = pick(KINDS[k].uses).replace(/\bv\b/g, access);
				return [`function made<T extends ${pick(["string | number", "unknown", "string"])}>(${param}) { ${chance(0.5) ? `use(${text});` : `const w = ${text}; use(w);`} return ${access}; }`, "made"];
			},
			/** Literals in literals, each level mapped by the one type. */
			nested() {
				const k = kind();
				const l = kind();
				const type = pick([
					"type Deep<S> = { [K in keyof S]: S[K] extends { on: (v: infer V) => unknown } ? { init: V; on: (v: V) => unknown } : Deep<S[K]> };",
					"type Deep<S> = S extends (...args: never[]) => unknown ? S : S extends object ? { [K in keyof S]: Deep<S[K]> } : S;",
				]);
				const typed = `(v: ${KINDS[k].type})`;
				return [`${type} function make<${readonly()}S>(spec: ${pick(["S & Deep<S>", "Deep<S>", "S"])}): Deep<S> { return spec as never; }`,
					`make({ a: { b: { init: ${value(k)}, on: ${typed} => ${body(k)} }, c: { d: { init: ${value(l)}, on: (v: ${KINDS[l].type}) => ${body(l)} } } } })`];
			},
			/** Each element of a list by its own type. */
			listed() {
				const kinds = Array.from({ length: some(1, 3) }, kind);
				const [type, one] = pick([
					["{ init: T; on: (v: T) => unknown }", k => `{ init: ${value(k)}, ${callback("on", k)} }`],
					["readonly [T, (v: T) => unknown]", k => `[${value(k)}, v => ${body(k)}]`],
				]);
				const wants = pick(["{ [I in keyof T]: Item<T[I]> }", "readonly [...{ [I in keyof T]: Item<T[I]> }]", "[...{ [I in keyof T]: Item<T[I]> }]"]);
				const spread = chance(0.4);
				return [`type Item<T> = ${type}; function make<${readonly()}T extends readonly unknown[]>(${spread ? "..." : ""}spec: ${wants}): T { return spec as never; }`,
					`make(${spread ? "" : "["}${kinds.map(one).join(", ")}${spread ? "" : "]"})`];
			},
			/** A literal that a type is held to, or that is written with one. */
			held() {
				const kinds = new Map(few(FEW, 2, 3).map(n => [n, kind()]));
				const all = `{ ${[...kinds].map(([n, k]) => `${n}: (v: ${KINDS[k].type}) => unknown;`).join(" ")} }`;
				const literal = `{ ${[...kinds].map(([n, k]) => callback(n, k)).join(", ")} }`;
				const wants = pick(["All", "Partial<All>", "Pick<All, keyof All>", "All & Record<string, unknown>", "All | { zz: 1 }", "{ [K in keyof All]: All[K] }", "Readonly<All> & { zz?: 1 }"]);
				return [`interface All ${all}`, pick([
					`(${literal} satisfies ${wants})`, `(${literal} as ${wants})`, `((): ${wants} => (${literal}))()`, `same<${wants}>(${literal})`,
					`(x > 1 ? ${literal} as ${wants} : undefined)`,
				])];
			},
			/** Which signature takes the callbacks shows in what their parameters are. */
			either() {
				const [k, l] = few(Object.keys(KINDS), 2, 2);
				const signature = m => pick([`make(spec: { is: "${m}"; on: (v: ${KINDS[m].type}) => unknown }): "${m}"`, `make<T extends { is: "${m}" }>(spec: T & { on: (v: ${KINDS[m].type}, all: T) => unknown }): T`]);
				const given = pick([k, l]);
				return [`function ${signature(k)}; function ${signature(l)}; function make(spec: unknown) { return spec as never; }`, `make({ is: "${given}", ${callback("on", given)} })`];
			},
			/** Devices, keys and slots: records of unions of shapes that go by an enum's name, checked property by property. */
			bound() {
				const devices = { Pad: ["ButtonA", "ButtonB", "ButtonX", "ButtonY"], Keys: ["A", "B", "C", "D", "E", "F", "G", "Space", "Return"] };
				const keys = names => names.map(n => `Enum.KeyCode.${n}`).join(" | ");
				const decls = [
					`interface Devices { ${Object.entries(devices).map(([d, names]) => `${d}: ${keys(names)};`).join(" ")} }`,
					"interface Shapes<K> { Bool: K | { KeyCode: K; on?: (v: boolean, key: K) => unknown }; Line: { Up: K; Down: K; on?: (v: number, key: K) => unknown } | { KeyCode: K; Scale?: number; on?: (v: number, key: K) => unknown } }",
					"type Any = Devices[keyof Devices]; type AllKeys<U> = U extends unknown ? keyof U : never;",
					"type Slot<X, D, A extends keyof Shapes<Any>> = D extends keyof Devices ? X extends Shapes<Devices[D]>[A] ? ([Exclude<keyof X, AllKeys<Shapes<Any>[A]>>] extends [never] ? unknown : X extends object ? { [P in keyof X]: P extends AllKeys<Shapes<Any>[A]> ? unknown : `${P & string} is no slot` } : unknown) : Shapes<Devices[D]>[A] : `${D & string} is no device`;",
					`function make<const B extends Record<string, Shapes<Any>[A]${pick(["", " | { readonly [p: string]: unknown }"])}>, A extends keyof Shapes<Any> = keyof Shapes<Any>>(is: A, spec: B & { [D in keyof B]: Slot<B[D], D, A> }): B { return spec as never; }`,
				];
				const line = chance(0.6);
				const on = () => (chance(0.7) ? `, ${callback("on", line ? "num" : "bool").replace(/\(v = [^)]*\)/, "v")}` : "");
				const slot = d => {
					const key = () => `Enum.KeyCode.${pick(devices[chance(0.95) ? d : pick(Object.keys(devices))])}`;
					if (!line) return chance(0.4) ? key() : `{ KeyCode: ${key()}${on()} }`;
					return chance(0.5) ? `{ Up: ${key()}, Down: ${key()}${on()} }` : `{ KeyCode: ${key()}${chance(0.4) ? ", Scale: 2" : ""}${on()} }`;
				};
				return [decls.join(" "), `make("${line ? "Line" : "Bool"}", { ${few(Object.keys(devices), 1, 2).map(d => `${d}: ${slot(d)}`).join(", ")}${chance(0.05) ? ", Other: 1" : ""} })`];
			},
		};
		const uses = Array.from({ length: 60 }, () => {
			const way = pick(Object.keys(WAYS));
			const [decls, call] = WAYS[way]();
			const text = `${decls} ${pick(["use(C);", "const r = C; use(r);", "C;", "return C;"]).replace("C", () => call)}`;
			return { text: `export function NAME(x: number, s: string, u: unknown, o: O, xs: number[]) { ${text} }`, about: `${way}: ${text}` };
		});
		return { name: `wants ${from + i}`, head: HEAD, uses };
	});
}
