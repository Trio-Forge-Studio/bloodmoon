// Small programs at random whose files name each other in circles, for `dealt.mjs`.
// Two to four files have enums, classes, interfaces, functions, constants and types, few of which say their type.
// These are made one member at a time, and each member asks for some that were made before it, mostly of another
// file. So two enums or two classes can need each other while each member of theirs has its answer, whichever is asked
// first: nearly all programs are right. In every fifth, a first member asks for a last one, which has no answer.
// What else a checker can remember of one file and use for the next has its own makers: generic types that lead to each
// other with another argument, tuples of Luau that an interface extends, bounds that leave nothing, unions with a class
// of the library, lists written in more than one place. Each program has some of the makers only, so that those meet.
// The Luau of the lines at the end of each file hangs on the types: `+`, `for`, an index, a test, which overload it is.
import { random } from "../scripts/random.mjs";

// A type, as far as is needed to use a value of it: a number, a string, a boolean, or one of these made of others.
// `P` is a tuple of Luau, `X` something that nothing is known of.
const [N, S, B, P, X] = ["N", "S", "B", "P", "X"].map(k => ({ k }));
/** The same, of which some can be spread. */
const Y = { k: "X", spreads: true };
const list = of => ({ k: "L", of });
const map = of => ({ k: "M", of });
const func = of => ({ k: "F", of });
const object = fields => ({ k: "O", fields });
const instance = box => ({ k: "I", box });

/**
 * The files of program `number`, as pairs of a name and a text. The same number makes the same program. `given` are the makers
 * to use, to look for one thing only.
 */
