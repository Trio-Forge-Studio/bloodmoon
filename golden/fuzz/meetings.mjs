// Programs for `meet.mjs`: three to six functions, classes and statements, beside and inside each other, each made of
// parts that rarely stand together in a test. Every list below is a part, and a seed picks from them. What one form
// alone may have is in `forms/`.
import { random } from "./gen.mjs";

export const PRELUDE = `declare function use(...xs: unknown[]): void;
declare function num(): number;
declare function maybe(): number | undefined;
declare function rec(): Rec;
declare function tup(x: number): LuaTuple<[number, number]>;
declare function prom(): Promise<number>;
declare function call<T>(f: (x: number, y: number) => T): T;
declare function gen(): Generator<number, string, unknown>;
declare function dec(...xs: unknown[]): (...ys: any[]) => void;
interface Rec { n: number; s?: string; xs: number[]; f?: (x: number) => number; m(x: number): number; r?: Rec }
declare const xs: number[], os: Rec[], ls: [number, number?][], mp: Map<string, number>, st: Set<number>, str: string, ob: { [k: string]: number };
declare let opt: Rec | undefined;
let p = 1, q = 2;
let fns: (() => unknown)[] = [];
`;

/** Parameters that give a number \`a\`, and arguments for them. */
const PARAMS = [
	["a: number", "1"], ["a = 1", ""], ["a: number, b = a + 1", "1"], ["a: number, ...more: number[]", "1, 2, 3"],
	["{ n: a, s = \"d\" }: { n: number; s?: string }", "{ n: 1 }"], ["[a, b]: [number, number]", "[1, 2]"], ["[a, ...more]: number[]", "[1, 2]"],
	["{ n: a, ...others }: { n: number; s?: string }", "{ n: 1 }"], ["{ n: a = num() }: { n?: number } = {}", ""],
	["a: number, c?: number", "1"], ["this: void, a: number", "1"], ["a: number, late: () => number = () => a", "1"], ["...[a, b]: [number, number]", "1, 2"],
	["a = num(), { n: b } = rec()", ""], ["_: unknown, a: number", "0, 1"], ["[[a], { n: b }]: [[number], { n: number }]", "[[1], { n: 1 }]"], ["...more: number[]", "1, 2"], ["{ [str]: a = 1 }: { [k: string]: number }", "ob"], ["[a]: Set<number>", "st"], ["[[, a]]: Map<string, number>", "mp"], ["[a, , b]: Generator<number, string, unknown>", "gen()"], ["a: number, cls = class { v = a; }", "1"], ["{ xs: [a = p++, ...more] }: Rec", "rec()"], ["a = q++, b = q++", ""],
	["a: number, each = function* () { yield a; }", "1"], ["a: number, [b = a, c] = tup(a)", "1"], ["{ n: a, r: { n: b } = rec() }: Rec", "rec()"],
];

const LOOPS = [
	(b, n) => `for (let i${n} = 0; i${n} < 3; i${n}++) { ${b} }`,
	(b, n) => `for (let i${n} = 0; i${n} < num(); i${n} += 2) { fns.push(() => i${n}); ${b} }`,
	(b, n) => `for (let i${n} = 0, j${n} = 5; i${n} < j${n}; i${n}++, j${n}--) { fns.push(() => i${n} + j${n}); ${b} }`,
	(b, n) => `for (let i${n} = 0; i${n} < 3; i${n}++) { fns.push(() => i${n}++); ${b} }`,
	(b, n) => `for (let i${n} = 5; i${n} >= 0; i${n}--) { use(i${n}); ${b} }`,
	b => `for (;;) { ${b} if (p > 9) break; }`,
	(b, n) => `for (const x${n} of xs) { fns.push(() => x${n}); ${b} }`,
	(b, n) => `for (let x${n} of xs) { x${n} += 1; fns.push(() => x${n}); ${b} }`,
	b => `for (p of xs) { ${b} }`,
	b => `for ([p, q] of ls as [number, number][]) { ${b} }`,
	(b, n) => `for (const [k${n}, v${n}] of mp) { use(k${n}, v${n}); ${b} }`,
	(b, n) => `for (const e${n} of mp) { use(e${n}); ${b} }`,
	(b, n) => `for (const x${n} of st) { use(x${n}); ${b} }`,
	(b, n) => `for (const c${n} of str) { use(c${n}); ${b} }`,
	(b, n) => `for (const x${n} of gen()) { use(x${n}); ${b} }`,
	(b, n) => `for (const x${n} of $range(1, num())) { fns.push(() => x${n}); ${b} }`,
	(b, n) => `for (let x${n} of $range(3, 1, -1)) { x${n}++; ${b} }`,
	(b, n) => `for (const [k${n}, v${n}] of pairs(ob)) { use(k${n}, v${n}); ${b} }`,
	(b, n) => `for (const { n: x${n}, r: { n: y${n} } = rec() } of os) { use(x${n}, y${n}); ${b} }`,
	(b, n) => `for (const [x${n}, y${n} = num()] of ls) { use(x${n}, y${n}); ${b} }`,
	(b, n) => `for (const [i${n}, x${n}] of ipairs(xs)) { use(i${n}, x${n}); ${b} }`,
	b => `while (p < 5) { p++; ${b} }`,
	b => `while (maybe() !== undefined) { ${b} }`,
	b => `do { p++; ${b} } while (p < num());`,
	(b, n) => `do { const w${n} = num(); fns.push(() => w${n}); ${b} } while (p++ < 3);`,
];
const WRAPS = [
	b => `{ ${b} }`,
	b => `if (p > 1) { ${b} }`,
	b => `if (num() > 1) { use(p); } else { ${b} }`,
	b => `try { ${b} } catch (e) { use(e); }`,
	b => `try { use(p); } catch { ${b} }`,
	b => `try { ${b} } finally { use(p); }`,
	b => `try { use(p); } finally { ${b} }`,
	b => `try { use(p); } catch (e) { ${b} } finally { use(q); }`,
	b => `try { ${b} } catch (e) { use(e); } finally { use(q); }`,
];
const SWITCHES = [
	b => `switch (p) { case 1: ${b} break; default: use(p); }`,
	b => `switch (p) { case 1: use(1); case 2: { ${b} } case num(): use(3); }`,
	b => `switch (num()) { case 1: case 2: ${b} default: use(4); break; }`,
	(b, n) => `switch (p) { case 1: const s${n} = num(); fns.push(() => s${n}); break; case 2: { ${b} } break; }`,
	b => `switch (p) { default: ${b} }`,
];

