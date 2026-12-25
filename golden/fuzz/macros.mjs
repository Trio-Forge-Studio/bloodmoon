// A seeded generator of programs that define macros of their own for Flamework's transformer, and
// call them wherever a call can stand. `flamework.mjs` compares what comes out.
import { random } from "./gen.mjs";

/** The types a program can name. `guard: false` ones have no guard, `id: false` ones no identifier; `parts` are object types. */
const DECLARED = {
	Alpha: { text: "export interface Alpha { hp: number; name?: string }", parts: true },
	Beta: { text: "export interface Beta<T> { value: T; list: T[] }", args: 1, parts: true },
	Gamma: { text: "export type Gamma = \"a\" | \"b\" | 3;", id: false },
	Delta: { text: "export type Delta = { extra: boolean } & { more?: Vector3 };", parts: true, id: false },
	Pair: { text: "export type Pair = [first: string, second: number];", id: false },
	Call: { text: "export type Call = (amount: number, label?: string) => void;", id: false },
	Model3: { text: "export type Model3 = Model & { Handle: Part; Gui: SurfaceGui & { Frame: Frame } };", id: false },
	Thing: { text: "export class Thing { public size = 1; }", guard: false },
	Holder: { text: "export class Holder<T> { constructor(public held: T) {} }", args: 1, guard: false },
	Mode: { text: "export enum Mode { Off, On = \"on\" }" },
	Deep: { text: "export interface Deep { inner: { at: CFrame; tags: Set<string> }; by: Map<string, number>; [key: string]: unknown }" },
};
const PLAIN = ["string", "number", "boolean", "\"lit\"", "12", "true", "undefined", "unknown", "Part", "Vector3", "Enum.Material", "Instance"];