export function ring(number, given) {
	const { below, pick } = random(number * 7919);
	const size = 2 + below(3);
	const stems = ["a", "b", "c", "d"].slice(0, size);
	const chance = percent => below(100) < percent;
	/** What has a name in a file: an enum, a class, a constant. Those of members get them one by one. */
	const boxes = [];
	/** What can be asked for: a constant, a function, a type, or a member. */
	const units = [];
	const add_box = (kind, letter, more = {}) => {
		const box = { kind, name: `${letter}${boxes.length}`, file: below(size), at: boxes.length, lines: [], ...more };
		boxes.push(box);
		return box;
	};
	for (const [name, text, of] of [
		["same", "<A>(x: A) { return x; }", t => t], ["list", "<A>(x: A) { return [x]; }", list], ["boxed", "<A>(x: A) { return { a: x }; }", t => object({ a: t })],
		["held", "<A>(x: A) { return () => x; }", func], ["part", "<A extends { a: unknown }>(x: A): A[\"a\"] { return x.a; }", undefined],
	]) add_box("generic", "g", { head: text, name, of });

	/** Whether code of `home` can name `box`: in one file, what comes first. */
	const sees = (home, box) => box === home || box.file !== home.file || box.at < home.at;
	/** A unit that `home` can name, most often one of another file. */
	const ask = (home, fits) => {
		const all = units.filter(u => u.box !== undefined && sees(home, u.box) && fits(u));
		const others = all.filter(u => u.box.file !== home.file);
		const from = others.length > 0 && chance(75) ? others : all;
		// Later ones ask for others themselves.
		return from.length === 0 ? undefined : from[Math.max(below(from.length), below(from.length))];
	};

	/** A value of a type. A test of `{} as T` is refused, and a call that gives a tuple needs a function of its own. */
	const value_of = (type, t) => t.k === "P" ? `({} as ${type})` : `made<${type}>()`;
	/** The members of an instance, with those of what its class extends. */
	const members = box => units.filter(u => u.of_instance && (u.box === box || box.base !== undefined && members(box.base).includes(u)));
	/** One step from a value of type `t` to another: its text and its type. */
	const step = (x, t) => {
		const ways = [
			[`[${x}]`, list(t)], [`{ a: ${x}, b: 1 }`, object({ a: t, b: N })], [`(() => ${x === "{" ? "1" : `(${x})`})`, func(t)], [`cond ? ${x} : ${x}`, t],
			[`same(${x})`, t], [`list(${x})`, list(t)], [`boxed(${x})`, object({ a: t })], [`held(${x})`, func(t)], [`new Map([["k", ${x}]])`, map(t)],
		];
		if (t.k === "N") ways.push([`${x} + 1`, N], [`\`\${${x}}!\``, S], [`${x} > 1`, B], [`cond ? ${x} : 0`, N]);
		if (t.k === "S") ways.push([`${x} + "z"`, S], [`${x}.size()`, N], [`cond ? ${x} : ""`, S]);
		if (t.k === "B") ways.push([`${x} ? 1 : 2`, N], [`${x} ? "p" : "q"`, S]);
		const out = [];
		if (t.k === "L") out.push([`${x}[0]`, t.of], [`${x}.size()`, N], [`${x}.map(y => y)`, t]);
		if (t.k === "M") out.push([`${x}.get("k")!`, t.of], [`${x}.size()`, N]);
		if (t.k === "F") out.push([`${x}()`, t.of], [`${x}()`, t.of]);
		if (t.k === "O") for (const [name, of] of Object.entries(t.fields)) out.push([`${x}.${name}`, of]);
		if (t.k === "O" && t.fields.a) out.push([`part(${x})`, t.fields.a]);
		if (t.k === "I") for (const u of members(t.box)) out.push([`${x}.${u.name}${u.call}`, u.t]);
		if (t.k === "P") out.push([`${x}[0]`, N], [`${x}[1]`, S]);
		return out.length > 0 && chance(65) ? pick(out) : pick(ways);
	};
	const literal = () => pick([[`${below(3)}`, N], ["\"s\"", S], ["true", B]]);
	const expression = (home, steps = below(3)) => {
		const u = chance(85) ? ask(home, () => true) : undefined;
		let [x, t] = u ? [u.value, u.t] : literal();
		for (let n = 0; n < steps; n++) [x, t] = step(/^[\w.]+$/.test(x) ? x : `(${x})`, t);
		return [x, t];
	};
	/** A type, written out of that of a unit. */
	const written = home => {
		const u = chance(90) ? ask(home, () => true) : undefined;
		let [x, t] = u ? [u.type, u.t] : pick([["number", N], ["string", S], ["1 | 2", N], ["string | string[]", X]]);
		if (chance(15)) return pick(blends)(x, t);
		for (let n = below(3); n > 0; n--) {
			const ways = [
				[`(${x})[]`, list(t)], [`{ a: ${x}; b: 1 }`, object({ a: t, b: N })], [`Map<string, ${x}>`, map(t)], [`() => ${x}`, func(t)],
				[`NonNullable<${x} | undefined>`, t], [`Exclude<${x} | undefined, undefined>`, t], [`[${x}][number]`, t], [`{ a: ${x} }["a"]`, t],
			];
			if (t.k === "N" || t.k === "S") ways.push([`${x} extends string ? "t" : 3`, t]);
			const out = [];
			if (t.k === "L") out.push([`(${x})[number]`, t.of]);
			if (t.k === "F") out.push([`ReturnType<${x}>`, t.of], [`ReturnType<${x}>`, t.of]);
			if (t.k === "O") out.push([`{ [K in keyof (${x})]: (${x})[K] }`, t], [`(${x}) extends { a: infer A } ? A : never`, t.fields.a ?? N]);
			if (t.k === "O") for (const name of Object.keys(t.fields)) out.push([`(${x})["${name}"]`, t.fields[name]]);
			if (t.k === "I") for (const m of members(t.box)) out.push([m.call ? `ReturnType<(${x})["${m.name}"]>` : `(${x})["${m.name}"]`, m.t]);
			[x, t] = out.length > 0 && chance(65) ? pick(out) : pick(ways);
			if (/ \? /.test(x)) x = `(${x})`;
			if (x.startsWith("() =>")) x = `(${x})`;
		}
		return [x, t];
	};
	/** Types that leave nothing, and unions of a class of the library and something else. */
	const blends = [
		() => [`Omit<{ a: number }, "a">`, X], () => ["Pick<{ a: number }, never>", X], () => ["Partial<{}>", X], () => ["Record<never, string>", X],
		x => [`Omit<{ a: ${x} }, "a">`, X], x => [`Partial<{ a: ${x} }>`, X], x => [`(${x}) | Map<string, number>`, X],
		x => [`{ a: ${x} } | Map<string, number>`, Y], x => [`{ a: ${x} } | Set<string>`, Y], x => [`{ b: number } | (${x})[]`, X],
		(x, t) => [`LuaTuple<[number, string]>`, P],
	];
	// Few in each program, so that questions about the same types come up in several files.
	const some_arguments = [1, 2, 3].map(() => pick(["number", "string", "string", "\"ok\"", "string[]", "string[]", "string[][]", "string | string[]"]));
	const some_lists = ["number[]", "string[]", "boolean[]", "[number]", "[string]", "[boolean]", "readonly number[]", "[number, string]"];
	/** A generic type with an argument, or undefined when there is none yet. */
	const applied = home => {
		const all = boxes.filter(b => b.kind === "generic type" && (b.file !== home.file || b.at < home.at));
		return all.length > 0 ? `${pick(all).name}<${pick(some_arguments)}>` : undefined;
	};

	/** What an enum's member can be: made of members of others, and of constants with a literal. */
	const constant = home => {
		const u = chance(80) ? ask(home, u => u.is_constant) : undefined;
		if (!u) return pick([[`${below(5)}`, N], [`"${pick(["x", "y"])}"`, S], ["1 << 2", N]]);
		return u.t.k === "S" ? pick([[u.value, S], [`${u.value} + "x"`, S], [`\`\${${u.value}}-\``, S]]) : pick([[u.value, N], [u.value, N], [`${u.value} + 1`, N], [`${u.value} | 4`, N], [`-${u.value}`, N]]);
	};
	/** `text` is a line with `@` where the value goes: only a last step tells it, as a circle can change it. */
	const add = (box, text, value, more) => {
		const line = { text, value };
		box.lines.push(line);
		units.push({ box, line, ...more });
	};

	const add_member = box => {
		const name = `m${units.length}`;
		if (box.kind === "generic type") {
			// Few names, so that one of these types can fit another.
			const free = ["value", "next", "make", "take"].filter(n => !box.lines.some(l => l.name === n));
			if (free.length === 0) return;
			const generic = pick(boxes.filter(b => b.kind === "generic type")).name;
			const type = pick([
				"T", "T", "T", "string | T", "string | string[]", `${generic}<T>`, `${generic}<T>`, `${generic}<T[]>`, `${generic}<T[]>`, `${generic}<T[]>`,
				`${box.name}<T[]>`, `${box.name}<T[]>`, `${box.name}<T[]>`, `${generic}<{ a: T }>`, `() => ${generic}<T>`,
			]);
			const at = chance(75) ? 0 : below(free.length);
			box.lines.push({ name: free[at], text: `${free[at]}: ${free[at] === "take" ? `(x: ${type}) => void` : type};`, value: "" });
		} else if (box.kind === "enum") {
			const last = box.lines.at(-1);
			if (chance(20) && (last === undefined || last.goes_on)) {
				add(box, `${name},`, "", { value: `${box.name}.${name}`, type: `${box.name}.${name}`, t: N, is_constant: true });
				box.lines.at(-1).goes_on = true;
				return;
			}
			const [x, t] = constant(box);
			add(box, `${name} = @,`, x, { value: `${box.name}.${name}`, type: `${box.name}.${name}`, t, is_constant: true });
			box.lines.at(-1).goes_on = t.k === "N";
		} else if (box.kind === "class") {
			const [is_static, is_method, says] = [chance(35), chance(45), chance(20)];
			const [x, t] = says ? written(box) : expression(box);
			const text = is_method ? (says ? `${name}(): @ { return undefined!; }` : `${name}() { return @; }`) : (says ? `${name}: @ = undefined!;` : `${name} = @;`);
			const [call, type] = [is_method ? "()" : "", is_static ? `typeof ${box.name}.${name}` : `${box.name}["${name}"]`];
			add(box, `${is_static ? "static " : ""}${text}`, x, {
				name, call, of_instance: !is_static, t, value: `${is_static ? box.name : `new ${box.name}()`}.${name}${call}`, type: is_method ? `ReturnType<${type}>` : type,
			});
		} else {
			const [x, t] = written(box);
			const is_method = chance(30);
			add(box, is_method ? `${name}(): @;` : `${name}: @;`, x, {
				name, call: is_method ? "()" : "", of_instance: true, t, value: `made<${box.name}>().${name}${is_method ? "()" : ""}`,
				type: is_method ? `ReturnType<${box.name}["${name}"]>` : `${box.name}["${name}"]`,
			});
		}
	};
	const base_of = (kind, more) => {
		const all = boxes.filter(b => b.kind === kind && b !== boxes.at(-1) && sees(boxes.at(-1), b));
		if (all.length > 0 && chance(35)) boxes.at(-1).base = pick(all);
		return more;
	};
	const makers = [
		() => add_member(add_box("enum", "E", { head: chance(30) ? "const enum" : "enum" })),
		() => { const box = add_box("class", "C"); base_of("class"); add_member(box); units.push({ box, name: "", value: `new ${box.name}()`, type: box.name, t: instance(box) }); },
		() => { const box = add_box("interface", "I"); base_of("interface"); add_member(box); units.push({ box, name: "", value: `made<${box.name}>()`, type: box.name, t: instance(box) }); },
		() => {
			const box = add_box("const", "v");
			if (chance(20)) {
				const t = pick([N, S]);
				return add(box, `export const ${box.name} = @;`, t === N ? `${below(4)}` : "\"k\"", { value: box.name, type: `typeof ${box.name}`, t, is_constant: true });
			}
			const says = chance(20);
			const [x, t] = says ? written(box) : expression(box);
			add(box, says ? `export const ${box.name}: @ = undefined!;` : `export const ${box.name} = @;`, x, { value: box.name, type: `typeof ${box.name}`, t });
		},
		() => {
			const box = add_box("function", "f");
			const says = chance(20);
			const [x, t] = says ? written(box) : expression(box);
			add(box, says ? `export function ${box.name}(): @ { return undefined!; }` : `export function ${box.name}() { return @; }`, x, { value: box.name, type: `typeof ${box.name}`, t: func(t) });
		},
		() => {
			const box = add_box("type", "T");
			const [x, t] = written(box);
			add(box, `export type ${box.name} = @;`, x, { value: value_of(box.name, t), type: box.name, t });
		},
		() => {
			// Two of them, which can fit each other. Half of the time the second is the first but for one member.
			for (let n = 0; n < 2; n++) {
				if (boxes.filter(b => b.kind === "generic type").length > 2) break;
				const box = add_box("generic type", "G", { head: pick(["interface", "interface", "type", "declare class"]) });
			}
			const all = boxes.filter(b => b.kind === "generic type");
			const [first, second] = all.slice(-2);
			for (const box of all) for (let m = 1 + below(2); m > 0; m--) add_member(box);
			if (chance(50)) {
				const [other] = second.lines;
				second.lines = first.lines.map(l => ({ ...l, text: l.text.replaceAll(`${first.name}<`, `${second.name}<`) }));
				// What fits for the first arguments, and no more once they are wrapped, shows only some levels down.
				const own = second.lines.find(l => l.text === `${l.name}: T;`);
				if (own && chance(60)) own.text = `${own.name}: string | string[];`;
				else second.lines[below(second.lines.length)] = other;
				second.lines = second.lines.filter((l, n) => second.lines.findIndex(m => m.name === l.name) === n);
			}
		},
		() => {
			// A question about types that says something else when it is answered another way.
			const box = add_box("question", "q");
			let [one, other] = chance(85) ? [applied(box), applied(box)] : [written(box)[0], written(box)[0]];
			// Two of the same generic type are held against each other by their arguments.
			if (/^G\d/.test(one) && chance(35)) other = one.replace(/<.*>$/, `<${pick(some_arguments)}>`);
			// Two that are not the same are gone through member by member.
			else if (/^G\d/.test(one) && /^G\d/.test(other) && chance(60)) other = other.replace(/<.*>$/, one.match(/<.*>$/)[0]);
			if (!one) return;
			box.lines.push({ text: `${chance(50) ? "export " : ""}declare const n${box.name}: ${one};`, value: "" });
			if (chance(4)) box.lines.push({ text: `export const w${box.name}: ${other} = n${box.name};`, value: "" });
			if (chance(75)) box.lines.push(...[`declare function p${box.name}(x: ${other}): number;`, `declare function p${box.name}(x: unknown): string;`, `print(p${box.name}(n${box.name}) + 1);`].map(text => ({ text, value: "" })));
		},
		() => {
			const tuple = add_box("tuple", "L");
			tuple.lines.push({ text: chance(70) ? `export interface ${tuple.name} extends LuaTuple<[number, string]> {}` : `export type ${tuple.name} = LuaTuple<[number, string]>;`, value: "" });
			units.push({ box: tuple, value: `({} as ${tuple.name})`, type: tuple.name, t: P });
			const box = add_box("function", "f");
			if (!sees(box, tuple)) return;
			box.lines.push({ text: `export function ${box.name}(): ${tuple.name} { return $tuple(1, "x"); }`, value: "" });
			units.push({ box, value: box.name, type: `typeof ${box.name}`, t: func(P) });
		},
		() => {
			const box = add_box("function", "f");
			const [x, t] = written(box);
			add(box, `export function ${box.name}<A extends @>(x: A) { if (x) print(1); return x; }`, x, { value: `${box.name}(${value_of(x.length < 40 ? x : "never", t)})`, type: `ReturnType<typeof ${box.name}>`, t: x.length < 40 ? t : X });
		},
		() => {
			// Which of two comes last in a union goes by where they are written. One that is written inside a type of its own elsewhere has nothing to do with it.
			const [one, other] = [pick(some_lists), pick(some_lists)];
			const near = add_box("question", "q");
			const last = `Last<${one} | ${other}>`;
			const got = `ReturnType<UnionToIntersection<Held<${one}>["m"] | Held<${other}>["m"]>>`;
			near.lines.push(...[`type Last<T> = UnionToIntersection<T extends unknown ? () => T : never> extends () => infer R ? R : never;`, `declare class Held<T> { m(v: T): T; }`].map(text => ({ text: text.replace(/Last<T>|Held<T>/, t => `${near.name}${t}`), value: "" })));
			near.lines.push({ text: `declare const n${near.name}: ${chance(50) ? `${near.name}${last}` : got.replaceAll("Held<", `${near.name}Held<`)};`, value: "" });
			near.lines.push({ text: `if (n${near.name}[0]) print(1);`, value: "" });
			for (let n = 1 + below(2); n > 0; n--) {
				const far = add_box("question", "q");
				const list = pick([one, other, pick(some_lists)]);
				far.lines.push({ text: chance(60) ? `export function ${far.name}() { type X = ${list}; }` : `export type ${far.name} = ${list};`, value: "" });
			}
		},
	];
	const kinds = given?.slice() ?? [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(n => [below(1000), n]).sort((a, b) => a[0] - b[0]).slice(0, 3 + below(3)).map(([, n]) => n);
	// Questions are about generic types, which come first.
	if (kinds.includes(7) && !kinds.includes(6)) kinds.push(6);
	if (kinds.includes(6)) kinds.push(7, 7, 7), makers[6]();
	for (let n = 6 + below(12); n > 0; n--) {
		const open = boxes.filter(b => ["enum", "class", "interface"].includes(b.kind));
		if (open.length > 0 && chance(50)) add_member(pick(open));
		else makers[pick(kinds)]();
	}
	// A circle: a value that asked for none asks for one of the last.
	if (chance(20)) {
		const first = units.find(u => u.line && u.t.k === "N" && /^\d$/.test(u.line.value));
		const last = first && units.findLast(u => u.t.k === "N" && u.box !== first.box && (first.box.kind !== "enum" || u.is_constant));
		if (last) first.line.value = last.value;
	}

	const files = stems.map((stem, file) => {
		const text = ["declare const cond: boolean;", "declare function made<A>(): A;"];
		for (const box of boxes.filter(b => b.file === file)) {
			const lines = box.lines.map(l => l.text.replace("@", () => l.value));
			const base = box.base ? ` extends ${box.base.name}` : "";
			if (box.kind === "generic") text.push(`export function ${box.name}${box.head}`);
			else if (box.kind === "generic type") text.push(`export ${box.head} ${box.name}<T>${box.head === "type" ? " =" : ""} {`, ...lines.map(l => `\t${l}`), "}");
			else if (box.head) text.push(`export ${box.head} ${box.name} {`, ...lines.map(l => `\t${l}`), "}");
			else if (["class", "interface"].includes(box.kind)) text.push(`export ${box.kind} ${box.name}${base} {`, ...lines.map(l => `\t${l}`), "}");
			else text.push(...lines);
		}
		const home = { file, at: Infinity };
		for (let n = 2 + below(5); n > 0; n--) {
			const u = ask(home, () => true);
			if (!u) break;
			let [x, t] = [u.value, u.t];
			for (let deep = 0; deep < 3 && !["N", "S", "B", "P", "X"].includes(t.k); deep++) {
				if (t.k === "L" && chance(40)) { text.push(`for (const x of ${x}) print(x);`); }
				if (t.k === "M" && chance(40)) { text.push(`for (const [, x] of ${x}) print(x);`); }
				[x, t] = step(x, t);
				x = `(${x})`;
			}
			if (chance(25)) {
				const name = `o${file}${n}`;
				text.push(`declare function ${name}(x: ${written(home)[0]}): number;`, `declare function ${name}(x: unknown): string;`, `print(${name}(${x}) + 1);`);
			} else if (/^\(*["`\d]/.test(x)) text.push(`print(${x});`);
			else if (t.k === "P") text.push(pick([`const r${n} = ${x};\nprint(r${n}[1]);`, `const [s${n}] = ${x};\nprint(s${n});`]));
			else if (t.k === "X") text.push(t.spreads && chance(40) ? `print({ ...${x} });` : `if (${x}) print(1);`);
			else text.push(pick(t.k === "N" ? [`print(${x} + 1);`, `if (${x}) print(1);`, `print(\`\${${x}}\`);`] : t.k === "S" ? [`print(${x} + 1);`, `if (${x}) print(1);`] : t.k === "B" ? [`if (${x}) print(1);`] : [`print(${x});`]));
		}
		const all = text.join("\n");
		const imports = stems.map((from, n) => {
			const names = n === file ? [] : boxes.filter(b => b.file === n && new RegExp(`\\b${b.name}\\b`).test(all)).map(b => b.name);
			return names.length > 0 ? [below(1000), `import { ${names.join(", ")} } from "./${from}";`] : undefined;
		}).filter(Boolean).sort((a, b) => a[0] - b[0]).map(([, line]) => line);
		return [`src/${stem}.ts`, `${[...imports, all].join("\n")}\n`];
	});
	return files;
}