/** Statements that can stand anywhere. */
const PLAIN = [
	"use(a);", "[p, q] = [q, p];", "({ n: p, s: rec().s } = rec());", "[xs[0], xs[1]] = [1, 2];", "[p, q] = tup(a);", "[p = 3, q] = [maybe(), num()];",
	"const { n: nN, s = \"d\", ...restN } = rec(); use(nN, s, restN);", "const [uN, vN] = tup(a); use(vN, uN);", "const [uN, , vN = 3] = xs; use(uN, vN);", "let [uN, ...vN] = xs; uN++; use(vN);",
	"use(opt?.f?.(a), opt?.m(1));", "opt?.f?.(p++);", "use(opt?.xs[p++]);", "use(opt?.r?.r?.xs.size() ?? p++);", "opt?.xs.push(a);", "use((opt?.r)!.n);",
	"opt ??= rec();", "rec().s ??= `${a}`;", "use((rec().f ??= x => x + a));", "opt ||= rec();", "opt &&= rec();", "const lN = (p ??= 4); use(lN);",
	"rec().n += a;", "use(rec().n++);", "use(--rec().n);", "rec().xs[num()] += p++;", "xs[p++] = p;", "use(xs[p] = p++);", "use(p, p++, p);", "use(p + (p = 3), p);", "rec().xs[p] **= 2;", "p += tup(a)[0];",
	"use(...tup(a));", "use(tup(a)[1], ...xs);", "use(p++, ...str);", "const tN = tup(a); use(tN[0]);", "tup(a);", "use([...tup(a), ...mp, ...st]);", "use({ ...rec(), n: p++, [str]: p, ...opt });",
	"const wN = [...gen()]; use(wN);", "use(`${p++}${p}`);", "use(p > 1 ? p++ : num() > 1 && p);", "use(p++ || opt?.n || q);", "const { size: zN } = str as unknown as { size: number }; use(zN);",
	"use(new Map([[p++, p]]), new Set([...xs, p]));", "mp.set(str, p++).delete(\"k\");", "mp.forEach((v, k) => use(v, k, a));", "use(xs.map((x, i) => x + i + p++).filter(x => x > a));", "xs.push(p, num());", "use(xs.pop());", "delete ob[str];", "void num();", "use(-(p ** 2), !p, ~p);",
	"class IN { v = a; m() { return this.v + p; } } use(new IN().m());", "enum EN { A, B = 4 } use(EN.A, EN[p]);", "use(typeIs(p, \"number\"), str.size(), str.sub(p, a));", "if (opt?.n === undefined) use(1); else if (p++ > 1) use(2);", "const [[cN]] = [[num()]]; use(cN);", "let hN: number; hN = num(); fns.push(() => hN++);", "const { n: jN = p++, xs: [kN] } = rec(); use(jN, kN);",
	"use((p++, p));", "p++, q--;", "use(p++ + p, xs[p]!);", "fns[p]?.();", "use([p++, p, rec().n]);", "use(call((x, y = p++) => x + y));", "const fN = (x: number): number => (x > 1 ? fN(x - 1) : a); use(fN(3));",
];
const TUPLES = ["return $tuple(a, p++);", "return tup(a);", "return $tuple(...xs, 1);", "return $tuple();"].slice(0, 2);
/** The same with macros, tests of what is true, steps inside conditions, and patterns over other things than lists. */
const MORE = [
	"use(opt?.xs.map(x => x + p++).size());", "use(mp.get(str) ?? p++);", "use(xs.reduce((s, x) => s + x, p++));", "use(xs.find(x => x > a) ?? xs.findIndex(x => x === p));", "use(xs.some(x => x > a) && xs.every(x => x < p++));", "use(xs.join(\", \"), xs.includes(p), xs.indexOf(p++));", "xs.insert(p++, num());", "use(xs.remove(p), xs.unorderedRemove(0));", "xs.sort((x, y) => x > y);", "xs.clear();", "use(xs.shift(), xs.unshift(p++, a));", "use(st.has(p++), st.delete(a), st.size());", "use(st.isEmpty() || mp.isEmpty());", "st.add(p).add(p++);", "use(mp.has(str) ? mp.get(str)! : p);", "st.forEach(x => use(x, p++));", "use(xs.mapFiltered(x => (x > p ? x : undefined)));", "use(xs.filterUndefined().size(), xs.move(1, 2, p, []));", "use(ls.map(([x, y = p++]) => x + y));", "use(os.map(({ n, s = str }) => n + s));",
	"use([...str].size(), [...st, ...xs], [...mp]);", "use(str.upper().split(\",\")[p++]);", "use(str.find(\"x\")[0]);", "const [fsN, , feN] = str.gsub(\"a\", \"b\"); use(fsN, feN);", "use(math.max(...xs), math.clamp(p++, 0, a));", "use(new Vector3(p, a).add(new Vector3(1, p++)).mul(p).X);", "use(new Vector3(p).mul(new Vector3(a)).sub(rec() as never));", "use(new CFrame(p, 0, 0).mul(new CFrame()).Position);", "use(typeIs(opt, \"table\") && opt.n);", "use(typeOf(p) === \"number\");",
	"if (str) use(1); else use(2);", "use(!str, !p, !opt);", "use(str && p++);", "use(str || p++, a || q);", "use(p ? a : q);", "if (opt?.n) use(opt.n);", "if (!(opt?.s && p++)) use(1);", "while (xs[p] && p++ < 3) use(p);", "use(!!maybe(), !maybe());", "if (xs.size()) use(1);", "if ((p = num()) > 1 && (q = p++) < 3) use(q);", "if ((opt = undefined as Rec | undefined) || p++) use(opt);", "while ((p = num()) > 3) { use(p); if (q > 2) break; }", "do { use(p); } while ((p += 1) < 3 && q);", "for (let iN = (p++, 1); (iN += p) < 9; use(iN++)) use(iN);", "for (; p < 3; ) p++;", "for (let iN = 0, eN = xs.size(); iN < eN; ++iN) { if (xs[iN] === p) continue; use(iN); }",
	"p > 1 ? use(p++) : use(q++);", "p > 1 && use(p++);", "maybe() ?? use(p);", "void (p > 1 ? p++ : 0);", "(p > 1 ? xs : [1]).push(p);", "(opt ?? rec()).n++;", "use((opt ?? rec()).xs[p++] ?? 0);", "use(((p += 2), q) + p);", "use(p++ > 1 ? (q = p) : (p = q), p);",
	"const [saN, sbN] = str; use(sbN, saN);", "const [stN] = st; use(stN);", "const [[mkN, mvN], ...mrN] = mp; use(mkN, mvN, mrN);", "const [g1N, , g3N = p] = gen(); use(g1N, g3N);", "[p, q] = gen();", "[p] = st;", "[[, p]] = mp;", "const { [str]: okN, [\"k\"]: ovN = p++ } = ob; use(okN, ovN);", "({ [str]: p, k: q = 1 } = ob);", "({ n: p, r: { n: q } = rec() } = rec());", "({ n: rec().n, xs: [xs[p++], q] } = rec());", "[xs[p++], rec().n] = [p, q];", "[p, ...rec().xs] = xs;", "let orN; ({ n: p, ...orN } = rec()); use(orN);", "[p = num(), q = p] = tup(p);", "use(([p, q] = [q, p]));", "use(({ n: p } = rec()), p);", "const [nestN = [p++], { s: nsN } = rec()] = [undefined, opt]; use(nestN, nsN);",
	"use(p % 2, p / 3" + ", p << 2, p >>> 1, p & 3, p | q, p ^ 1);", "p <<= 1; p |= 2; p %= 7;", "use(\"a\" + p + q, `${str}${opt?.s}${[p++]}`);", "use(-(-p), - -p);", "use(p === q ? p !== q : p <= q);", "use({ p, [p++]: p, m() { return p; }, [`k${p}`]: q });", "use({ ...opt, ...(p > 1 ? { z: p++ } : {}), ...rec() });", "use({ a: { b: [p++, { c: p }] } }.a.b);", "use((() => { if (p > 1) return p++; })());", "use(function () { return p++; }());", "use([1, 2, 3].map((x) => { if (x > p) return; return x; }));", "use(new (class { v = p++; })().v);", "abstract class AbN { abstract w: number; go() { return this.w; } } class AcN extends AbN { w = p; } use(new AcN().go());", "class AsN { static z = p++; static { this.z += 1; } static go() { return this.z; } } use(AsN.go());", "class ApN { constructor(private v = p++, public w = v + 1) {} sum() { return this.v + this.w; } } use(new ApN().sum());", "const enum CeN { X = 1, Y = X << 2, Z = \"z\" } use(CeN.Y, CeN.Z);",
	"use(call(function (x, ...ys) { return x + ys.size() + p; }));", "task.spawn(() => use(p++));", "for (const [xN] of [tup(1), tup(2)]) use(xN);", "for (const { n: naN = 1, ...nrN } of os) { if (naN > p) continue; use(nrN); }", "for (const [iN, { n: noN }] of ipairs(os)) use(iN, noN);", "for (const xN of [...xs, p++]) { if (xN > 2) break; use(() => xN); }", "for (rec().n of xs) use(p);", "for (const xN of new Set([p, q])) { st.delete(xN); }", "for (const xN of p > 1 ? xs : [q]) use(xN);", "for (const cN of `${p}ab`) use(cN);",
	"ls[p]?.[1];", "use(ls[p]?.[1], ls[0]![0]++);", "use(os[p++]?.f?.(p) ?? os[p].m(p++));", "os[p].r!.r!.n ??= p++;", "os[p++].xs[p++] += p++;", "use((os[p].s ||= `${p++}`));", "opt!.r = opt;", "use(opt?.r?.m(p++) === undefined);", "delete os[p++].s;", "use(ob.a, ob[\"b c\"], ob[p]);", "ob[str] ??= p++;", "use(ob[str]++ + ob[str]);",
];
const RETURNS = ["return a;", "return;", "return opt?.n;", "return [a, ...xs];", "return () => a + p;", "return p++;", "return { a, q };", "return maybe() ?? a;", "return (p += a);", "return call(x => x);", "throw \"no\";", "return p > 1 ? a : undefined;", "return use(a);", "return opt?.f?.(a);", "return tup(a)[0];"];
const WAITS = ["await prom();", "const awN = await prom(); use(awN);", "use(p++, await prom(), p);", "p += await prom();", "for (const x of [await prom()]) use(x, await prom());", "use((await prom()) > 1 ? await prom() : p);", "use(opt?.f?.(await prom()));", "const { n: anN = await prom() } = rec(); use(anN);", "return await prom();", "rec().n += await prom();", "try { return await prom(); } catch { use(p); }", "use(...tup(await prom()));", "while ((await prom()) > 1) use(p);"];
const YIELDS = ["yield a;", "const ywN: unknown = yield a; use(ywN);", "use(p++, (yield a) as unknown as number, p);", "yield* gen();", "const yrN = yield* gen(); use(yrN);", "for (const x of xs) yield x + a;", "yield;", "try { yield a; } finally { use(p); }", "p = (yield p++) as unknown as number;", "use(opt?.f?.((yield 1) as unknown as number));", "yield* xs;", "yield [a, p++];", "while (((yield 2) as unknown as number) > 1) use(p);", "return (yield a) as unknown as number;"];

