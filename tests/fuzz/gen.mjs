// A seeded generator of TypeScript programs. It keeps to well-typed programs as far as is
// cheap; the runner drops the few statements TypeScript refuses.

/** Numbers in [0, 1) from a seed (mulberry32). */
export function random(seed) {
	let s = seed >>> 0;
	return () => {
		s = (s + 0x6d2b79f5) >>> 0;
		let t = Math.imul(s ^ (s >>> 15), 1 | s);
		t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
		return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
	};
}

export const PRELUDE = `interface O { n: number; s?: string; b?: boolean; z?: number; o?: O; xs: number[]; ss?: string[]; f: (x: number) => number; g?: (x: number) => number; m(x: number): number; k?(x: number, y?: number): number | undefined; [key: number]: string }
interface K { n: number; s?: string; m(x: number): number }
declare enum E { A, B = 5, C }
declare function pn(...xs: unknown[]): Promise<number>;
declare function ft(...xs: unknown[]): LuaTuple<[number, string]>;
declare function en(...xs: unknown[]): E;
declare function fk(...xs: unknown[]): K;
declare function fmap(...xs: unknown[]): Map<string, number>;
declare function fset(...xs: unknown[]): Set<number>;
declare function fn(...xs: unknown[]): number;
declare function fs(...xs: unknown[]): string;
declare function fb(...xs: unknown[]): boolean;
declare function fo(...xs: unknown[]): O;
declare function mn(...xs: unknown[]): number | undefined;
declare function ms(...xs: unknown[]): string | undefined;
declare function mb(...xs: unknown[]): boolean | undefined;
declare function mo(...xs: unknown[]): O | undefined;
declare function fu(...xs: unknown[]): number | string;
declare function fa(...xs: unknown[]): number[];
declare function fz(...xs: unknown[]): string[];
declare function ma(...xs: unknown[]): number[] | undefined;
declare function use(...xs: unknown[]): void;
declare function fos(...xs: unknown[]): O[];
declare function fbs(...xs: unknown[]): boolean[];
declare function tg(strings: TemplateStringsArray, ...xs: unknown[]): string;
declare function dc(...xs: unknown[]): (target: object, key?: unknown, at?: unknown) => void;
declare function same<T>(x: T): T;
`;

/** How each type is written. A `?` type may be undefined. */
const WRITTEN = {
	num: "number", str: "string", bool: "boolean", obj: "O", arr: "number[]", strs: "string[]",
	fun: "(x: number) => number", either: "number | string",
	"num?": "number | undefined", "str?": "string | undefined", "bool?": "boolean | undefined",
	"obj?": "O | undefined", "arr?": "number[] | undefined",
	en: "E", inst: "K", map: "Map<string, number>", set: "Set<number>", objs: "O[]", bools: "boolean[]",
};
/** Types the first version of this did not have, which are asked for less. */
const RARE = ["en", "inst", "map", "set", "objs", "bools"];
const COMMON = Object.keys(WRITTEN).filter(t => !RARE.includes(t));
const TYPES = [...COMMON, ...COMMON, ...RARE];
const TESTED = COMMON.filter(t => !["fun", "obj", "arr", "strs"].includes(t));
/** The function that gives a value of each type. */
const CALLS = {
	num: "fn", str: "fs", bool: "fb", obj: "fo", "num?": "mn", "str?": "ms", "bool?": "mb",
	"obj?": "mo", either: "fu", arr: "fa", strs: "fz", "arr?": "ma",
	en: "en", inst: "fk", map: "fmap", set: "fset", objs: "fos", bools: "fbs",
};

const NUMBERS = [
	"0", "1", "2", "3", "7", "10", "0.5", ".5", "5.", "1e3", "1E-3", "2.50", "0xFF", "0Xab", "0b101", "0o17", "1_000",
	"0xAB_CD", "1e21", "123456789012345680000", "9007199254740993", "1e-7", "1_0.2_5", "0.1e+2",
];
const STRINGS = [
	"\"\"", "''", "\"a\"", "'b'", "'it\\'s'", "\"q\\\"q\"", "'a\"b'", "\"a'b\"", "'a\"b\\'c'", "'\\x41'", "'\\u0041'",
	"'\\u{1F600}'", "'\\0'", "'\\n'", "'\\t\\r\\\\'", "'${x}'", "'`'", "\"é漢😀\"", "'a\\\nb'", "'[[x]]'", "']]\"\\''",
	"'\\v\\f\\b'", "'\\/'", "'\\q'", "'{'", "'-- x'", "' '", "'%d'", "'end'", "'a\"\\'\\\nb'", "\"\\\\\"",
	"``", "`a`", "`a\\`b`", "`{}`", "`a\nb`", "`\\${x}`", "`$`", "`$$`", "`\\u{41}{`", "`\\n`", "`\"'`", "`\\{`", "`\\\\{`", "`a\\\nb`",
];
/** Names the compiler might pick for itself, and names that shadow each other. */
const NAMES = [
	"a", "b", "i", "x", "v", "result", "exp", "k", "n", "f", "o", "xs", "Foo", "_foo", "_result", "_exp", "_condition",
	"_original", "_a", "_x", "_v", "_k", "_i", "_length", "_callback", "_binding", "_fallthrough", "_result_1", "_exp_1",
	"_", "__", "_1", "_0", "_value", "_index", "_shouldIncrement", "_array", "_object", "_left", "_fn", "_newValue",
	"_arg0", "_self", "_b", "_param", "_o", "_n", "_f", "_xs", "_xsLength", "_arrayLength", "_readable", "_result_2",
];

// Binding strengths, as in the TypeScript grammar.
const [ASSIGN, COND, NULLISH, OR, AND, BOR, BXOR, BAND, EQ, REL, SHIFT, ADD, MUL, POW, UNARY, POSTFIX, CALL, ATOM] =
	Array.from({ length: 18 }, (_, i) => i);

