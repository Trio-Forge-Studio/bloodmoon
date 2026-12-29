// A random typed program from a seed, as a small syntax tree: the same seed and size give the same program. `print.mjs` writes it as
// TypeScript. The types of the tree: int, bool, oint (int | undefined), str, any, arr, obj, handle, prog:T (a program that gives T) and
// fnv (a function from an int to a program that gives an int, of no known kind).
import { random } from "../gen.mjs";

/** What the compiler cannot do yet. Each is left out of the programs until it is switched on here. */
export const can = {
	/** `Effect.wait` and `Effect.waiting` */
	waits: false,
	/** to stop a run */
	stops: false,
	catchTags: false,
	orDie: false,
	/** `Effect.succeed`, `Effect.fail` and `Effect.die`. Until then functions of the program stand for the first and the last. */
	constructors: false,
};

const lit = (v, t) => ({ k: "lit", v, t });
const ZERO = {
	int: lit(0, "int"), bool: lit(false, "bool"), str: lit("", "str"), oint: lit(undefined, "oint"), any: lit(undefined, "any"),
	arr: { k: "array", items: [lit(0, "int"), lit(0, "int"), lit(0, "int")] },
	obj: { k: "object", a: lit(0, "int"), b: lit(undefined, "oint") },
};
/** A program that only gives the zero of `type`. */
const nothing = type => type.startsWith("prog:") ? { k: "succeed", e: nothing(type.slice(5)), t: type.slice(5) } : ZERO[type];
export const zero = nothing;
const TAGS = ["A", "B", "C"];