export function macros(seed, { described = false, skip = [] } = {}) {
	const next = random(seed * 2654435761);
	const chance = p => next() < p;
	const int = n => Math.floor(next() * n);
	const pick = list => list[int(list.length)];
	const some = (list, n) => list.map(x => [next(), x]).sort((x, y) => x[0] - y[0]).slice(0, n).map(x => x[1]);

	// ---- the files, and what each of them needs from another

	const files = { main: [], lib: [], mid: [] };
	const imports = { main: new Set(), lib: new Set() };
	const libs = new Map(); // The names `lib` exports, by those `main` uses.
	const through = pick(["lib", "lib", "mid"]);
	const starred = chance(0.12);
	let count = 0;
	const fresh = word => `${word}${++count}`;
	/** Declares `name`, in the file asked for, and gives the name `main` has for it. */
	const place = (name, text, where) => {
		files[where].push(text);
		if (where === "main") return name;
		const own = !starred && chance(0.25) ? fresh(name) : name;
		libs.set(own, name);
		return starred ? `lib.${name}` : own;
	};
	const need = (where, module, name) => imports[where].add(`${module}:${name}`);
	const modding = where => (need(where, "@flamework/core", "Modding"), "Modding");

	// ---- types

	const types = some(Object.keys(DECLARED), 2 + int(3)).map(name => {
		const where = chance(0.5) ? "lib" : "main";
		return { ...DECLARED[name], name, where, main: place(name, DECLARED[name].text, where) };
	});
	/** A type as `where` writes it. `guard` leaves out what has no guard, `named` what has no
	 * identifier, and `within` parts that have none. */
	const type = (where, { guard = true, named = false, within = false, parts = false, depth = 2 } = {}) => {
		const known = types.filter(t => (t.where === "lib" || where === "main") && (!guard || t.guard !== false) && (!named || t.id !== false) && (!parts || t.parts) && (!within || t.name !== "Deep"));
		if (known.length > 0 && chance(0.55)) {
			const t = pick(known);
			const name = where === "main" ? t.main : t.name;
			return t.args ? `${name}<${type(where, { guard, named: true, depth: depth - 1 })}>` : name;
		}
		if (parts || (!named && depth > 0 && chance(0.5))) {
			const inner = () => type(where, { guard, named: within, depth: depth - 1 });
			const shapes = parts || chance(0.4)
				? [() => `{ at: ${inner()}; or?: ${inner()} }`, () => `{ "odd-key": ${inner()}; 1: ${inner()} }`, () => `{ only: ${inner()} }`]
				: [
					() => `${inner().replace(/^(.* [|&] .*)$/, "($1)")}[]`,
					() => `${inner()} | undefined`,
					() => `${inner()} | ${inner()}`,
					() => `[${inner()}, ${inner()}]`,
					() => `Map<string, ${inner()}>`,
					() => `ReadonlySet<${pick(["string", "number", "Part"])}>`,
					() => `Record<string, ${inner()}>`,
					() => `{ readonly a: ${inner()} } & { b: ${inner()} }`,
				];
			return pick(shapes)();
		}
		return pick(named ? PLAIN.filter(t => t !== "Enum.Material") : PLAIN);
	};

	// ---- what the parameters of a macro ask for

	/** One of Flamework's own requests about `t`, a type parameter or a type. */
	const basic = (where, p, t = p.name) => {
		const m = modding(where);
		const about = pick((p.isClass ? ["id", "text"] : p.kind === "list" || p.kind === "call" ? ["guard", "text"] : ["id", "id", "guard", "guard", "text", "many"]).filter(k => !skip.includes(k)));
		// What it asks is remembered: calls give a type that has it, but for a few.
		if (chance(0.3)) return pick([
			() => `${m}.Caller<"${pick(["line", "character", "width", "text"])}">`,
			() => `${m}.CallerMany<"line" | "text">`,
			() => `${m}.Obfuscate<"${pick(["a", "b"])}">`,
		])();
		if (about === "id" || about === "many") p.id = true;
		if (about === "guard" || about === "many") p.guard = true;
		if (about !== "many") return `${m}.Generic<${t}, "${about}">`;
		return pick([
			() => `${m}.GenericMany<${t}, "id">`,
			() => `${m}.GenericMany<${t}, ${skip.includes("text") ? "" : "\"text\" | "}"id">`,
			() => `${m}.GenericMany<${t}, "guard" | "id">`,
		])();
	};
	const many = (where, p, depth = 1) => {
		const m = modding(where);
		const item = () => (depth > 0 && chance(0.25) ? inside(where, p, depth - 1) : chance(0.25) ? pick(["\"word\"", "7", "true", "false", "undefined"]) : basic(where, p));
		const inside = (w, q, d) => {
			const mapped = q.kind === "parts" || q.kind === "class";
			const of = q.kind === "class" ? `Shape<${q.name}>[0]` : q.name;
			const each = t => {
				const about = pick(["guard", "guard", "id", "text"].filter(k => !skip.includes(k)));
				if (about === "id") q.within = true;
				if (about === "guard" && q.kind !== "class") q.guard = true;
				return `${m}.Generic<${t}, "${about}">`;
			};
			const choices = [
				() => `{ one: ${item()}; two: ${item()} }`,
				() => (chance(0.2) ? `{ one: ${item()}; two?: ${item()} }` : `{ one: ${item()}; 2: ${item()} }`),
				() => `[${item()}, ${item()}]`,
				() => `[]`,
				() => `{ "with space": ${item()} }`,
				() => `${q.name} extends string ? "text" : { other: ${item()} }`,
				() => `${q.name} extends object ? ${basic(w, q)} : "plain"`,
				() => basic(w, q),
			];
			if (mapped) {
				choices.push(
					() => `{ [K in keyof ${of}]${chance(0.8) ? "-?" : ""}: ${each(`${of}[K]`)} }`,
					() => `Required<{ [K in keyof ${of}]: ${each(`${of}[K]`)} }>`,
					() => `{ [K in keyof ${of}]-?: [K, ${m}.Generic<${of}[K], "${skip.includes("text") ? "guard" : "text"}">] }`,
					() => `(keyof ${of})[]`,
				);
			}
			if (q.kind === "class") choices.push(() => `{ attributes: ${m}.Generic<Shape<${q.name}>[0], "guard">; instance: ${m}.Generic<Shape<${q.name}>[1], "guard"> }`);
			if (q.kind === "list") choices.push(() => `{ [K in keyof ${q.name}]: ${m}.Generic<${q.name}[K], "guard"> }`, () => `${m}.TupleLabels<${q.name}>`);
			if (q.kind === "call") choices.push(() => `${m}.TupleLabels<Parameters<${q.name}>>`, () => `{ [K in keyof Parameters<${q.name}>]: ${m}.Generic<Parameters<${q.name}>[K], "guard"> }`);
			return pick(choices)();
		};
		return inside(where, p, depth);
	};
	/** The type of a parameter that the transformer fills in, and the declarations it goes through. */
	const asked = (where, p) => {
		if (chance(0.4)) return chance(0.15) ? `string | ${basic(where, p)}` : basic(where, p);
		const shape = many(where, p);
		if (!chance(0.35)) return `${modding(where)}.Many<${shape}>`;
		const name = fresh("Meta");
		const bound = p.bound ? ` extends ${p.bound}` : "";
		// An alias may be of the whole, or of what is in it.
		const outer = chance(0.5);
		files[where].push(`export type ${name}<${p.name}${bound}> = ${outer ? `Modding.Many<${shape}>` : shape};`);
		return outer ? `${name}<${p.name}>` : `Modding.Many<${name}<${p.name}>>`;
	};

	// ---- macros

	/** The type parameter of a macro: its bound, and the types that go in its place. */
	const parameter = (where, kinds) => {
		const kind = pick(kinds);
		const name = pick(["T", "T", "U"]);
		const p = { kind, name, id: false, guard: false, within: false };
		const odd = chance(0.06);
		const fits = () => (odd ? {} : { guard: p.guard, named: p.id, within: p.within });
		if (kind === "parts") return Object.assign(p, { bound: chance(0.7) ? "object" : undefined, give: w => type(w, { ...fits(), parts: true, depth: p.id ? 0 : 2 }) });
		if (kind === "list") return Object.assign(p, { bound: "unknown[]", give: w => pick([`[${type(w)}, ${type(w)}]`, `[a: ${type(w)}, b: ${type(w)}]`, "[]"]) });
		if (kind === "call") return Object.assign(p, { bound: "(...args: never[]) => unknown", give: w => pick([`(value: ${type(w)}, last?: ${type(w)}) => void`, `() => ${type(w)}`]) });
		return Object.assign(p, { kind: "any", bound: undefined, base: chance(0.15) ? type(where, { named: true }) : undefined, give: w => type(w, fits()) });
	};
	const written = p => `<${p.name}${p.bound ? ` extends ${p.bound}` : ""}${p.base ? ` = ${p.base}` : ""}>`;
	/** The parameters of a macro and what a call can give for those before the ones asked for. */
	const signature = (where, p) => {
		const before = chance(0.35) ? [pick([["tag: string", "\"tag\""], ["order: number", "1"], ["config?: { size: number }", "{ size: 2 }"], ["back: () => void", "() => print(\"in\")"]])] : [];
		const metas = chance(0.25) ? ["meta", "more"] : ["meta"];
		const after = chance(0.12) ? ["last?: number"] : [];
		if (chance(0.08)) return { params: [...before.map(b => b[0]), `...metas: [${metas.map(m => `${m}?: ${asked(where, p)}`).join(", ")}]`].join(", "), before, uses: "metas" };
		return { params: [...before.map(b => b[0]), ...metas.map(m => `${m}?: ${asked(where, p)}`), ...after].join(", "), before, uses: metas.join(", ") };
	};
	const DOC = "/** @metadata macro */";
	/** Each gives how the call begins; `isNew` is for classes. */
	const callee = () => {
		const where = chance(0.5) ? "lib" : "main";
		const p = parameter(where, ["any", "any", "any", "parts", "parts", "list", "call"]);
		const { params, before, uses } = signature(where, p);
		const name = fresh("macro");
		const t = written(p);
		const body = `{ return [${uses}] as unknown; }`;
		const out = { p, before, where, isNew: false, optional: false };
		const form = pick(["function", "function", "arrow", "arrow", "expression", "static", "method", "field", "object", "typed", "overload", "space", "class", "nested"]);
		out.form = form;
		if (form === "function") return { ...out, name: place(name, `${DOC}\nexport function ${name}${t}(${params}) ${body}`, where) };
		if (form === "arrow") return { ...out, name: place(name, `${DOC}\nexport const ${name} = ${t}(${params}) => ${chance(0.5) ? body : `[${uses}] as unknown`};`, where) };
		if (form === "expression") return { ...out, name: place(name, `${DOC}\nexport const ${name} = function ${t}(${params}) ${body};`, where) };
		if (form === "static") return { ...out, name: `${place(`C${name}`, `export class C${name} {\n\t${DOC}\n\tstatic go${t}(${params}) ${body}\n}`, where)}${pick([".go", ".go", "[\"go\"]"])}` };
		if (form === "method" || form === "field") {
			const cls = place(`C${name}`, `export class C${name} {\n\t${DOC}\n\t${form === "method" ? `go${t}(${params}) ${body}` : `go = ${t}(${params}) => [${uses}] as unknown;`}\n}`, where);
			const held = fresh("held");
			const maybe = chance(0.3);
			files.main.push(maybe ? `const ${held} = (1 as number) > 0 ? new ${cls}() : undefined;` : `const ${held} = new ${cls}();`);
			return { ...out, name: `${held}${maybe ? "?." : "."}go` };
		}
		if (form === "object") return { ...out, name: `${place(name, `export const ${name} = {\n\t${DOC}\n\t${chance(0.5) ? `go${t}(${params}) ${body},` : `go: ${t}(${params}) => [${uses}] as unknown,`}\n};`, where)}.go` };
		if (form === "typed") {
			files[where].push(`export interface I${name} {\n\t${DOC}\n\tgo${t}(${params}): unknown;\n}`);
			return { ...out, name: `${place(name, `export const ${name} = { go: (...args: unknown[]) => args } as unknown as I${name};`, where)}.go` };
		}
		if (form === "overload") return { ...out, name: place(name, `export function ${name}(first: Map<string, number>): number;\n${DOC}\nexport function ${name}${t}(${params}): unknown;\nexport function ${name}(...args: unknown[]) { return args as never; }`, where) };
		if (form === "space") return { ...out, name: `${place(`N${name}`, `export namespace N${name} {\n\t${DOC}\n\texport function go${t}(${params}) ${body}\n}`, where)}.go` };
		if (form === "nested") return { ...out, name: `${place(name, `export const ${name} = {\n\tdeep: {\n\t\t${DOC}\n\t\tgo${t}(${params}) ${body},\n\t},\n};`, where)}.deep.go` };
		return { ...out, isNew: true, name: place(`C${name}`, `${DOC}\nexport class C${name}${t} {\n\tpublic held?: ${p.name};\n\tconstructor(${params}) { print(${uses}); }\n}`, where) };
	};
	const callees = Array.from({ length: 1 + int(3) }, callee);
	/** A call of one of them. */
	const call = (depth = 1) => {
		const c = pick(callees);
		const args = c.before.map(([, given]) => (given === "\"tag\"" && depth > 0 && chance(0.4) ? `\`\${${call(depth - 1)}}\`` : given));
		if (args.length === c.before.length && chance(0.1)) args.push("undefined");
		const gives = c.p.base && chance(0.5) ? "" : `<${c.p.give("main")}>`;
		return `${c.isNew ? "new " : ""}${c.name}${gives}(${chance(0.05) ? "\n\t" : ""}${args.join(", ")})`;
	};

	// ---- decorators

	const decorators = { class: [], method: [], field: [] };
	if (chance(0.6)) {
		const where = chance(0.5) ? "lib" : "main";
		const shapes = chance(0.7);
		files[where].push("export abstract class Owner<A extends object = {}, I extends Instance = Instance> { public attributes!: A; public instance!: I; }");
		if (where === "lib") libs.set("Owner", "Owner");
		// Another file has to say what it extends by the name it has there.
		const owner = where === "lib" && starred ? "lib.Owner" : "Owner";
		if (shapes) files[where].push("export type Shape<T> = T extends Owner<infer A, infer I> ? [A, I] : [{}, Instance];");
		const p = { kind: shapes ? "class" : "any", name: "T", bound: "object", isClass: true };
		for (const kind of ["class", "method", "field"]) {
			if (kind !== "class" && !chance(0.5)) continue;
			const { params, before, uses } = signature(where, kind === "class" ? p : { ...p, kind: "any" });
			const name = fresh("Mark");
			const target = {
				class: "(target: abstract new (...args: never[]) => T)",
				method: "(target: T, key: string, how: unknown)",
				field: "(target: T, key: string)",
			}[kind];
			const inner = `${target} => print(target, ${uses})`;
			const text = chance(0.5) ? `export const ${name} = <T extends object>(${params}) => ${inner};` : `export function ${name}<T extends object>(${params}) {\n\treturn ${inner};\n}`;
			decorators[kind].push({ name: place(name, `${DOC}\n${text}`, where), before });
		}
		decorators.owner = owner;
	}
	const plainMark = () => {
		if (!decorators.plain) decorators.plain = place("Plainly", "export function Plainly(...held: unknown[]) {\n\treturn (target: object, key?: string, how?: unknown) => print(target, key, held);\n}", chance(0.5) ? "lib" : "main");
		return `@${decorators.plain}(${chance(0.7) ? call() : "1"})`;
	};
	const marks = kind => {
		const out = [];
		for (const d of decorators[kind]) if (chance(0.7)) out.push(`@${d.name}(${d.before.map(b => b[1]).join(", ")})`);
		if (chance(0.25)) out.push(plainMark());
		if (described && chance(0.35)) {
			if (!decorators.ours) decorators.ours = {};
			decorators.ours[kind] ??= (need("main", "@flamework/core", "Modding"), files.main.push(`/** @metadata ${{ class: "flamework:implements flamework:parameters", method: "flamework:parameters", field: "flamework:type" }[kind]} */\nexport const Ours${kind} = Modding.createMetaDecorator<[held?: unknown]>("${{ class: "Class", method: "Method", field: "Property" }[kind]}");`), `Ours${kind}`);
			out.push(`@${decorators.ours[kind]}(${chance(0.5) ? call() : ""})`);
		}
		return some(out, out.length);
	};
	const classes = () => {
		let base;
		for (let i = 0; i < 1 + int(2); i++) {
			const name = fresh("Made");
			const up = base ?? (decorators.owner && chance(0.8) ? `${decorators.owner}<${type("main", { parts: true })}, ${pick(["Part", "Instance", "Model & { Handle: Part }"])}>` : undefined);
			const members = [];
			if (chance(0.5)) members.push(`${marks("field").map(m => `${m}\n\t`).join("")}public first = ${chance(0.6) ? call() : "1"};`);
			if (chance(0.3)) members.push(`static readonly fixed = ${call()};`);
			if (chance(0.4)) members.push(`${marks("method").map(m => `${m}\n\t`).join("")}public act(by = ${chance(0.6) ? call() : "2"}) {\n\t\treturn ${chance(0.5) ? call() : "by"};\n\t}`);
			if (chance(0.15)) members.push(`static {\n\t\tprint(${call()});\n\t}`);
			files.main.push(`${marks("class").map(m => `${m}\n`).join("")}export class ${name}${up ? ` extends ${up}` : ""} {\n${members.map(m => `\t${m}\n`).join("")}}`);
			base = chance(0.6) ? name : undefined;
		}
	};
	if (decorators.owner || chance(0.4)) classes();

	// ---- the other places of a call

	const PLACES = [
		() => `print(${call()});`,
		() => `print(${call()}, ${call()});`,
		() => `export const ${fresh("kept")} = ${call()};`,
		() => `export function ${fresh("inside")}(a: unknown, b = ${call()}) {\n\tif (a === ${call()}) return ${call()};\n\treturn b;\n}`,
		() => `export const ${fresh("closure")} = () => ${call()};`,
		() => `print([${call()}, ...[${call()}]], { a: ${call()}, ["b"]: ${call()} });`,
		() => `print({ [\`\${${call()}}\`]: 1 });`,
		() => `{\n\tconst { a = ${call()} } = {} as { a?: unknown };\n\tprint(a);\n}`,
		() => `for (const x of [${call()}]) print(x, ${call()});`,
		() => `while (${call()} === undefined) break;`,
		() => `switch (${call()} as unknown) {\n\tcase ${call()}:\n\t\tprint("same");\n}`,
		() => `print((${call()} as unknown) ?? ${call()});`,
		() => `print(true && ${call()}, (1 as number) > 0 ? ${call()} : ${call()});`,
		() => `print(${call()} as never, (${call()})!, ${call()} satisfies unknown);`,
		() => `export namespace ${fresh("Space")} {\n\texport const held = ${call()};\n}`,
		() => `export async function ${fresh("later")}() {\n\treturn ${call()};\n}`,
		() => `export function* ${fresh("each")}() {\n\tyield ${call()};\n}`,
		() => `try {\n\tprint(${call()});\n} catch (e) {\n\tthrow ${call()};\n}`,
		() => `// Before it.\nprint(/* inside */ ${call()}); // After it.`,
		() => `export const ${fresh("inner")} = class {\n\tpublic a = ${call()};\n};`,
	];
	for (let i = 0; i < 1 + int(4); i++) files.main.push(pick(PLACES)());

	// ---- and the whole

	const lines = where => {
		const by = new Map();
		for (const entry of imports[where]) {
			const at = entry.lastIndexOf(":");
			by.set(entry.slice(0, at), [...(by.get(entry.slice(0, at)) ?? []), entry.slice(at + 1)]);
		}
		return [...by].map(([module, names]) => `import { ${names.join(", ")} } from "${module}";`);
	};
	const out = {};
	const top = lines("main");
	if (files.lib.length > 0) {
		if (starred) top.push(`import * as lib from "./${through}";`);
		else if (libs.size > 0) top.push(`import { ${[...libs].map(([own, name]) => (own === name ? name : `${name} as ${own}`)).join(", ")} } from "./${through}";`);
		out.lib = [...lines("lib"), ...files.lib, ""].join("\n");
		if (through === "mid") out.mid = "export * from \"./lib\";\n";
	}
	out.main = [...top, ...files.main, "export {};", ""].join("\n");
	return out;
}