/** One program: declarations every program shares, then its own statements. */
export function program(seed, options = {}) {
	const rand = random(seed);
	const chance = p => rand() < p;
	const int = n => Math.floor(rand() * n);
	const pick = list => list[int(list.length)];
	const weigh = choices => {
		let left = rand() * choices.reduce((sum, [w]) => sum + w, 0);
		for (const [w, make] of choices) if ((left -= w) < 0) return make();
		return choices[0][1]();
	};

	/** Innermost last. `vars` maps a name to `{ type, writable }`. */
	const scopes = [{ vars: new Map() }];
	let loops = 0;
	let breakable = 0;
	let returns; // The type the function around returns.
	let waits = false; // Inside an async function.
	let yields = false; // Inside a generator.
	const skip = new Set(options.skip ?? []);
	let budget = options.size ?? 60;

	const top = () => scopes[scopes.length - 1].vars;
	const visible = () => {
		const all = new Map();
		for (const s of scopes) for (const [name, v] of s.vars) all.set(name, v);
		return all;
	};
	const vars = (type, writable) =>
		[...visible()].filter(([, v]) => v.type === type && (!writable || v.writable)).map(([name]) => name);
	const fresh = () => {
		for (let i = 0; i < 20; i++) {
			const name = pick(NAMES);
			if (!top().has(name)) return name;
		}
		let n = 1;
		while (top().has(`v${n}`)) n++;
		return `v${n}`;
	};
	const declare = (name, type, writable) => top().set(name, { type, writable });
	const within = make => {
		scopes.push({ vars: new Map() });
		const made = make();
		scopes.pop();
		return made;
	};
	/** Inside a function: no loop to leave, and a type to return. */
	const inFunction = (result, make) => {
		const outer = [loops, breakable, returns, waits, yields];
		[loops, breakable, returns, waits, yields] = [0, 0, result, false, false];
		const made = within(make);
		[loops, breakable, returns, waits, yields] = outer;
		return made;
	};

	// ---- Expressions: `[text, strength]` ----

	const wrap = ([text, mine], least) => (mine < least || chance(0.04) ? `(${text})` : text);
	const e = (type, d, least = ASSIGN) => {
		const [text, mine] = expr(type, d - 1);
		// What is written out has only the type of what it says.
		if (least >= CALL && type.startsWith("obj") && text.startsWith("{")) return `(${text} as O)`;
		if (least >= CALL && (/^undefined|^\(?\(\) =>/.test(text) || (type === "fun" && mine === ASSIGN))) return `${CALLS[type] ?? "fo().f as "}`.endsWith("as ") ? "fo().f" : `${CALLS[type]}()`;
		return wrap([text, mine], least);
	};
	/** TypeScript refuses a test of what by its form can only go one way. */
	const SURE = /^\(*(["'`\d.[{]|undefined\b|function\b|\w+ =>|\([^()]*\) =>|\$tuple)/;
	const tested = (type, d, least) => {
		for (let i = 0; i < 4; i++) {
			const text = e(type, d, least);
			if (!SURE.test(text)) return text;
		}
		return CALLS[type] ? `${CALLS[type]}()` : `fo().f`;
	};
	/** The place of a list that is read or written: with `options.there` most often the first, which most lists have. */
	const index = d => (options.there && chance(options.there) ? "0" : e("num", d));
	const args = d => Array.from({ length: int(4) }, () => e(pick(TYPES), d)).join(", ");

	/** An access to member `name` of an object, by `?.` when it may be missing. */
	const member = (name, d) => {
		const maybe = chance(0.4);
		const base = e(maybe ? "obj?" : "obj", d, CALL);
		if (chance(0.15)) return `${base}${maybe ? "?." : ""}[${chance(0.5) ? `"${name}"` : `'${name}'`}]`;
		return `${base}${maybe ? "?." : "."}${name}`;
	};

	const closure = (d, params, result, sure = false) => inFunction(result, () => {
		const typed = !sure || chance(0.4);
		const names = params.slice(0, chance(0.6) ? params.length : int(params.length + 1)).map(type => {
			const name = fresh();
			// The list a callback is given is only for reading.
			const listed = typed && params.length > 2 && ["arr", "objs"].includes(type);
			declare(name, listed ? "readonly" : type, true);
			return typed ? `${name}: ${listed ? "readonly " : ""}${WRITTEN[type]}` : name;
		});
		if (chance(0.65)) {
			const [value, mine] = expr(result, d - 1);
			const plain = value.startsWith("{") || mine < ASSIGN ? `(${value})` : value;
			return [`${!typed && names.length === 1 && chance(0.4) ? names[0] : `(${names.join(", ")})`} => ${plain}`, ASSIGN];
		}
		const inside = `{\n${block(d - 1, 2)}\nreturn ${e(result, d)};\n}`;
		return chance(0.7) ? [`(${names.join(", ")}) => ${inside}`, ASSIGN] : [`function (${names.join(", ")}) ${inside}`, ATOM];
	});
	const callback = (d, params, result) => wrap(closure(d, params, result, true), ASSIGN);
	const EACH = ["num", "num", "arr"];

	/** Something of type `type` that can be assigned. */
	const place = (type, d) => {
		const names = vars(type, true);
		const field = { num: "n", "str?": "s", "bool?": "b", "num?": "z", "obj?": "o", arr: "xs" }[type];
		const choices = [];
		if (names.length > 0) choices.push([6, () => pick(names)]);
		if (field) choices.push([2, () => `${e("obj", d, CALL)}${chance(0.2) ? `["${field}"]` : `.${field}`}`]);
		if (type === "num") choices.push([2, () => `${e("arr", d, CALL)}[${index(d)}]`]);
		if (choices.length === 0) return undefined;
		const text = weigh(choices);
		return chance(0.04) ? `(${text})` : text;
	};

	const binary = (type, d, mine, op, right = type) => [`${e(type, d, mine)} ${op} ${e(right, d, mine + 1)}`, mine];

	const logical = (type, d) => {
		const maybe = `${type}?` in WRITTEN ? `${type}?` : type;
		const chain = (mine, op, first) => {
			// `??` does not mix with `&&` and `||` without parentheses.
			const least = mine === NULLISH ? BOR : mine + 1;
			const parts = [tested(first, d, least)];
			for (let i = int(3); i >= 0; i--) parts.push(i === 0 ? e(type, d, least) : tested(first, d, least));
			return [parts.join(` ${op} `), mine];
		};
		return weigh([
			[3, () => chain(NULLISH, "??", maybe)],
			[3, () => chain(OR, "||", maybe)],
			[3, () => (type.endsWith("?") || type === "bool" ? chain(AND, "&&", type) : chain(OR, "||", maybe))],
		]);
	};

	const assignment = (type, d) => {
		const left = place(type, d);
		if (left === undefined) return atom(type);
		const ops = ["="];
		if (type === "num") ops.push("+=", "-=", "*=", "/=", "%=", "**=", "&=", "|=", "^=", "<<=", ">>=", ">>>=", "||=", "&&=");
		if (type === "str") ops.push("+=", "+=", "||=", "&&=");
		if (type.endsWith("?")) ops.push("??=", "??=", "||=", "&&=");
		if (type === "bool") ops.push("||=", "&&=");
		const op = pick(ops);
		const right = op === "+=" && type === "str" ? pick(["str", "num", "bool", "str?", "either"]) : type;
		return [`${left} ${op} ${e(right, d)}`, ASSIGN];
	};

	const step = d => {
		const left = place("num", d);
		if (left === undefined) return atom("num");
		return chance(0.5) ? [`${left}${pick(["++", "--"])}`, POSTFIX] : [`${pick(["++", "--"])}${left}`, UNARY];
	};

	const literal = type => {
		switch (type) {
			case "num": return [pick(NUMBERS), ATOM];
			case "str": return [pick(STRINGS), ATOM];
			case "bool": return [pick(["true", "false"]), ATOM];
			case "arr": return [pick(options.there ? ["[1]", "[1, 2, 3]"] : ["[]", "[1]", "[1, 2, 3]"]), ATOM];
			case "strs": return [pick(options.there ? ["['a']", "['a', \"b\"]"] : ["[]", "['a']", "['a', \"b\"]"]), ATOM];
			case "fun": return [pick(["(x: number) => x", "(x: number) => x + 1", "() => 1"]), ASSIGN];
			case "either": return literal(pick(["num", "str"]));
			case "obj": return ["fo()", CALL];
			case "en": return [pick(["E.A", "E.B", "E.C"]), CALL];
			case "inst": return ["fk()", CALL];
			case "map": return [pick(["fmap()", "new Map<string, number>()"]), CALL];
			case "objs": return [pick(["fos()", "[]", "[fo()]"]), CALL];
			case "bools": return [pick(["fbs()", "[]", "[true]", "[false, true]"]), CALL];
			case "set": return [pick(["fset()", "new Set<number>()"]), CALL];
			default: return chance(0.5) ? ["undefined", ATOM] : literal(type.slice(0, -1));
		}
	};

	const atom = type => {
		const names = vars(type);
		if (type === "either") names.push(...vars(pick(["num", "str"])));
		if (type.endsWith("?")) names.push(...vars(type.slice(0, -1)));
		return names.length > 0 && chance(0.7) ? [pick(names), ATOM] : literal(type);
	};

	const list = (item, d) => {
		const parts = Array.from({ length: int(4) }, () => (chance(0.25) ? `...${e({ num: "arr", str: "strs", obj: "objs", bool: "bools" }[item], d)}` : e(item, d)));
		return [`[${parts.join(", ")}${parts.length > 0 && chance(0.1) ? "," : ""}]`, ATOM];
	};

	const object = d => {
		const parts = [
			`${pick(["n", "\"n\"", "['n']", "n"])}: ${e("num", d)}`,
			`xs: ${e("arr", d)}`,
			`f: ${e("fun", d)}`,
			inFunction("num", () => {
				const name = fresh();
				declare(name, "num", true);
				return `m(${name}) {\n${block(d - 1, 2)}\nreturn ${chance(0.3) ? "this.n" : e("num", d)};\n}`;
			}),
		];
		const put = text => parts.splice(int(parts.length + 1), 0, text);
		for (const [name, type] of [["s", "str?"], ["b", "bool?"], ["z", "num?"], ["o", "obj?"]]) {
			if (chance(0.25)) put(vars(type).includes(name) && chance(0.5) ? name : `${name}: ${e(type, d)}`);
		}
		if (chance(0.15)) put(`[${e("num", d)}]: ${e("str", d)}`);
		if (chance(0.15)) parts.unshift(`...${e("obj", d)}`);
		if (chance(0.15)) put(`...${e("obj?", d)}`);
		return [`{ ${parts.join(", ")} }`, ATOM];
	};

	const template = d => {
		let text = "`";
		for (let i = int(3); i >= 0; i--) {
			text += pick(["", "a", " ", "{", "}", "\\n", "\n", "\\`", "$", "\"", "\\\\", "\\u{41}", "é", "--"]);
			text += `\${${e(pick(["num", "str", "bool", "num?", "str?", "either", "obj", "arr"]), d)}}`;
		}
		return [`${text}${pick(["", "z", "\\t", "$"])}\``, ATOM];
	};

	const conditional = (type, d) => [`${tested(chance(0.5) ? "bool" : pick(TESTED), d, NULLISH)} ? ${e(type, d)} : ${e(type, d)}`, COND];

	/** What an expression of any type can be. */
	const common = (type, d) => [
		[4, () => atom(type)],
		[2, () => (CALLS[type] ? [`${CALLS[type]}(${args(d)})`, CALL] : atom(type))],
		[2, () => conditional(type, d)],
		[2, () => logical(type, d)],
		[2, () => assignment(type, d)],
		[0.4, () => [`${e(type, d, REL)} as ${WRITTEN[type]}`, REL]],
		[0.2, () => [`${e(type, d, REL)} satisfies ${WRITTEN[type]}`, REL]],
		[0.2, () => [`same<${WRITTEN[type]}>(${e(type, d)})`, CALL]],
		[0.2, () => [`${e(type, d, CALL)}!`, CALL]],
		[0.2, () => [`(${closure(d, [], type)[0]})()`, CALL]],
	];

	const own = {
		num: d => [
			[3, () => binary("num", d, ADD, pick(["+", "-"]))],
			[3, () => binary("num", d, MUL, pick(["*", "/", "%"]))],
			[1, () => [`${e("num", d, POSTFIX)} ** ${e("num", d, UNARY)}`, POW]],
			[1, () => binary("num", d, SHIFT, pick(["<<", ">>", ">>>"]))],
			[1, () => {
				const [mine, op] = pick([[BAND, "&"], [BOR, "|"], [BXOR, "^"]]);
				return binary("num", d, mine, op);
			}],
			[2, () => {
				const [inner, mine] = expr("num", d - 1);
				return [`${pick(["-", "-", "~"])}${mine < UNARY || inner.startsWith("-") ? `(${inner})` : inner}`, UNARY];
			}],
			[4, () => step(d)],
			[1.5, () => [`${e("arr", d, CALL)}[${index(d)}]`, CALL]],
			[1.5, () => [`${e("obj", d, CALL)}.n`, CALL]],
			[1.5, () => [`${e("obj", d, CALL)}${pick([".f", ".m", "['m']", "[\"f\"]"])}(${e("num", d)})`, CALL]],
			[1, () => [`${e("fun", d, CALL)}(${e("num", d)})`, CALL]],
			[0.4, () => [`${e("arr", d, CALL)}.${pick(["size()", "push()"])}`, CALL]],
			[0.7, () => [`${e("arr", d, CALL)}.${pick(["push", "unshift"])}(${e("num", d)}${chance(0.5) ? `, ${e("num", d)}` : ""})`, CALL]],
			[0.7, () => [`${e("arr", d, CALL)}.indexOf(${e("num", d)}${chance(0.3) ? `, ${e("num", d)}` : ""})`, CALL]],
			[0.5, () => [`${e("arr", d, CALL)}.reduce(${callback(d, ["num", "num", "num", "arr"], "num")}${chance(0.6) ? `, ${e("num", d)}` : ""})`, CALL]],
			[0.4, () => [`${e("arr", d, CALL)}.findIndex(${callback(d, EACH, "bool")})`, CALL]],
			[0.5, () => [`${e("str", d, CALL)}.size()`, CALL]],
			[0.4, () => [`${e(pick(["objs", "bools", "strs"]), d, CALL)}.size()`, CALL]],
			[0.5, () => [`${e("objs", d, CALL)}[${index(d)}].n`, CALL]],
			[0.5, () => [`${e(pick(["map", "set"]), d, CALL)}.size()`, CALL]],
			[0.4, () => expr("en", d - 1)],
			[0.8, () => [`${e("inst", d, CALL)}${pick([".n", ".n", "[\"n\"]"])}`, CALL]],
			[0.8, () => [`${e("inst", d, CALL)}.m(${e("num", d)})`, CALL]],
			[0.4, () => [`(${chance(0.5) ? step(d)[0] : `fn(${args(d)})`}, ${e("num", d)})`, ATOM]],
			[0.3, () => [`ft(${args(d)})[0]`, CALL]],
			...(waits ? [[3, () => [`await ${chance(0.8) ? `pn(${args(d)})` : e("num", d, UNARY)}`, UNARY]]] : []),
			...vars("class").map(name => [0.5, () => [`${name}.${pick(["st", `sm(${e("num", d)})`])}`, CALL]]),
			[0.5, () => [`(${e("num", d)}).idiv(${e("num", d)})`, CALL]],
			[0.5, () => [`math.${pick(["max", "min"])}(${e("num", d)}, ${e("num", d)}${chance(0.3) ? `, ...${e("arr", d)}` : ""})`, CALL]],
		],
		str: d => [
			[4, () => template(d)],
			[0.7, () => [`tg${template(d)[0]}`, CALL]],
			[4, () => {
				const other = pick(["num", "str", "bool", "str?", "num?", "either"]);
				return chance(0.5) ? binary("str", d, ADD, "+", other) : binary(other, d, ADD, "+", "str");
			}],
			[0.7, () => [`${e("arr", d, CALL)}.join(${chance(0.7) ? e(chance(0.3) ? "str?" : "str", d) : ""})`, CALL]],
			[0.4, () => [`${e("strs", d, CALL)}.join(${chance(0.7) ? e("str", d) : ""})`, CALL]],
			[1, () => [`${e("str", d, CALL)}.${weigh([
				[2, () => pick(["upper()", "lower()", "reverse()"])],
				[1, () => `sub(${e("num", d)}${chance(0.5) ? `, ${e("num", d)}` : ""})`],
				[1, () => `rep(${e("num", d)}, ${e("str", d)})`],
				[1, () => `format(${e("either", d)})`],
			])}`, CALL]],
			[0.5, () => [`tostring(${e(pick(TYPES), d)})`, CALL]],
			[0.5, () => [`typeOf(${e(pick(TYPES), d)})`, CALL]],
			[0.5, () => [`${e("strs", d, CALL)}[${index(d)}]`, CALL]],
			[0.3, () => [`${e("obj", d, CALL)}[${e("num", d)}]`, CALL]],
			[0.4, () => [`E[${e("en", d)}]`, CALL]],
			[0.3, () => [`ft(${args(d)})[1]`, CALL]],
		],
		bool: d => [
			[4, () => binary(pick(["num", "str"]), d, REL, pick(["<", ">", "<=", ">="]))],
			[4, () => binary(pick(TYPES), d, EQ, pick(["===", "!=="]))],
			[0.7, () => [`${e("bools", d, CALL)}[${index(d)}]`, CALL]],
			[0.4, () => [`"${pick(["n", "s", "o"])}" in ${e("obj", d, SHIFT)}`, REL]],
			[0.4, () => [`${e("objs", d, CALL)}.${pick(["every", "some"])}(${callback(d, ["obj", "num", "objs"], pick(["bool", "obj?", "num?"].slice(0, 1)))})`, CALL]],
			[2, () => {
				const type = pick(TYPES.filter(t => t.endsWith("?")));
				const op = pick(["===", "!=="]);
				return [chance(0.5) ? `${e(type, d, EQ)} ${op} undefined` : `undefined ${op} ${e(type, d, REL)}`, EQ];
			}],
			[5, () => [`${pick(["!", "!", "!", "!!"])}${tested(pick(TYPES), d, UNARY)}`, UNARY]],
			[0.6, () => [`${e("map", d, CALL)}.${pick(["has", "delete"])}(${e("str", d)})`, CALL]],
			[0.6, () => [`${e("set", d, CALL)}.${pick(["has", "delete"])}(${e("num", d)})`, CALL]],
			[0.2, () => [`${e(pick(["map", "set"]), d, CALL)}.isEmpty()`, CALL]],
			...vars("class").map(name => [0.4, () => [`${e("inst", d, REL)} instanceof ${name}`, REL]]),
			[0.7, () => [`${e("arr", d, CALL)}.${pick(["every", "some"])}(${callback(d, EACH, pick(["bool", "bool?"]))})`, CALL]],
			[0.7, () => [`${e("arr", d, CALL)}.includes(${e("num", d)}${chance(0.3) ? `, ${e("num", d)}` : ""})`, CALL]],
			[0.4, () => [`${e("arr", d, CALL)}.isEmpty()`, CALL]],
			[0.6, () => [`typeIs(${e("either", d)}, ${pick(["\"string\"", "'number'", "\"boolean\""])})`, CALL]],
			[0.4, () => [`delete ${e("obj", d, CALL)}${pick([".s", "[\"b\"]", ".o"])}`, UNARY]],
		],
		en: d => [[1, () => literal("en")]],
		inst: d => vars("class").map(name => [2, () => [`new ${name}(${e("num", d)})`, CALL]]),
		map: d => [
			[2, () => [`new Map${chance(0.5) ? "<string, number>" : ""}([${Array.from({ length: 1 + int(2) }, () => `[${e("str", d)}, ${e("num", d)}]`).join(", ")}])`, CALL]],
			[1, () => [`${e("map", d, CALL)}.set(${e("str", d)}, ${e("num", d)})`, CALL]],
		],
		set: d => [
			[2, () => [`new Set${chance(0.5) ? "<number>" : ""}(${e("arr", d)})`, CALL]],
			[1, () => [`${e("set", d, CALL)}.add(${e("num", d)})`, CALL]],
		],
		objs: d => [
			[3, () => list("obj", d)],
			[0.7, () => [`${e("objs", d, CALL)}.filter(${callback(d, ["obj", "num", "objs"], "bool")})`, CALL]],
			[0.7, () => [`${e("arr", d, CALL)}.map(${callback(d, EACH, "obj")})`, CALL]],
		],
		bools: d => [[3, () => list("bool", d)], [1, () => [`${e("arr", d, CALL)}.map(${callback(d, EACH, "bool")})`, CALL]]],
		obj: d => [[3, () => object(d)], [1, () => [`${e("objs", d, CALL)}[${index(d)}]`, CALL]], [1, () => [`${e("obj", d, CALL)}.o!`, CALL]]],
		arr: d => [
			[4, () => list("num", d)],
			[0.5, () => [`[...${e("set", d)}]`, ATOM]],
			...vars("gen").map(name => [0.7, () => [`[...${name}(${e("num", d)})${chance(0.4) ? `, ${e("num", d)}` : ""}]`, ATOM]]),
			[2, () => [`${e("obj", d, CALL)}.xs`, CALL]],
			[0.7, () => [`${e("objs", d, CALL)}.map(${callback(d, ["obj", "num", "objs"], "num")})`, CALL]],
			[1, () => [`${e("arr", d, CALL)}.map(${callback(d, EACH, "num")})`, CALL]],
			[0.6, () => [`${e("arr", d, CALL)}.filter(${callback(d, EACH, "bool")})`, CALL]],
			[0.6, () => [`${e("arr", d, CALL)}.mapFiltered(${callback(d, EACH, "num?")})`, CALL]],
			[0.4, () => [`${e("arr", d, CALL)}.sort(${chance(0.5) ? callback(d, ["num", "num"], "bool") : ""})`, CALL]],
			[0.4, () => [`[${e("num?", d)}, ${e("num?", d)}].filterUndefined()`, CALL]],
		],
		strs: d => [
			[3, () => list("str", d)],
			[0.5, () => [`[...${e("str", d)}]`, ATOM]],
			[1, () => [`${e("str", d, CALL)}.split(${chance(0.7) ? e("str", d) : ""})`, CALL]],
			[1, () => [`${e("arr", d, CALL)}.map(${callback(d, EACH, "str")})`, CALL]],
		],
		fun: d => [[4, () => closure(d, ["num"], "num")], [1, () => [`${e("obj", d, CALL)}.f`, CALL]]],
		either: d => [[2, () => expr(pick(["num", "str"]), d - 1)]],
		"num?": d => [
			[2, () => expr("num", d - 1)],
			[2, () => [member(pick(["z", "n"]), d), CALL]],
			[1, () => [`${e("map", d, CALL)}.get(${e("str", d)})`, CALL]],
			[2, () => [`${member(pick(["f", "m"]), d)}(${e("num", d)})`, CALL]],
			[2, () => [`${member(pick(["g", "k"]), d)}?.(${e("num", d)})`, CALL]],
			[1, () => [`${member("xs", d)}[${e("num", d)}]`, CALL]],
			[1, () => [`${e("arr?", d, CALL)}?.[${e("num", d)}]`, CALL]],
			[1, () => {
				const maybe = chance(0.3);
				const what = pick(["pop()", "shift()", "size()", `remove(${e("num", d)})`, `unorderedRemove(${e("num", d)})`, `push(${e("num", d)})`]);
				return [`${e(maybe ? "arr?" : "arr", d, CALL)}${maybe ? "?." : "."}${what}`, CALL];
			}],
			[0.6, () => [`${e("arr", d, CALL)}.find(${callback(d, EACH, "bool")})`, CALL]],
			[0.4, () => [`tonumber(${e("str", d)}${chance(0.3) ? `, ${e("num", d)}` : ""})`, CALL]],
			[1.5, () => [`${member("o", d)}?.${pick([
				"n", "z", "o?.n", "o?.f(1)", "xs.size()", `m(${e("num", d)})`, `xs[${e("num", d)}]`, `k?.(${e("num", d)}, ${e("num", d)})`,
			])}`, CALL]],
		],
		"str?": d => [
			[2, () => expr("str", d - 1)],
			[3, () => [member("s", d), CALL]],
			[1, () => [`${e("obj?", d, CALL)}?.s?.${pick(["upper()", "lower()", `sub(${e("num", d)})`])}`, CALL]],
			[1, () => [`${e("str?", d, CALL)}?.upper()`, CALL]],
		],
		"bool?": d => [
			[2, () => expr("bool", d - 1)],
			[3, () => [member("b", d), CALL]],
			[1, () => [`${e("arr?", d, CALL)}?.${pick(["isEmpty()", `includes(${e("num", d)})`])}`, CALL]],
		],
		"obj?": d => [[2, () => expr("obj", d - 1)], [3, () => [member("o", d), CALL]], [1, () => [`${e("objs", d, CALL)}.${pick(["pop()", "shift()", `find(${callback(d, ["obj", "num", "objs"], "bool")})`])}`, CALL]]],
		"arr?": d => [
			[2, () => expr("arr", d - 1)],
			[2, () => [member("xs", d), CALL]],
			[1, () => [`${e("arr?", d, CALL)}?.map(${callback(d, EACH, "num")})`, CALL]],
		],
	};

	const expr = (type, d) => {
		if (options.wrong && chance(options.wrong)) type = pick(TYPES);
		if (d <= 0 || budget <= 0) return atom(type);
		budget -= 0.4;
		const mine = own[type](d);
		return weigh([...common(type, d), ...mine, ...mine]);
	};

	// ---- Statements ----

	const block = (d, most) => Array.from({ length: int(most + 1) }, () => statement(d)).join("\n");
	/** `{ … }`, or now and then a lone statement. */
	const body = (d, most = 3) => within(() => {
		if (chance(0.85)) return `{\n${block(d, most)}\n}`;
		return weigh([[3, () => effect(d)], [1, () => jump()], [0.3, () => ";"]]);
	});

	const jump = () => {
		const choices = [];
		if (breakable > 0) choices.push("break;");
		if (loops > 0) choices.push("continue;");
		if (returns !== undefined) choices.push(`return ${e(returns, 2)};`);
		return choices.length > 0 ? pick(choices) : effect(1);
	};

	const effect = d => {
		const [text] = weigh([
			[3, () => [`use(${args(d)})`]],
			[3, () => assignment(pick(["num", "num", "str", "bool", "num?", "str?", "obj?", "either"]), d)],
			[3, () => step(d)],
			[1.5, () => {
				const maybe = chance(0.3) ? `${e("obj?", d, CALL)}?.xs` : e("arr", d, CALL);
				return [`${maybe}.${weigh([
					[3, () => pick(["pop()", "shift()", "clear()", "sort()", "size()", "isEmpty()"])],
					[3, () => {
						const what = pick(["push", "unshift", "insert"]);
						// JavaScript has no `insert`, so there is nothing to say of one past the end.
						return `${what}(${options.there && what === "insert" ? "0" : e("num", d)}, ${e("num", d)})`;
					}],
					[2, () => `${pick(["remove", "unorderedRemove", "push"])}(${e("num", d)})`],
					[2, () => `forEach(${callback(d, EACH, pick(["num", "bool", "str?"]))})`],
					[1, () => `map(${callback(d, EACH, "num")})`],
					[1, () => `find(${callback(d, EACH, "bool")})`],
				])}`];
			}],
			[2, () => {
				const maybe = chance(0.5);
				return [`${e(maybe ? "obj?" : "obj", d, CALL)}${maybe ? "?." : "."}${pick(["m", "f", "k?.", "g?."])}(${e("num", d)})`];
			}],
			[0.8, () => [`${e("map", d, CALL)}.${pick([
				`set(${e("str", d)}, ${e("num", d)})`, `delete(${e("str", d)})`, "clear()",
				`forEach(${callback(d, ["num", "str", "map"], "num")})`,
			])}`]],
			[0.8, () => [`${e("set", d, CALL)}.${pick([
				`add(${e("num", d)})`, `delete(${e("num", d)})`, "clear()", `forEach(${callback(d, ["num", "num", "set"], "num")})`,
			])}`]],
			[1, () => {
				if (skip.has("destructured")) return step(d);
				const [a, b, c] = [place("num", d), place("num", d), place("str?", d)];
				if (a === undefined || b === undefined) return step(d);
				if (chance(0.5)) return [`[${a}, ${chance(0.3) ? `${b} = ${e("num", d)}` : b}] = ${chance(0.5) ? `[${e("num", d)}, ${e("num", d)}]` : e("arr", d)}`];
				return [`({ n: ${a}${c ? `, s: ${c}` : ""} } = ${e("obj", d)})`];
			}],
			...(yields ? [[5, () => [`yield ${e("num", d)}`]]] : []),
			...(waits ? [[2, () => [`await pn(${args(d)})`]]] : []),
			[0.7, () => [`void ${e(pick(TYPES), d, UNARY)}`]],
			[0.7, () => [`delete ${e("obj", d, CALL)}${pick([".s", "[\"b\"]", ".o", `[${e("num", d)}]`])}`]],
			[1, () => logical(pick(["num", "str", "bool", "num?"]), d)],
			[1, () => conditional(pick(TYPES), d)],
			[0.5, () => [`assert(${e(pick(TYPES), d)}${chance(0.4) ? `, ${e("str", d)}` : ""})`]],
			[0.5, () => expr(pick(TYPES), d)],
		]);
		return /^(\{|function|\[|let\b)/.test(text) ? `(${text});` : `${text};`;
	};

	const variable = d => {
		const type = pick(TYPES);
		const writable = chance(0.7);
		const annotated = writable || !["num", "str", "bool"].includes(type) || chance(0.3);
		const value = writable && type.endsWith("?") && chance(0.2) ? "" : ` = ${e(type, d)}`;
		const name = fresh();
		declare(name, type, writable);
		return `${writable ? "let" : "const"} ${name}${annotated ? `: ${WRITTEN[type]}` : ""}${value};`;
	};

	const several = d => {
		const parts = Array.from({ length: 2 + int(2) }, () => {
			const type = pick(["num", "str", "bool"]);
			const value = e(type, d);
			const name = fresh();
			declare(name, type, true);
			return `${name}: ${WRITTEN[type]} = ${value}`;
		});
		return `let ${parts.join(", ")};`;
	};

	const destructured = d => {
		if (skip.has("destructured")) return variable(d);
		const parts = [];
		if (chance(0.15)) {
			const value = `ft(${args(d)})`;
			const [x, y] = [fresh(), fresh()];
			if (x === y) return variable(d);
			declare(x, "num", true);
			declare(y, "str", true);
			return `let [${x}, ${y}] = ${value};`;
		}
		if (chance(0.5)) {
			const value = e("obj", d);
			for (const [key, type] of [["n", "num"], ["xs", "arr"], ["s", "str?"], ["z", "num?"], ["f", "fun"]]) {
				if (!chance(0.4)) continue;
				const solid = type.replace("?", "");
				const init = type !== solid && chance(0.5) ? ` = ${e(solid, d)}` : "";
				const name = chance(0.3) && !top().has(key) ? key : fresh();
				declare(name, init ? solid : type, true);
				parts.push(`${key === name ? key : `${key}: ${name}`}${init}`);
			}
			if (chance(0.15)) parts.push(`...${fresh()}`);
			return `let { ${parts.join(", ")} } = ${value};`;
		}
		const value = e("arr", d);
		for (let i = int(4); i > 0; i--) {
			if (chance(0.15)) {
				parts.push("");
				continue;
			}
			const init = chance(0.3) ? ` = ${e("num", d)}` : "";
			const name = fresh();
			declare(name, "num", true);
			parts.push(`${name}${init}`);
		}
		return `let [${parts.join(", ")}] = ${value};`;
	};

	const func = (d, name = fresh()) => {
		declare(name, "fun", false);
		return inFunction("num", () => {
			const params = [];
			const add = (type, before, write) => {
				const init = before?.();
				const more = fresh();
				declare(more, type, true);
				params.push(write(more, init));
			};
			if (chance(0.2)) add("num", () => e("num", d), (n, init) => `${n} = ${init}`);
			else add("num", undefined, n => `${n}: number`);
			if (chance(0.3)) add("str", () => e("str", d), (n, init) => `${n} = ${init}`);
			if (chance(0.2)) add("arr", undefined, n => `...${n}: number[]`);
			return `function ${name}(${params.join(", ")}): number {\n${block(d, 4)}\nreturn ${e("num", d)};\n}`;
		});
	};

	/** A function that waits, or that yields. */
	const slow = d => {
		const name = fresh();
		const makes = chance(0.5);
		const both = false;
		declare(name, both ? "agen" : makes ? "gen" : "async", false);
		return inFunction(makes ? undefined : "num", () => {
			[waits, yields] = [!makes || both, makes];
			const more = fresh();
			declare(more, "num", true);
			const inside = block(d, 4);
			return makes
				? `${both ? "async " : ""}function* ${name}(${more}: number): ${both ? "Async" : ""}Generator<number> {\n${inside}\nyield ${e("num", d)};\n}`
				: `async function ${name}(${more}: number): Promise<number> {\n${inside}\nreturn ${e("num", d)};\n}`;
		});
	};

	const klass = d => {
		const parents = vars("class");
		const parent = parents.length > 0 && chance(0.4) ? pick(parents) : undefined;
		const name = fresh();
		declare(name, "class", false);
		const parts = [];
		const marked = () => (chance(0.12) ? `@dc(${e("num", 1)}) ` : "");
		const method = (head, own, result) => parts.push((head === "constructor" ? "" : marked()) + inFunction(result, () => {
			const x = fresh();
			for (const [n, type] of own) declare(n, type, true);
			declare(x, "num", true);
			const first = head === "constructor" && parent ? `super(${e("num", 1)});\n` : "";
			const last = result ? `\nreturn ${e(result, d)};` : "";
			return `${head}(${x}: number)${result ? `: ${WRITTEN[result]}` : ""} {\n${first}${block(d, 3)}${last}\n}`;
		}));
		const own = [["this.n", "num"], ["this.s", "str?"], ["this.p", "num"]];
		if (!parent || chance(0.3)) parts.push(`${marked()}n = ${e("num", d)};`, `s?: string${chance(0.3) ? ` = ${e("str", d)}` : ""};`);
		if (!parent) parts.push(`p: number = ${e("num", d)};`);
		if (chance(0.6)) method("constructor", own);
		if (!parent || chance(0.5)) method("m", parent && chance(0.7) ? [...own, ["super.m(1)", "num"]] : own, "num");
		if (!parent || chance(0.3)) parts.push(`static st = ${e("num", d)};`);
		if (!parent || chance(0.3)) method("static sm", [], "num");
		if (chance(0.15)) parts.push(`static {\n${inFunction(undefined, () => block(d, 2))}\n}`);
		return `${marked()}class ${name}${parent ? ` extends ${parent}` : ""} {\n${parts.join("\n")}\n}`;
	};

	const trying = d => {
		const braces = () => within(() => `{\n${block(d, 3)}\n}`);
		let text = `try ${braces()}`;
		const last = chance(0.35);
		if (!last || chance(0.6)) {
			text += within(() => {
				if (chance(0.3)) return ` catch {\n${block(d, 2)}\n}`;
				const name = fresh();
				declare(name, "unknown", false);
				return ` catch (${name}) {\nuse(${name});\n${block(d, 2)}\n}`;
			});
		}
		return last ? `${text} finally ${braces()}` : text;
	};

	const looped = make => {
		loops++;
		breakable++;
		const made = make();
		loops--;
		breakable--;
		return made;
	};

	const forLoop = d => within(() => {
		const name = fresh();
		if (chance(0.6)) {
			const from = chance(0.8) ? pick(["0", "1", "10", "-1", "0.5"]) : e("num", d);
			declare(name, "num", chance(0.3));
			const limit = weigh([
				[2, () => pick(["10", "0", "-3", "2.5"])],
				[1, () => `${e("arr", d, CALL)}.size()${pick(["", " - 1", " + 2"])}`],
				[1, () => e("num", d, SHIFT)],
			]);
			const next = pick([
				`${name}++`, `++${name}`, `${name}--`, `${name} += 2`, `${name} -= 1`, `${name} += 0.5`, `${name} *= 2`, `${name} = ${name} + 1`,
			]);
			return `for (let ${name} = ${from}; ${name} ${pick(["<", "<=", ">", ">=", "!=="])} ${limit}; ${next}) ${looped(() => body(d))}`;
		}
		const bare = () => {
			const text = effect(d).slice(0, -1);
			return text.startsWith("(") ? "" : text;
		};
		const init = weigh([[1, () => ""], [1, bare], [1, () => {
			declare(name, "num", true);
			const more = fresh();
			const text = `let ${name} = ${e("num", 1)}, ${more} = ${e("num", 1)}`;
			declare(more, "num", true);
			return text;
		}]]);
		const holds = chance(0.7) ? e(pick(["bool", "num", "str?"]), d) : "";
		const next = chance(0.7) ? bare() : "";
		return `for (${init}; ${holds}; ${next}) ${looped(() => body(d))}`;
	});

	const forOf = d => {
		if (chance(0.35)) {
			const generators = vars("gen");
			const [names, over] = weigh([
				[2, () => [[["str"], ["num"]], e("map", d)]],
				[2, () => [[["num"]], e("set", d)]],
				[2, () => [[["num"]], `$range(${e("num", d)}, ${e("num", d)}${chance(0.4) ? `, ${pick(["1", "-1", "2", e("num", d)])}` : ""})`]],
				[generators.length > 0 ? 3 : 0, () => [[["num"]], `${pick(generators)}(${e("num", d)})`]],
				[1.5, () => [[["obj"]], e("objs", d)]],
				[0.7, () => [[["bool"]], e("bools", d)]],
				[1.5, () => [[["num"], ["num"]], `ipairs(${e("arr", d)})`]],
				[1, () => [[["num"]], `[${e("num", d)}, ${e("num", d)}].map(${callback(d, EACH, "num")})`]],
			]);
			return within(() => {
				const made = names.map(([type]) => {
					const name = fresh();
					declare(name, type, false);
					return name;
				});
				return `for (const ${made.length > 1 ? `[${made.join(", ")}]` : made[0]} of ${over}) ${looped(() => body(d))}`;
			});
		}
		if (chance(0.15) && !skip.has("destructured")) {
			const over = e("objs", d);
			return within(() => {
				const parts = [];
				for (const [key, type] of [["n", "num"], ["s", "str?"], ["xs", "arr"], ["b", "bool?"]]) {
					if (!chance(0.5)) continue;
					const init = type === "str?" && chance(0.4) ? ` = ${e("str", d)}` : "";
					const name = chance(0.4) && !top().has(key) ? key : fresh();
					declare(name, init ? "str" : type, true);
					parts.push(`${name === key ? key : `${key}: ${name}`}${init}`);
				}
				return `for (${pick(["const", "let"])} { ${parts.join(", ")} } of ${over}) ${looped(() => body(d))}`.replace("for (const", "for (let");
			});
		}
		if (waits && chance(0.5) && vars("agen").length > 0) {
			const over = `${pick(vars("agen"))}(${e("num", d)})`;
			return within(() => {
				const name = fresh();
				declare(name, "num", false);
				return `for await (const ${name} of ${over}) ${looped(() => body(d))}`;
			});
		}
		const chars = chance(0.2);
		const over = e(chars ? "str" : "arr", d);
		return within(() => {
			const name = fresh();
			declare(name, chars ? "str" : "num", false);
			return `for (const ${name} of ${over}) ${looped(() => body(d))}`;
		});
	};

	const switched = d => {
		const type = pick(["num", "str", "either", "num?", "bool", "en"]);
		const over = tested(type, d);
		return within(() => {
			breakable++;
			const cases = Array.from({ length: int(5) }, () => {
				const wanted = chance(0.7) ? literal(type)[0] : e(type, d);
				const leaves = chance(0.5) ? pick(["break;", "break;", jump()]) : "";
				if (chance(0.15)) return `case ${wanted}:`;
				if (chance(0.25)) return `case ${wanted}: ${within(() => `{\n${block(d, 2)}\n${leaves}\n}`)}`;
				return `case ${wanted}:\n${block(d, 2)}\n${leaves}`;
			});
			if (chance(0.4)) cases.push(`default:\n${block(d, 2)}`);
			breakable--;
			return `switch (${over}) {\n${cases.join("\n")}\n}`;
		});
	};

	/** A variable a closure uses before it is declared. */
	const late = d => {
		const name = `late${int(3)}`;
		if (visible().has(name)) return effect(d);
		declare(name, "num", false);
		const user = fresh();
		return [
			`const ${user} = () => ${name} + ${e("num", 1)};`,
			chance(0.5) ? effect(1) : "",
			chance(0.4) ? `function ${name}f() { return ${name}; }` : "",
			`${pick(["const", "let"])} ${name} = ${e("num", 1)};`,
		].join("\n");
	};

	const condition = d => tested(chance(0.4) ? "bool" : pick(TYPES.filter(t => t !== "fun")), d);

	const statement = d => {
		budget -= 1;
		if (d <= 0 || budget <= 0) return chance(0.5) ? variable(1) : effect(1);
		return weigh([
			[6, () => variable(d)],
			[1, () => several(d)],
			[1.5, () => destructured(d)],
			[7, () => effect(d)],
			[3, () => {
				let text = `if (${condition(d)}) ${body(d - 1)}`;
				while (chance(0.4)) text += ` else if (${condition(d)}) ${body(d - 1)}`;
				return chance(0.4) ? `${text} else ${body(d - 1)}` : text;
			}],
			[1.5, () => `while (${condition(d)}) ${looped(() => body(d - 1))}`],
			[1, () => `do ${looped(() => within(() => `{\n${block(d - 1, 3)}\n}`))} while (${condition(d)});`],
			[2.5, () => forLoop(d - 1)],
			[1.5, () => forOf(d - 1)],
			[2, () => switched(d - 1)],
			[1, () => within(() => `{\n${block(d - 1, 3)}\n}`)],
			[2, () => func(d - 1)],
			[1, () => jump()],
			[skip.has("slow") ? 0 : 0.7, () => slow(d - 1)],
			[skip.has("class") ? 0 : 0.8, () => klass(d - 1)],
			[skip.has("try") ? 0 : 0.7, () => trying(d - 1)],
			[0.3, () => pick([";", "type T1 = number;", "interface I1 { a: number }"])],
			[0.3, () => `if (${condition(d)}) throw ${e(pick(["str", "obj"]), d)};`],
			[0.6, () => late(d)],
		]);
	};

	/** A namespace, whose exports later statements use by its name. */
	const space = d => {
		const name = `${pick(["Space", "_Space", "Foo"])}${int(3)}`;
		if (top().has(name)) return effect(d);
		const shown = [];
		const text = inFunction(undefined, () => {
			const parts = [];
			for (let i = 1 + int(4); i > 0; i--) {
				const type = pick(["num", "num", "str", "obj?", "arr", "bool"]);
				const kind = int(6);
				if (kind === 0) parts.push(effect(d));
				else if (kind === 1) parts.push(statement(d));
				else if (kind === 2) {
					const own = fresh();
					parts.push(`export ${func(d, own)}`);
					shown.push([own, "fun", false]);
				} else {
					const value = e(type, d);
					const own = fresh();
					const writable = chance(0.6);
					declare(own, type, writable);
					parts.push(`export ${writable ? "let" : "const"} ${own}: ${WRITTEN[type]} = ${value};`);
					shown.push([own, type, writable]);
				}
			}
			return parts.join("\n");
		});
		declare(name, "space", false);
		for (const [own, type, writable] of shown) declare(`${name}.${own}`, type, writable);
		return `namespace ${name} {\n${text}\n}`;
	};

	const listed = d => {
		const name = `${pick(["Kind", "_Kind"])}${int(3)}`;
		if (top().has(name)) return effect(d);
		const parts = [pick(["A", "A = 3", "A = -1"]), pick(["B", `B = ${e("num", 1)}`, "B = A + 1", "B = 1 << 3"]), pick(["C = 7", "\"c d\" = 2"])];
		declare(name, "enum", false);
		for (const own of ["A", "B"]) declare(`${name}.${own}`, "num", false);
		return `${chance(0.2) ? "const " : ""}enum ${name} { ${parts.join(", ")} }`;
	};

	const out = [];
	// Something of each kind to start from.
	for (const [type, writable] of [["num", true], ["str", true], ["obj", true], ["arr", false], ["num?", true]]) {
		if (!chance(0.6)) continue;
		const name = fresh();
		out.push(`${writable ? "let" : "const"} ${name}: ${WRITTEN[type]} = ${CALLS[type]}();`);
		declare(name, type, writable);
	}
	const early = chance(0.2) ? fresh() : undefined;
	if (early !== undefined) declare(early, "fun", false);
	for (let i = 2 + int(6); i > 0; i--) {
		const kind = rand();
		const text = kind < 0.08 && !skip.has("space") ? space(3) : kind < 0.12 ? listed(2) : statement(options.depth ?? 4);
		const exported = chance(0.1) && /^(let|const|function|async function|class|namespace|enum) /.test(text) && !text.includes(" late");
		out.push(exported ? `export ${text}` : text);
	}
	if (early !== undefined) out.push(func(2, early));
	if (chance(0.1)) {
		const names = [...top()].filter(([name, v]) => /^\w+$/.test(name) && !out.some(text => new RegExp(`^export .*\\b${name}\\b`).test(text)) && v.type !== "gen").map(([name]) => name);
		if (names.length > 0) out.push(pick([`export default ${pick(names)};`, `export { ${pick(names)}, ${pick(names)} as other };`, `export { ${pick(names)} };`]));
	}
	return { prelude: PRELUDE, statements: out };
}

const COMMENTS = [
	"/* c */", "// c\n", "/** doc */", "/* a\n\tb */", "//\n", "/**/", "//! x\n", "/* ]] */", "/* ]]\n]=] */", "\n", "/* -- */", "//  spaced  \n",
];

/** Puts comments and line breaks between tokens, where neither changes the meaning. */
export function sprinkle(ts, text, seed, rate) {
	const rand = random(seed);
	const file = ts.createSourceFile("x.ts", text, ts.ScriptTarget.ESNext, true);
	const K = ts.SyntaxKind;
	const TIGHT = new Set([K.PlusPlusToken, K.MinusMinusToken, K.ExclamationToken, K.EqualsGreaterThanToken, K.AsKeyword, K.TemplateMiddle, K.TemplateTail]);
	const JUMPS = new Set([K.ReturnKeyword, K.BreakKeyword, K.ContinueKeyword, K.ThrowKeyword]);
	let out = "";
	let at = 0;
	let before;
	const visit = node => {
		if (node.kind === K.EndOfFileToken) return;
		const parts = node.getChildren(file);
		if (parts.length > 0) return parts.forEach(visit);
		const start = node.getStart(file);
		if (node.end === start) return;
		if (!TIGHT.has(node.kind) && !JUMPS.has(before) && rand() < rate) {
			out += text.slice(at, start) + COMMENTS[Math.floor(rand() * COMMENTS.length)];
			at = start;
		}
		before = node.kind;
	};
	visit(file);
	return out + text.slice(at);
}