export class Maker {
	constructor(seed, extra) {
		this.next = random(seed);
		this.extra = extra;
		this.count = 0;
		this.about = [];
	}
	chance(x) { return this.next() < x; }
	pick(list) { return list[Math.floor(this.next() * list.length)]; }
	name(prefix) { return `${prefix}${this.count++}`; }

	/** A statement for a body of the kind `at`: `{ mode, loop, leaves, deep }`. */
	statement(at) {
		const roll = this.next();
		const own = this.count++;
		if (at.deep > 0 && roll < 0.24) return this.pick(LOOPS)(this.body({ ...at, loop: true, leaves: true, deep: at.deep - 1 }), own);
		if (at.deep > 0 && roll < 0.42) return this.pick(WRAPS)(this.body({ ...at, deep: at.deep - 1 }), own);
		if (at.deep > 0 && roll < 0.49) return this.pick(SWITCHES)(this.body({ ...at, leaves: true, deep: at.deep - 1 }), own);
		if (at.deep > 0 && roll < 0.56) return this.inner(at);
		const named = text => text.replace(/(?<=[a-zE])N\b|\bIN\b|\bEN\b/g, m => (m === "N" ? own : m[0] + own));
		if (roll < 0.66 && at.returns) return (this.chance(0.6) ? "if (p > 3) " : "") + (at.bare ? "return;" : this.pick(at.tuples ? TUPLES : RETURNS));
		if (roll < 0.76 && at.leaves) return (this.chance(0.7) ? "if (q > 2) " : "") + (at.loop && this.chance(0.5) ? "continue;" : "break;");
		if (roll < 0.88 && at.mode.async) return named(this.pick(WAITS));
		if (roll < 0.88 && at.mode.star) return named(this.pick(YIELDS));
		if (this.extra.length > 0 && this.chance(0.4)) return named(this.pick(this.extra));
		return named(this.pick(this.chance(0.55) ? MORE : PLAIN));
	}
	body(at) { return Array.from({ length: 1 + Math.floor(this.next() * 2.4) }, () => this.statement(at)).join(" "); }