export function generate(seed, size) {
	const next = random(seed);
	const chance = p => next() < p;
	const int = n => Math.floor(next() * n);
	const of = list => list[int(list.length)];
	/** pairs of weight and maker; a weight of 0 is out */
	const pick = pairs => {
		let total = 0;
		for (const [w] of pairs) total += w;
		let at = next() * total;
		for (const [w, f] of pairs) if ((at -= w) < 0) return f();
		return pairs.find(([w]) => w > 0)[1]();
	};
	let names = 0, marks = 0, room = 0; // room: how many statements this function may still get
	const name = p => p + ++names;

	const vars = (c, type) => c.vars.filter(v => v.type === type);
	const functions = (c, form, type) => c.vars.filter(v => v.form === form && (type === undefined || v.gives === type));
	const inner = (c, more) => ({ ...c, vars: [...c.vars], ...more });
	const valueType = () => pick([[6, () => "int"], [2, () => "bool"], [2, () => "oint"], [1, () => "str"]]);
	const givenType = () => pick([[10, valueType], [1, () => "arr"], [1, () => "obj"]]);
	const mark = (e, t) => ({ k: "mark", id: ++marks, e, t });
	const run = (c, type, p) => ({ k: "yield", p, t: type });

	// ---- expressions
	function expr(c, type, d) {
		if (type === "any") return d > 0 && chance(0.3) && vars(c, "any").length ? { k: "var", n: of(vars(c, "any")).n } : expr(c, valueType(), d);
		if (type.startsWith("prog:")) return prog(c, type.slice(5), d);
		if (type === "fnv") return fnv(c, d);
		const own = vars(c, type);
		const leaf = () => {
			if (own.length && chance(0.7)) return { k: "var", n: of(own).n, t: type };
			if (type === "int") return lit(int(4), type);
			if (type === "bool") return lit(chance(0.5), type);
			if (type === "str") return lit(of(["", "x", "yy"]), type);
			if (type === "arr") return { k: "array", items: [0, 1, 2].map(() => expr(c, "int", d - 1)) };
			if (type === "obj") return { k: "object", a: expr(c, "int", d - 1), b: expr(c, "oint", d - 1) };
			if (type === "handle") return lit(undefined, type);
			return chance(0.5) ? lit(undefined, type) : lit(int(3), "int");
		};
		if (d <= 0) return leaf();
		const e = (t, less = 1) => expr(c, t, d - less);
		const right = t => c.gen && chance(0.6) ? run(c, t, prog(c, t, d - 1)) : e(t);
		const plain = functions(c, "plain", type);
		const common = [
			[2, leaf],
			[2.5, () => mark(e(type), type)],
			[c.gen && type !== "handle" ? (type === "arr" || type === "obj" ? 1 : 4) : 0, () => run(c, type, prog(c, type, d - 1))],
			[1, () => ({ k: "cond", c: cond(c, d - 1), a: e(type), b: e(type) })],
			[plain.length ? 1.5 : 0, () => call(c, of(plain), d)],
		];
		if (type === "int") common.push(
			[3, () => ({ k: "add", a: e("int"), b: e("int") })],
			[c.gen && own.some(v => v.set) ? 1.5 : 0, () => {
				// a variable, and beside it a program that changes it
				const n = of(own.filter(v => v.set).slice(-3)).n, change = { k: "plus", n, e: lit(1 + int(3), "int") };
				const b = run(c, "int", { k: "gen", gives: "int", body: [...(can.waits && chance(0.4) ? [{ k: "do", e: run(c, "oint", sleep(c, 0)) }] : []), change, { k: "return", e: lit(int(3), "int") }] });
				const a = { k: "var", n };
				return chance(0.6) ? { k: "add", a, b } : { k: "index", a: { k: "array", items: [a, b, a] }, i: e("int") };
			}],
			[1, () => ({ k: "index", a: e("arr"), i: e("int") })],
			[1, () => ({ k: "field", o: e("obj"), f: "a" })],
			[0.8, () => ({ k: "nullish", a: e("oint"), b: e("int") })],
			[1.6, () => ({ k: chance(0.5) ? "and" : "or", a: e("int"), b: right("int") })],
			[1, () => ({ k: "recall", i: e("int", 2) })],
		);
		if (type === "bool") common.push(
			[2, () => ({ k: chance(0.5) ? "less" : "same", a: e("int"), b: e("int") })],
			[2.5, () => ({ k: chance(0.5) ? "and" : "or", a: e("bool"), b: right("bool") })],
			[0.7, () => ({ k: "not", e: truth(c, d - 1).e })],
			[0.7, () => ({ k: "missing", e: e("oint") })],
		);
		if (type === "oint") common.push(
			[1, () => ({ k: "field", o: e("obj"), f: "b" })],
			[1, () => e("int")],
			[0.8, () => ({ k: "nullish", a: e("oint"), b: e("oint") })],
			[1.6, () => ({ k: chance(0.5) ? "and" : "or", a: e("oint"), b: right("oint") })],
		);
		if (type === "str") common.push(
			[3, () => ({ k: "template", parts: Array.from({ length: 1 + int(3) }, () => right(pick([[3, () => "int"], [1, () => "bool"], [1, () => "str"]]))) })],
		);
		if (type === "handle") common.push([2, () => ({ k: "run", p: prog(c, valueType(), d - 1) })]);
		return pick(common);
	}
	/** something whose truth is asked, with its type */
	function truth(c, d) {
		const t = pick([[4, () => "bool"], [1, () => "int"], [1, () => "oint"], [0.5, () => "str"], [vars(c, "any").length ? 0.7 : 0, () => "any"]]);
		return { e: expr(c, t, d), t };
	}
	const cond = (c, d) => truth(c, d);
	function call(c, f, d) {
		const args = f.params.flatMap(p => {
			// three or four for a `...`, so that the list has the three places that are read
			if (p.rest) return Array.from({ length: 3 + int(2) }, () => expr(c, "int", d - 1));
			return [p.d && chance(0.3) ? lit(undefined, "oint") : expr(c, p.t, d - 1)];
		});
		while (args.length === f.params.length && f.params[args.length - 1]?.d && chance(0.3)) args.pop();
		return { k: "call", f: f.n, form: f.form, args };
	}
	function prog(c, type, d) {
		const own = vars(c, "prog:" + type);
		const fns = functions(c, "fn", type), makers = functions(c, "maker", type);
		const p = (t = type) => prog(c, t, d - 1);
		const succeed = (e, t = type) => ({ k: "succeed", e, t });
		if (d <= -2 || room <= 0) return own.length && chance(0.4) ? { k: "var", n: of(own).n } : succeed(expr(c, type, 0));
		return pick([
			[own.length ? 3 : 0, () => ({ k: "var", n: of(own).n })],
			[fns.length ? 5 : 0, () => call(c, of(fns), d)],
			[makers.length ? 2 : 0, () => call(c, of(makers), d)],
			[type === "int" ? 1.5 : 0, () => ({ k: "callvalue", f: fnv(c, d - 1), a: expr(c, "int", d - 1) })],
			[vars(c, "err").length ? 1.5 : 0, () => ({ k: "var", n: of(vars(c, "err")).n })],
			[1.5, () => succeed(expr(c, type, d - 1))],
			[c.trying ? 1.6 : 0.35, () => failing(c, d - 1)],
			[c.trying ? 0.7 : 0.12, () => ({ k: "die", e: thrown(c, d - 1) })],
			[can.waits && type === "oint" ? 4 : 0, () => sleep(c, d - 1)],
			[can.waits ? 1 : 0, () => ({ k: "ask", s: lit(int(4), "int"), e: expr(c, type, d - 1), t: type })],
			[can.waits ? 1.5 : 0, () => slowly(c, type, d - 1)],
			[d > 0 ? 2 : 0, () => ({ k: "gen", gives: type, body: body(c, [], type, "gen", 1 + int(3)) })],
			[can.orDie ? 0.6 : 0, () => ({ k: "orDie", p: p() })],
			[can.catchTags && d > 0 ? 2.5 : 0, () => catching(c, type, d - 1)],
			[0.6, () => ({ k: "cond", c: cond(c, d - 1), a: p(), b: p() })],
			[c.gen && d > 0 ? 0.5 : 0, () => run(c, "prog:" + type, succeed(p(), "prog:" + type))],
			[0.5, () => mark(p(), "prog:" + type)],
		]);
	}
	/** a handler or an arrow may give the very program it stands in: without this it would run for ever */
	const guarded = (p, type) => ({ k: "cond", c: { e: { k: "tick" }, t: "bool" }, a: p, b: { k: "succeed", e: zero(type), t: type } });
	const sleep = (c, d) => ({ k: "sleep", e: chance(0.7) ? lit(int(3), "int") : expr(c, "int", d) });
	/** a wait, then a value: the usual thing a store or a request does */
	function slowly(c, type, d) {
		return { k: "gen", gives: type, body: [{ k: "guard", gives: type }, { k: "do", e: run(c, "oint", sleep(c, d)) }, { k: "return", e: expr(inner(c, { gen: true, loops: [], gives: type }), type, d) }] };
	}
	const problem = (c, d) => ({ k: "err", tag: of(TAGS), n: expr(c, "oint", d) });
	const failing = (c, d) => can.constructors && chance(0.3) ? { k: "fail", e: problem(c, d) } : problem(c, d);
	// Only objects are thrown: a number or a string that is thrown gets its place in front, `place-in-thrown-text` in `docs/differences.md`.
	function thrown(c, d) {
		const caught = c.vars.filter(v => v.caught);
		return pick([[3, () => ({ k: "bug", n: expr(c, "int", d) })], [1, () => problem(c, d)], [caught.length ? 1 : 0, () => ({ k: "var", n: of(caught).n })]]);
	}
	function catching(c, type, d) {
		const all = chance(0.35);
		const tags = all ? TAGS : TAGS.filter(() => chance(0.5));
		if (!tags.length) tags.push(of(TAGS));
		return {
			k: "catchTags", p: prog({ ...c, trying: true }, type, d), handlers: tags.map(tag => {
				const n = name("e");
				const h = inner(c, { gen: false, loops: [], trying: chance(0.4), vars: [...c.vars, { n, type: "err" }, { n, type: "any" }] });
				return { tag, n, note: chance(0.7) ? ++marks : 0, p: guarded(prog(h, type, d), type) };
			}),
		};
	}
	function fnv(c, d) {
		const own = vars(c, "fnv");
		const known = c.vars.filter(v => (v.form === "fn" || v.form === "maker") && v.gives === "int" && v.params.length === 1 && v.params[0].t === "int");
		return pick([
			[own.length ? 3 : 0, () => ({ k: "var", n: of(own).n })],
			[known.length ? 3 : 0, () => ({ k: "fnref", f: of(known).n })],
			[1, () => {
				const n = name("x");
				return { k: "arrow", n, note: chance(0.6) ? ++marks : 0, p: guarded(prog(inner(c, { gen: false, loops: [], vars: [...c.vars, { n, type: "int", set: true }] }), "int", Math.min(d, 1)), "int") };
			}],
		]);
	}

	// ---- functions
	function body(c, params, gives, form, count, first = []) {
		const b = inner(c, { gen: form === "fn" || form === "gen", loops: [], gives, form, trying: false, last: false });
		b.vars.push(...params.flatMap(bound));
		const outer = c.vars.filter(v => v.set && v.type === "int");
		const stmts = [{ k: "guard", gives }];
		if (outer.length && chance(0.4)) stmts.push({ k: "plus", n: of(outer.slice(-3)).n, e: lit(1 + int(3), "int") }); // somebody else may just be reading it
		stmts.push(...first.map(make => make(b)));
		stmts.push(...block(b, count, true));
		if (!jumps(stmts) && (gives.startsWith("prog:") || !(form === "fn" && gives === "oint" && chance(0.3)))) stmts.push({ k: "return", e: expr(b, gives, 2) });
		return stmts;
	}
	/** The variables that a parameter gives its body. */
	const bound = p => p.parts ? [{ n: p.parts.a, type: "int", set: true }, { n: p.parts.b, type: "oint", set: true }] : [{ n: p.n, type: p.t, set: true }];
	const paramType = () => pick([[4, () => "int"], [1, () => "oint"], [1, () => "prog:int"], [1, () => "fnv"], [0.6, () => "obj"]]);
	/** Parameters, the last ones perhaps with a default, which may use those before it. */
	function parameters(c, types) {
		const list = [];
		let from = chance(0.3) ? int(types.length + 1) : types.length;
		for (const [i, t] of types.entries()) {
			const p = { n: name("p"), t };
			// taken apart where it stands
			if (t === "obj" && chance(0.4)) p.parts = { a: name("p"), b: name("p") };
			if (i >= from && (t === "int" || t === "oint" || t === "prog:int")) {
				const b = inner(c, { gen: false, loops: [], trying: false, vars: [...c.vars, ...list.flatMap(bound)] });
				p.d = expr(b, t, 2);
			} else if (i >= from) from = i + 1;
			list.push(p);
		}
		// Only a run of defaults at the end, so that each can be left out.
		for (let i = list.length - 1, open = true; i >= 0; i--) if (!(open &&= !!list[i].d)) delete list[i].d;
		if (chance(0.1)) list.push({ n: name("p"), t: "arr", rest: true });
		return list;
	}
	function signature(c) {
		const form = pick([[5, () => "fn"], [2, () => "plain"], [2, () => "maker"]]);
		const gives = givenType();
		const params = parameters(c, chance(0.4) ? ["int"] : Array.from({ length: int(3) }, paramType));
		return { n: name(form === "fn" ? "f" : form === "maker" ? "m" : "g"), form, gives, params };
	}
	const declared = (me, made, more) => ({ k: "function", n: me.n, form: me.form, gives: me.gives, params: me.params, body: made, ...more });
	const made = (c, me, count, first) => body(c, me.params, me.form === "maker" ? "prog:" + me.gives : me.gives, me.form, count, first);
	function declareFunction(c, count) {
		const me = signature(c);
		// it may call itself: the guard at its start ends that
		const itself = chance(0.4);
		const code = made(itself ? inner(c, { vars: [...c.vars, me] }) : c, me, count, chance(0.35) ? changes(me) : []);
		c.vars.push(me);
		return declared(me, code, { itself });
	}
	/** At the start of a body: a parameter is changed and told, so that a run shows what it was given. */
	function changes(me) {
		const own = me.params.filter(p => p.t === "int");
		if (!own.length) return [];
		const { n } = of(own);
		return [() => ({ k: "plus", n, e: lit(1 + int(3), "int") }), () => ({ k: "do", e: mark({ k: "var", n }, "int") })];
	}
	/** A function of programs that is only taken as a value: its program runs twice, and each run has its own parameters. */
	function onlyValue(c) {
		const me = { n: name("f"), form: "fn", gives: "int", params: parameters(c, chance(0.5) ? ["int", "int"] : ["int"]) };
		const f = declared(me, made(inner(c, { deep: c.deep + 1 }), me, 1 + int(2), changes(me)), { itself: false });
		const n = name("v");
		const e = call(c, me, 2);
		add(c, n, "prog:int");
		const once = () => ({ k: "do", e: mark(run(c, "int", { k: "var", n }), "int") });
		return [f, { k: "let", n, t: "prog:int", e }, ...(c.gen ? [once(), once()] : []), { k: "later", p: { k: "var", n } }];
	}
	/** A failure that a variable holds, run in the middle of an expression: what stands before it has run by then. */
	function failureHeld(c, d) {
		const n = name("v");
		const before = mark(expr(c, "int", 1), "int"), failing = run(c, "int", { k: "var", n });
		const e = pick([
			[2, () => ({ k: "add", a: before, b: failing })],
			[1, () => ({ k: "index", a: { k: "array", items: [before, failing, before] }, i: lit(0, "int") })],
			[1, () => ({ k: "add", a: { k: "field", o: { k: "object", a: before, b: lit(undefined, "oint") }, f: "a" }, b: failing })],
		]);
		return { k: "if", c: cond(c, d), a: [{ k: "let", n, t: "prog:int", e: problem(c, 1) }, { k: "do", e: mark(e, "int") }] };
	}
	/** Two functions of programs: the first runs the second, which is declared after it, and that one may run the first. */
	function declarePair(c, count) {
		const [a, b] = [0, 1].map(() => ({ n: name("f"), form: "fn", gives: valueType(), params: parameters(c, chance(0.5) ? ["int"] : []) }));
		const both = inner(c, { vars: [...c.vars, a, b] });
		const runs = f => x => ({ k: "do", e: run(x, f.gives, call(x, f, 1)) });
		const mutual = chance(0.6);
		const first = made(both, a, count, [runs(b)]);
		const second = made(mutual ? both : inner(c, { vars: [...c.vars, b] }), b, count, mutual ? [runs(a)] : []);
		c.vars.push(a, b);
		return [declared(a, first, { itself: true }), declared(b, second, { itself: true })];
	}

	// ---- statements
	function block(c, count, same) {
		const b = same ? c : inner(c);
		const out = [];
		for (let i = 0; i < count && room > 0 && !jumps(out); i++) out.push(...[stmt(b)].flat());
		return out;
	}
	/** Whether nothing runs after these. What stands there, TypeScript takes for `never`, and much is refused of that. */
	const jumps = list => ["return", "throw", "break", "continue"].includes(list.at(-1)?.k);
	const some = c => 1 + int(c.deep > 2 ? 2 : 4);
	const add = (c, n, type) => c.vars.push({ n, type, set: true });
	function stmt(c) {
		room--;
		const d = 1 + int(3);
		const deeper = { deep: c.deep + 1 };
		const nest = c.deep < 5 && room > 0;
		return pick([
			[3, () => {
				const type = pick([[5, valueType], [1, () => "arr"], [1, () => "obj"], [2, () => "prog:" + valueType()], [1, () => "fnv"], [1, () => "handle"], [1.2, () => "any"]]);
				const e = expr(c, type, d);
				const n = name("v");
				add(c, n, type);
				return { k: "let", n, t: type, e };
			}],
			[2.5, () => {
				const v = of(c.vars.filter(v => v.set && v.type !== "handle"));
				if (v.type === "int" && chance(0.6)) return { k: "plus", n: v.n, e: expr(c, "int", d) };
				return { k: "set", n: v.n, e: expr(c, v.type, d) };
			}],
			[1.2, () => {
				const plus = chance(0.4);
				return chance(0.5) ? { k: "setindex", plus, a: expr(c, "arr", d - 1), i: expr(c, "int", d - 1), e: expr(c, "int", d) }
					: { k: "setfield", plus, o: expr(c, "obj", d - 1), f: plus || chance(0.5) ? "a" : "b", e: expr(c, "int", d) };
			}],
			[1.6, () => logical(c, d)],
			[2.2, () => unpack(c, d)],
			[2, () => { const type = valueType(); return { k: "do", e: mark(expr(c, type, d), type) }; }],
			[c.gen ? 3 : 0, () => { const type = valueType(); return { k: "do", e: run(c, type, prog(c, type, d)) }; }],
			[c.gen && can.waits ? 1.5 : 0, () => ({ k: "do", e: run(c, "oint", sleep(c, 1)) })],
			[c.gen ? 1.3 : 0, () => {
				// made once, run twice, with a change between
				const n = name("v"), type = valueType(), out = [{ k: "let", n, t: "prog:" + type, e: prog(c, type, d) }];
				const once = () => ({ k: "do", e: mark(run(c, type, { k: "var", n }), type) });
				const own = c.vars.filter(v => v.set && v.type === "int");
				if (chance(0.7)) out.push({ k: "plus", n: of(own).n, e: lit(1, "int") });
				add(c, n, "prog:" + type);
				return [...out, once(), once()];
			}],
			[1.2, () => ({ k: "do", e: { k: "run", p: prog(c, valueType(), d) } })],
			[nest && c.deep < 2 && names < 400 ? 0.5 : 0, () => onlyValue(c)],
			[c.gen && nest ? 0.5 : 0, () => failureHeld(c, d)],
			[can.stops ? 0.8 : 0, () => ({ k: "stop", h: expr(c, "handle", 0) })],
			[0.8, () => ({ k: "later", p: prog(c, valueType(), d) })],
			[1.5, () => {
				const own = c.vars.filter(v => v.set && v.type === "int");
				const change = own.length && chance(0.5) ? of(own.slice(-3)).n : undefined;
				return { k: "keep", change, e: own.length && chance(0.6) ? mark({ k: "var", n: of(own.slice(-2)).n }, "int") : expr(inner(c, { gen: false, loops: [] }), "int", 1) };
			}],
			[nest ? 2 : 0, () => ({ k: "if", c: cond(c, d), a: block(inner(c, deeper), some(c)), b: chance(0.4) ? block(inner(c, deeper), some(c)) : undefined })],
			[nest ? 3 : 0, () => loop(c, deeper)],
			[nest ? 1.6 : 0, () => choose(c, deeper, d)],
			[nest ? 5 : 0, () => {
				const form = int(3); // catch, finally, both
				const b = inner(c, { ...deeper, trying: true, last: false });
				const s = { k: "try", body: block(b, some(c), true) };
				if (chance(0.5) && !jumps(s.body)) s.body.push(leave(b, d));
				if (form !== 1) {
					const n = name("e");
					const h = inner(c, { ...deeper, trying: form === 2 || c.trying, vars: [...c.vars, { n, type: "any", caught: true }] });
					s.catch = { n, note: chance(0.8) ? ++marks : 0, body: block(h, some(c)) };
				}
				if (form !== 0) {
					const f = inner(c, { ...deeper, trying: false, last: true });
					s.finally = [{ k: "do", e: mark(lit(0, "int"), "int") }, ...block(f, some(c))];
				}
				return s;
			}],
			[c.last ? 5 : c.trying ? 2 : 1, () => leave(c, d)],
			[nest && c.deep < 2 && names < 400 ? 0.8 : 0, () => declareFunction({ ...c, deep: c.deep + 1 }, 1 + int(3))],
			[nest && c.deep < 2 && names < 400 ? 0.3 : 0, () => {
				const inside = inner(c, deeper);
				const pair = declarePair(inside, 1 + int(2));
				c.vars.push(...inside.vars.slice(-2));
				return pair;
			}],
		]);
	}
	/** `a ??= yield* b` and its like, to a variable, a field or an element */
	function logical(c, d) {
		const op = of(["??=", "??=", "||=", "&&="]);
		const own = c.vars.filter(v => v.set && (v.type === "int" || v.type === "oint" || v.type === "bool"));
		const what = int(own.length ? 4 : 2);
		const type = what === 0 ? "int" : what === 1 ? of(["int", "oint"]) : undefined;
		const target = what === 0 ? { k: "index", a: expr(c, "arr", 1), i: expr(c, "int", 1) } : what === 1 ? { k: "field", o: expr(c, "obj", 1), f: type === "int" ? "a" : "b" } : undefined;
		const v = target ? undefined : of(own);
		const t = type ?? v.type;
		const e = c.gen && chance(0.7) ? run(c, t, prog(c, t, d)) : expr(c, t, d);
		// Right of `??=`, TypeScript takes an `int` that stands left for `never`.
		return { k: "logical", op: op === "??=" && t === "int" && (!target || target.k === "field") ? "||=" : op, to: target ?? { k: "var", n: v.n }, e };
	}
	/** a destructuring, of a list or an object, also of what a program gives, with defaults, into new names or old ones */
	function unpack(c, d) {
		const array = chance(0.5);
		const declare = chance(0.65);
		const type = array ? "arr" : "obj";
		const e = c.gen && chance(0.5) ? run(c, type, prog(c, type, d - 1)) : expr(c, type, d - 1);
		const own = c.vars.filter(v => v.set && v.type === "int");
		const whole = () => c.gen && chance(0.6) ? run(c, "int", prog(c, "int", d - 1)) : expr(c, "int", d - 1);
		const items = [];
		const made = [];
		const target = (type) => {
			if (!declare) return of(c.vars.filter(v => v.set && v.type === type))?.n;
			const n = name("v");
			made.push([n, type]);
			return n;
		};
		if (array) {
			for (let at = 0; at < 5; at++) {
				if (!chance(at < 3 ? 0.55 : 0.35)) continue;
				const n = target("int");
				// beyond the three that a list has, the default counts
				if (n && !items.some(x => x.n === n)) items.push({ at, n, d: at >= 3 || chance(0.3) ? whole() : undefined });
			}
		} else {
			const a = chance(0.7) ? target("int") : undefined;
			if (a) items.push({ at: "a", n: a });
			if (!a || chance(0.7)) {
				const dflt = chance(0.6);
				const n = target(dflt ? "int" : "oint");
				if (n && n !== a) items.push({ at: "b", n, d: dflt ? whole() : undefined });
			}
		}
		// Left out: a lone default in an object that assigns, `({ a: x = f() } = from)`, writes `x` before `f` runs, with or without programs.
		if (!array && !declare && items.length === 1 && items[0].d) {
			// `a` always has a value, where `b` may have none
			delete items[0].d;
			items[0].at = "a";
		}
		for (const [n, type] of made) add(c, n, type);
		if (!items.length) return { k: "do", e: mark(lit(own.length, "int"), "int") };
		return { k: "unpack", array, declare, items, e };
	}
	/** a `switch`, whose cases may run programs and may go on into the next one */
	function choose(c, deeper, d) {
		const on = c.gen && chance(0.4) ? run(c, "int", prog(c, "int", d - 1)) : expr(c, "int", d - 1);
		const inside = () => inner(c, { ...deeper, loops: [...c.loops, { sw: true }] });
		const cases = Array.from({ length: 1 + int(3) }, () => ({
			v: c.gen && chance(0.3) ? run(c, "int", prog(c, "int", 1)) : expr(c, "int", 1),
			body: block(inside(), some(c)),
			brk: chance(0.7),
		}));
		return { k: "switch", on, cases, dflt: chance(0.5) ? block(inside(), some(c)) : undefined };
	}
	function leave(c, d) {
		const jumps = [
			[2, () => ({ k: "return", e: expr(c, c.gives, d) })],
			[1, () => ({ k: "throw", e: thrown(c, d) })],
			[c.gen ? 1 : 0, () => ({ k: "do", e: run(c, "int", failing(c, d)) })],
			[c.loops.length ? 4 : 0, () => ({ k: "break" })],
			[c.loops.some(l => !l.sw) ? 3 : 0, () => ({ k: "continue" })],
		];
		const what = pick(jumps);
		return chance(c.trying || c.last ? 0.75 : 0.93) ? { k: "if", c: cond(c, 1), a: [what] } : what;
	}
	function loop(c, deeper) {
		const b = inner(c, { ...deeper, loops: [...c.loops, { sw: false }] });
		const form = pick([[4, () => "for"], [2, () => "while"], [0.8, () => "dowhile"], [3, () => "forof"]]);
		const s = { k: form };
		const bounded = e => ({ e: { k: "and", a: { k: "tick" }, b: e }, t: "bool" });
		const asked = () => c.gen && chance(0.3) ? { k: "less", a: run(c, "int", prog(c, "int", 2)), b: lit(2 + int(4), "int") } : expr(c, "bool", 2);
		if (form === "for") {
			s.n = name("i");
			s.from = expr(c, "int", chance(0.8) ? 0 : 2);
			const h = inner(c, { vars: [...c.vars, { n: s.n, type: "int", set: true }] });
			s.c = bounded(c.gen && chance(0.15) ? asked() : { k: "less", a: { k: "var", n: s.n }, b: chance(0.7) ? lit(2 + int(4), "int") : expr(h, "int", 2) });
			s.step = chance(0.75) ? lit(1, "int") : { k: "add", a: lit(1, "int"), b: expr(h, "int", 2) };
			add(b, s.n, "int");
		} else if (form === "forof") {
			s.n = name("i");
			s.of = expr(c, "arr", 2);
			add(b, s.n, "int");
		} else s.c = bounded(asked());
		s.body = [];
		if (s.n && chance(0.5)) s.body.push({ k: "keep", change: chance(0.4) ? s.n : undefined, e: mark({ k: "var", n: s.n }, "int") });
		if (s.n && chance(0.25) && names < 400) s.body.push(...capturing(b));
		if (chance(0.35)) s.body.push({ k: "if", c: s.n && chance(0.5) ? { e: { k: "same", a: { k: "var", n: s.n }, b: lit(int(3), "int") }, t: "bool" } : cond(b, 1), a: [{ k: chance(0.7) ? "continue" : "break" }] });
		s.body.push(...block(b, some(c), true));
		return s;
	}
	/** in a loop: a program that reads the variables of this turn, run now perhaps and once more after all the turns */
	function capturing(c) {
		const me = { n: name("f"), form: "fn", gives: "int", params: [] };
		const out = [declared(me, made(inner(c, { deep: c.deep + 1 }), me, 1 + int(2)), { itself: false })];
		c.vars.push(me);
		const p = call(c, me, 1);
		out.push({ k: "later", p });
		if (c.gen && chance(0.5)) out.push({ k: "do", e: mark(run(c, "int", p), "int") });
		return out;
	}

	// ---- the whole
	const top = { vars: [], gen: false, loops: [], gives: "int", deep: 0 };
	const shared = [];
	for (const [n, type, e] of [["s1", "int", lit(1, "int")], ["s2", "int", lit(0, "int")], ["s3", "bool", lit(chance(0.5), "bool")], ["s4", "oint", lit(chance(0.5) ? undefined : 2, "oint")],
		["s5", "arr", { k: "array", items: [1, 2, 3].map(v => lit(v, "int")) }], ["s6", "obj", { k: "object", a: lit(1, "int"), b: lit(undefined, "oint") }],
		["s7", "prog:int", { k: "succeed", e: lit(7, "int"), t: "int" }], ["s8", "handle", lit(undefined, "handle")]]) {
		shared.push({ k: "let", n, t: type, e });
		add(top, n, type);
	}
	const list = [];
	const count = 1 + int(1 + size);
	for (let i = 0; i < count; i++) {
		room = 8 + size * 8;
		if (chance(0.2)) list.push(...declarePair(top, 1 + int(1 + size)));
		else list.push(declareFunction(top, 1 + int(2 + size)));
	}
	const mains = [];
	const beside = 1 + int(4);
	for (let i = 0; i < beside; i++) {
		const n = name("h");
		room = 14 + size * 12;
		const gives = valueType();
		mains.push({ k: "let", n, t: "handle", e: { k: "run", p: { k: "gen", gives, body: body(top, [], gives, "gen", 4 + int(4 + 2 * size)) } } });
		add(top, n, "handle");
		mains.push({ k: "set", n: "s8", e: { k: "var", n } }); // so a run can also be stopped by itself or by what it started
	}
	if (can.stops) {
		// somebody stops them, now or later
		for (const v of vars(top, "handle")) {
			const stop = { k: "stop", h: { k: "var", n: v.n } };
			if (chance(0.12)) mains.push(stop);
			for (let i = int(3); i > 0; i--) mains.push({ k: "do", e: { k: "run", p: { k: "gen", gives: "oint", body: [{ k: "do", e: run(top, "oint", { k: "sleep", e: lit(int(4), "int") }) }, stop] } } });
		}
	}
	return { seed, size, fuel: 40 + int(40 + size * 40), body: [...shared, ...list, ...mains], shown: ["s1", "s2", "s3", "s4", "s5", "s6"] };
}