	/** A function inside a body, called or kept there. */
	inner(at) {
		const f = this.func({ deep: at.deep - 1, form: this.pick(["decl", "expr", "arrow", "short"]) });
		if (f.form === "decl") return `${f.text(f.name)} ${this.chance(0.5) ? `use(${f.name}(${f.args}));` : `fns.push(${f.name} as never);`}`;
		return this.pick([`const ${f.name} = ${f.text()}; use(${f.name}(${f.args}));`, `use((${f.text()})(${f.args}));`, `use(${f.text()});`]);
	}

	/** A function of some form, mode and parameters: `text(name)` writes it. */
	func({ deep = 2, form, name = this.name("f"), modes, bare = false } = {}) {
		const mode = this.pick(modes ?? [{}, {}, { async: true }, { star: true }, ...(form === "arrow" ? [{}, { async: true }] : [{ star: true }])]);
		if (form === "arrow" || form === "short") delete mode.star;
		let [params, args] = this.pick(PARAMS);
		// roblox-ts makes Luau of a generator with a rest parameter that does not load.
		while (mode.star && params.includes("...") && !/^[{[]/.test(params)) [params, args] = this.pick(PARAMS);
		if (/^this/.test(params) && !(form === "decl" || form === "expr")) [params, args] = PARAMS[0];
		const tuples = !bare && !mode.async && !mode.star && this.chance(0.12);
		// One that gives several values may not end without.
		const inside = (/\ba\b/.test(params) ? "" : "const a = num(); ") + this.body({ mode, loop: false, leaves: false, returns: true, tuples, bare, deep }) + (tuples ? ` ${this.pick(TUPLES)}` : "");
		this.about.push(`${mode.async ? "async " : ""}${form}${mode.star ? "*" : ""}(${params})`);
		const [wait, star] = [mode.async ? "async " : "", mode.star ? "*" : ""];
		const text = title => {
			if (form === "short") return `${wait}(${params}) => ${this.pick(["use(a)", "a + p", "({ a, p })", "tup(a)", "p++", "opt?.f?.(a)", "[a, p]", "() => a", "(p = a)", "void p"]).replace(/\ba\b/g, /\ba\b/.test(params) ? "a" : "p")}`;
			if (form === "arrow") return `${wait}(${params}) => { ${inside} }`;
			if (form === "method") return `${wait}${star}${title}(${params}) { ${inside} }`;
			return `${wait}function${star}${title ? ` ${title}` : ""}(${params}) { ${inside} }`;
		};
		return { form, name, mode, params, args, text, inside };
	}

	declared() {
		const f = this.func({ form: "decl" });
				const call = `use(${f.name}(${f.args}));`;
		const place = this.pick(DECLARED);
		this.about.push(place[0]);
		return place[1](f.text, call, f, this);
	}
	expression() {
		const f = this.func({ form: this.pick(["expr", "arrow", "short"]) });
				const place = this.pick(PLACED);
		this.about.push(place[0]);
		return place[1](f.text(), f, this);
	}
	klass() {
		const name = this.name("C");
		const heir = this.pick(["", "", " extends Base", " extends Base", " extends Gen<number>", " extends (p > 1 ? Base : Base)", " extends mix(Base)"]);
		const members = [];
		const built = this.next();
		let args = "";
		if (built < 0.6) {
			const f = this.func({ form: "method", modes: [{}], bare: true, deep: 1 });
			let params = f.params.replace(/^this: void, /, "");
			if (this.chance(0.3) && params === "a: number") params = this.pick(["private a: number", "public readonly a: number", "public a = 3"]);
			members.push(`constructor(${params}) { ${heir ? this.pick(["super();", "super(p++);", "use(p); super(num());"]) : ""} ${f.inside} }`);
			args = f.args;
		}
		const amount = 1 + Math.floor(this.next() * 4);
		for (let i = 0; i < amount; i++) members.push(this.member(i, heir));
		const mark = this.chance(0.15) ? this.pick(["@dec(1) ", "@dec(p++) @dec(2) "]) : "";
		this.about.push(`class${heir}`);
		const text = (title, front = "") => `${front}class${title ? ` ${title}` : ""}${heir} { ${members.map(x => (named ? x : x.replace(/@dec\((p\+\+|\d+)\) /g, ""))).join("\n")} }`;
		const place = this.pick(CLASSED);
		// Only a declaration can have decorators.
		const named = !/expression|argument|at once|^returned|object literal|field/.test(place[0]);
		this.about.push(place[0]);
		const base = heir ? "class Base { n = 1; constructor(readonly x = 0) {} go(x: number): unknown { return x + this.n; } static make() { return new this(); } }\nclass Gen<T> extends Base { t?: T; }\nfunction mix<T extends new (...args: any[]) => Base>(B: T) { return class extends B { mixed = 1; }; }\n" : "";
		return base + place[1](text, mark, args, name, this);
	}
	member(i, heir) {
		const f = this.func({ form: "method", deep: 1 });
		const body = title => f.text(title);
		const arrow = () => this.func({ form: this.pick(["arrow", "expr", "short"]), deep: 1 }).text();
		const kind = this.pick([
			() => `m${i}= ${this.pick(["1", "p++", "num()", "xs.size()", "[...xs]", "opt?.n", "{ n: p }", "tup(1)[0]"])};`, () => `static s${i} = ${this.pick(["1", "p++", "num()", "[1]"])};`, () => `u${i}?: number;`,
			() => body(`m${i}`), () => body(`m${i}`), () => `static ${body(`s${i}`)}`, () => `["k${i}"] = p++;`, () => body(`["k ${i}"]`), () => body(`${i + 10}`), () => `${i + 20} = p;`, () => body("end").replace(/^/, i ? "static " : ""),
			() => `h${i} = ${arrow()};`, () => `static h${i} = ${arrow()};`, () => `w${i} = () => this;`, () => `static { ${this.body({ mode: {}, loop: false, leaves: false, returns: false, deep: 1 }).replace(/\ba\b/g, "p")} }`,
			() => `@dec(${i}) ${body(`m${i}`)}`, () => `@dec(p++) f${i} = p;`, () => `@dec(1) static ${body(`s${i}`)}`, () => `d${i}(@dec(1) x: number, @dec(2) y = 1) { return x + y; }`, () => `ov${i}(x: string): void; ov${i}(x: number): number; ov${i}(x: unknown) { return x as never; }`,
			() => (heir ? `go(x: number) { return ${this.pick(["super.go(x)", "[super.go(x), p++]", "() => super.go(x)", "super[\"go\"](p++)"])}; }` : `th${i}() { return this; }`), () => `static mk${i}() { return ${heir ? this.pick(["super.make()", "new this()"]) : "new this() as unknown"}; }`,
			() => `protected async a${i}() { return this; }`, () => `*it${i}() { yield this; }`, () => `toString() { return \`\${p}\`; }`,
		]);
		return kind();
	}
}

/** Where a declaration of a function stands. */
const DECLARED = [
	["top", (f, c, x) => `${f(x.name)}\n${c}`], ["used before", (f, c, x) => `${c}\n${f(x.name)}`], ["export", (f, c, x) => `${f(x.name).replaceAll(/^(?=(async )?function)/gm, "export ")}\n${c}`],
	["export default", (f, c, x) => `export default ${x.text(x.name)}\n${c}`], ["export default, no name", (f, c, x) => `export default ${x.text()}`], ["export default, no name, before", (f, c, x) => `use(p);\nexport default ${x.text()}\nuse(q);`],
	["export default by name", (f, c, x) => `${f(x.name)}\nexport default ${x.name};`], ["export in a list", (f, c, x) => `${f(x.name)}\nexport { ${x.name}, ${x.name} as other, ${x.name} as default };`],
	["namespace", (f, c, x) => `namespace N { ${x.text(x.name)} ${c} }`], ["exported from a namespace", (f, c, x) => `namespace N { export ${x.text(x.name)} ${c} export let v = p; v++; }\nuse(N.${x.name}(${x.args}));`],
	["nested namespace", (f, c, x) => `export namespace N.M { export ${x.text(x.name)} }\nuse(N.M.${x.name}(${x.args}));`],
	["block", (f, c, x) => `{ ${x.text(x.name)} ${c} }`], ["block, used before", (f, c, x) => `{ ${c} ${x.text(x.name)} }`], ["loop", (f, c, x) => `for (const x of xs) { ${x.text(x.name)} ${c} use(x); }`],
	["for loop", (f, c, x) => `for (let i = 0; i < 3; i++) { ${x.text(x.name)} ${c} fns.push(() => i); }`], ["switch clause", (f, c, x) => `switch (p) { case 1: ${x.text(x.name)} ${c} break; case 2: ${c} }`], ["switch, used before", (f, c, x) => `switch (p) { case 1: ${c} break; case 2: ${x.text(x.name)} }`],
	["try", (f, c, x) => `try { ${x.text(x.name)} ${c} } catch (e) { use(e); }`], ["catch", (f, c, x) => `try { use(p); } catch (e) { ${x.text(x.name)} ${c} }`], ["finally", (f, c, x) => `try { use(p); } finally { ${x.text(x.name)} ${c} }`],
	["if", (f, c, x) => `if (p > 1) { ${x.text(x.name)} ${c} } else { use(q); }`], ["in a function, after its return", (f, c, x) => `function outer() { return ${x.name}(${x.args}); ${x.text(x.name)} }\nuse(outer());`],
	["in a method", (f, c, x) => `class K { v = 1; run() { ${x.text(x.name)} return [${x.name}(${x.args}), this.v]; } }\nuse(new K().run());`], ["static block", (f, c, x) => `class K { static { ${x.text(x.name)} ${c} } }`],
	["with properties", (f, c, x) => `${x.text(x.name)}\nnamespace ${x.name}s { export const q = ${x.name}; }`], ["written later", (f, c, x) => `let kept: unknown;\n${x.text(x.name)}\nkept = ${x.name};\nuse(kept);`],
	["async function around", (f, c, x) => `async function outer() { const w = await prom(); ${x.text(x.name)} return [w, ${x.name}(${x.args})]; }\nuse(outer());`], ["generator around", (f, c, x) => `function* outer() { ${x.text(x.name)} yield ${x.name}(${x.args}); }\nuse([...outer()]);`],
];
/** Where a function that is a value stands. */
const PLACED = [
	["const", (e, f) => `const g = ${e};\nuse(g(${f.args}));`], ["let", (e, f) => `let g = ${e};\ng = g;\nuse(g(${f.args}));`], ["export const", (e, f) => `export const g = ${e};\nuse(g(${f.args}));`], ["export let", (e, f) => `export let g = ${e};\nuse(g(${f.args}));`],
	["export default", e => `export default ${e.startsWith("function") || e.startsWith("async function") ? `(${e})` : e};`], ["called at once", (e, f) => `use((${e})(${f.args}));`], ["called at once as a statement", (e, f) => `(${e})(${f.args});`],
	["object literal", (e, f) => `const o = { x: p++, g: ${e}, y: p };\nuse(o.g(${f.args}));`], ["method", (e, f) => `const o = { v: 1, ${f.form === "expr" ? `${f.mode.async ? "async " : ""}${f.mode.star ? "*" : ""}g(${f.params.replace("this: void, ", "")}) { ${f.inside} }` : `g: ${e}`} };\nuse(o.g(${f.args}));`],
	["computed key", (e, f) => `const o = { [str]: ${e}, ["k" + p++]: p };\nuse(o);`], ["spread object", e => `const o = { ...rec(), g: ${e} };\nuse(o.g);`], ["argument", e => `use(p++, ${e}, p);`], ["context", (e, f) => (f.params === "a: number" ? `use(call(${e.replace("a: number", "a")}));` : `use(call(${e} as never));`)],
	["array", (e, f) => `const l = [${e}, undefined];\nuse(l[0]);`], ["default of a parameter", (e, f) => `function outer(cb = ${e}) { return cb(${f.args}); }\nuse(outer());`], ["default of a pattern", (e, f) => `const { g = ${e} } = {} as { g?: undefined };\nuse(g(${f.args}));`],
	["class field", (e, f) => `class K { v = p; g = ${e}; }\nuse(new K().g(${f.args}));`], ["static field", (e, f) => `class K { static g = ${e}; }\nuse(K.g(${f.args}));`], ["either", (e, f) => `const g = p > 1 ? ${e} : undefined;\nuse(g?.(${f.args}));`], ["fallback", e => `const g = opt?.f ?? (${e});\nuse(g);`],
	["assigned", e => `let g: unknown;\ng = ${e};\nuse(g);`], ["assigned to a property", e => `const o: { g?: unknown } = {};\no.g ??= ${e};\nuse(o.g);`], ["returned", (e, f) => `function outer() { p++; return ${e}; }\nuse(outer()(${f.args}));`], ["in a loop", (e, f) => `for (let i = 0; i < 3; i++) { const g = ${e}; use(g(${f.args}), i); fns.push(() => i); }`],
	["in a namespace", (e, f) => `namespace N { export const g = ${e}; export let h = g; }\nuse(N.g(${f.args}), N.h);`], ["in new", e => `use(new Map([[1, ${e}]]));`], ["template", (e, f) => `use(\`\${p++}\${(${e})(${f.args})}\`);`], ["yielded", e => `function* outer() { const r: unknown = yield ${e}; return r; }\nuse(outer());`], ["thrown", e => `try { throw ${e}; } catch (e) { use(e); }`], ["as", (e, f) => `const g = (${e}) as (...ys: unknown[]) => unknown;\nuse(g(${f.args}));`], ["satisfies", e => `const g = (${e}) satisfies unknown;\nuse(g);`],
];
/** Where a class stands. */
const CLASSED = [
	["top", (c, d, a, n) => `${d}${c(n)}\nuse(new ${n}(${a}));`], ["export", (c, d, a, n) => `${d}export ${c(n)}\nuse(new ${n}(${a}));`], ["export default", (c, d, a, n) => `${d}export default ${c(n)}\nuse(new ${n}(${a}));`], ["export default, no name", (c, d) => `${d}export default ${c()}`], ["export default, no name, before", (c, d) => `use(p);\n${d}export default ${c()}\nuse(q);`],
	["abstract", (c, d, a, n) => `${d}${c(n, "abstract ")}\nuse(${n});`], ["export default abstract", (c, d) => `${d}export default ${c(undefined, "abstract ")}`], ["expression", (c, d, a, n) => `const K = ${c()};\nuse(new K(${a}));`], ["named expression", (c, d, a, n) => `const K = ${c(n)};\nuse(new K(${a}));`], ["argument", c => `use(p++, ${c()}, p);`],
	["export default of an expression", (c, d, a, n) => `export default (${c()});`], ["new at once", (c, d, a) => `use(new (${c()})(${a}));`], ["returned", (c, d, a) => `function make() { return ${c()}; }\nuse(new (make())(${a}));`], ["in a function", (c, d, a, n) => `function make() { ${d}${c(n)} return new ${n}(${a}); }\nuse(make());`],
	["in a loop", (c, d, a, n) => `for (let i = 0; i < 3; i++) { ${c(n)} use(new ${n}(${a}), i); fns.push(() => i); }`], ["in a switch", (c, d, a, n) => `switch (p) { case 1: ${c(n)} use(new ${n}(${a})); break; default: use(p); }`], ["in a try", (c, d, a, n) => `try { ${c(n)} use(new ${n}(${a})); } catch { use(p); }`],
	["in a namespace", (c, d, a, n) => `namespace N { ${d}export ${c(n)} }\nuse(new N.${n}(${a}));`], ["object literal", (c, d, a) => `const o = { K: ${c()} };\nuse(new o.K(${a}));`], ["field", (c, d, a) => `class Out { static K = ${c()}; }\nuse(new Out.K(${a}));`], ["used before", (c, d, a, n) => `const early = () => new ${n}(${a});\n${d}${c(n)}\nuse(early());`], ["extended", (c, d, a, n) => `${c(n)}\nclass Heir extends ${n} {}\nuse(Heir);`],
];

/** Around one or two of the others, which then see its variables. */
const AROUND = [
	(b, n) => `function around${n}(v = p) { ${b} return v; }\nuse(around${n}());`, (b, n) => `const around${n} = (v = p) => { ${b} fns.push(() => v++); };\naround${n}();`, (b, n) => `for (let i = 0; i < 2; i++) { ${b} fns.push(() => i); }`, (b, n) => `for (const [k, v] of mp) { ${b} if (v > 1) continue; use(k); }`,
	b => `try { ${b} } catch (e) { use(e); } finally { p++; }`, (b, n) => `class Around${n} { v = 1; run(w = this.v) { ${b} return () => this.v + w; } }\nuse(new Around${n}().run()());`, (b, n) => `async function around${n}() { const v = await prom(); ${b} return v; }\nuse(around${n}());`,
	(b, n) => `function* around${n}() { const v = (yield p++) as unknown as number; ${b} yield v; }\nuse([...around${n}()]);`, b => `switch (p) { case 1: { ${b} } default: use(q); }`, (b, n) => `const around${n} = { v: 1, run() { ${b} return this.v; } };\nuse(around${n}.run());`, b => `if (p > 1) { ${b} } else if (p++ > 2) { use(q); }`,
];
/** Names that the lists of places use, each of which every part of a program has for itself. */
const OWN = /\b(g|o|K|N|M|l|h|outer|early|kept|Heir|Out|make|Base|Gen|mix)\b/g;

/**
 * The program of `seed`, and what is in it. `extra` are more statements for its bodies, `top` what goes
 * before it, and without `exports` nothing is a default export.
 */
const SHARED = r => [`${r}++;`, `use(${r}++, ${r});`, `use(--${r});`, `${r} += p;`, `[${r}, p] = [p, ${r}];`, `({ n: ${r} } = rec());`, `[${r} = 3] = xs;`, `for (${r} of xs) use(${r});`, `for (${r} = 0; ${r} < 3; ${r}++) fns.push(() => ${r});`, `use({ ${r.includes(".") ? "e: " : ""}${r} });`, `fns.push(() => ${r}++);`, `use((${r} = p++));`, `${r} ||= 1;`, `use(\`\${${r}}\`);`, `const cpN = ${r}; ${r} = cpN + 1; use(cpN);`, `[, ${r}] = tup(p);`, `if ((${r} = num()) > 1) use(${r});`, `while (${r}-- > 1) use(p);`, `use(p + ${r}, (${r} += 1), ${r});`];
export function meeting(seed, { extra = [], top = "", parts = 3 + (seed % 4), exports = true } = {}) {
	let own = "";
	// Variables that others can see are written through a table.
	if (exports && seed % 3 === 0) {
		extra = [...extra, ...SHARED("ex")];
		own += "export let ex = 1;\n";
	}
	if (exports && seed % 5 < 2) {
		extra = [...extra, ...SHARED("Ns.nx"), "use(Ns.up(), Ns.nx);", "use(new Ns.Kl().v);"];
		own += "namespace Ns { export let nx = 1; export const up = () => nx++; export function set(x: number) { [nx] = [x]; for (nx of xs) use(nx); return { nx }; } export class Kl { v = nx++; } nx += 2; }\n";
	}
	const m = new Maker(seed, extra);
	const pieces = [];
	let hasDefault = false;
	while (pieces.length < parts) {
		const roll = m.next();
		const told = m.about.length;
		let text = roll < 0.28 ? m.declared() : roll < 0.58 ? m.expression() : roll < 0.8 ? m.klass() : m.body({ mode: {}, loop: false, leaves: false, returns: false, deep: 3 }).replace(/\ba\b/g, "p");
		if (/^(@.*)?export default|as default/m.test(text)) {
			if (hasDefault || !exports) {
				m.about.length = told;
				continue;
			}
			hasDefault = true;
		}
		text = text.replace(OWN, `$1${pieces.length}`);
		// Exports and namespaces only stand at the top.
		if (m.chance(0.4) && !/^(@.*)?(export|namespace) /m.test(text)) {
			const other = pieces.length > 0 && !/^(@.*)?(export|namespace) /m.test(pieces.at(-1)) && m.chance(0.5) ? pieces.pop() : "";
			text = m.pick(AROUND)(`${other}\n${text}\n`, m.count++);
		}
		pieces.push(text);
	}
	return { text: `${top}${PRELUDE}${own}${pieces.join("\n")}\n`, about: m.about.join(", ") };
}
