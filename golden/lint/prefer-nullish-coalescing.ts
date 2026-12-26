// rules: @typescript-eslint/prefer-nullish-coalescing
declare let s: string | undefined;
declare let n: number | undefined;
declare let flag: boolean | undefined;
declare let sure: string;
declare let part: Part | undefined;
declare let nil: string | null;
declare let both: string | null | undefined;
declare let loose: any;
declare let dark: unknown;
declare let gone: void;
declare let never: never;
declare const list: Array<string | undefined>;
declare const map: Map<string, number>;
declare let obj: { a?: { b?: string; c: number; "d e"?: string }; f?: () => string | undefined; k?: string };
declare const key: "k";
declare function make(): string | undefined;
declare function use(...args: Array<unknown>): void;
function or() {
	use(s || "a", n || 1, flag || true, sure || "a", part || undefined, nil || "a", both || "a", loose || 1, dark || 1, gone || 1);
	use(s /* why */ || "a", (s) || ("a"), s || sure || "b", (s || sure) || "b", s || (nil || "a"), s && nil || "a", s || nil && "a");
	use(make() || "a", list[0] || "a", map.get("a") || 1, obj.a?.b || "a", obj.f?.() || "a", s ?? (nil || "a"), never || 1);
}
function assigned() {
	s ||= "a";
	sure ||= "a";
	(n) ||= 1;
	obj.k ||= "a";
}
function conditions() {
	if (s || nil) use(1);
	while (s || nil) use(1);
	do use(1); while (s || nil);
	for (; s || nil;) use(1);
	use(s || nil ? 1 : 2, !(s || nil), !(s || nil) ? 1 : 2, (sure ? s || nil : 1) ? 1 : 2, (use(1), s || nil) ? 1 : 2, (s || nil, use(1)) ? 1 : 2);
	if (sure === (s || nil)) use(1);
	if (use(s || nil) as never) use(1);
	use(s ? s : "a", !s ? "a" : s, s ? "a" : s, !s ? s : "a", sure ? sure : "a", (s) ? (s) : "a", s ? sure : "a", !(s) ? "a" : s, !!s ? s : "a");
	use(obj.a ? obj.a : 1, obj.a?.b ? obj.a.b : 1, obj.a?.b ? obj.a?.b : 1, obj["a"] ? obj.a : 1, obj.k ? obj["k"] : 1, obj[key] ? obj[key] : 1);
	use(obj[key] ? obj.k : 1, obj.a?.["d e"] ? obj.a["d e"] : 1, obj["a"]?.["b"] ? obj["a"]["b"] : 1, list[0] ? list[0] : 1, list[0] ? list[1] : 1, list[0x1] ? list[1] : 1);
	use(make() ? make() : 1, obj.f?.() ? obj.f?.() : 1, obj.a!.b ? obj.a!.b : 1, (obj.a as { b?: string }).b ? 1 : 2, -n! ? n : 1);
	use(s === undefined ? "a" : s, s !== undefined ? s : "a", s === undefined ? s : "a", undefined === s ? "a" : s, s == undefined ? "a" : s, s != null ? s : "a", sure === undefined ? "a" : sure);
	use(nil === undefined ? "a" : nil, nil === null ? "a" : nil, nil !== null ? nil : "a", both === null ? "a" : both, both === undefined ? "a" : both, both == null ? "a" : both, both == undefined ? "a" : both);
	use(both === null || both === undefined ? "a" : both, both !== null && both !== undefined ? both : "a", both === null && both === undefined ? "a" : both, both == null || both === undefined ? "a" : both);
	use(both !== null || both !== undefined ? both : "a", both !== null && both !== null ? both : "a", undefined === null || both === null ? "a" : both, both === null || s === undefined ? "a" : both);
	use(both !== undefined && both != null ? both : "a", (both === null) || (both === undefined) ? ("a") : (both), null === both || undefined === both ? "a" : both, both > null! ? both : "a");
	use(obj.a?.b !== undefined && obj.a.b !== null ? obj.a.b : "a", obj.a?.b === undefined ? "a" : obj.a.b, loose === undefined ? 1 : loose, dark === undefined ? 1 : dark, dark == undefined ? 1 : dark);
	use(s === s ? s : "a", s === "a" ? s : "b", flag === undefined ? true : flag, flag ? flag : 1, sure ? 1 : s ? s : "a", (s ? s : nil) ? 1 : 2);
}
function if0() {
	if (!s) s = "a";
}
function if1() {
	if (!s) {
		s = "a";
	}
}
function if2() {
	if (!s) { s = "a"; use(1); }
}
function if3() {
	if (!s) { s = "a" } else { use(1); }
}
function if4() {
	if (s) s = "a";
}
function if5() {
	if (s === undefined) s = "a";
}
function if6() {
	if (s == undefined) { s = "a"; }
}
function if7() {
	if (s !== undefined) s = "a";
}
function if8() {
	if (!sure) sure = "a";
}
function if9() {
	if (!n) n += 1;
}
function if10() {
	if (!obj.k) obj.k = "a";
}
function if11() {
	if (!obj.k) obj["k"] = "a";
}
function if12() {
	if (both === null || both === undefined) both = "a";
}
function if13() {
	if (both !== null && both !== undefined) both = "a";
}
function if14() {
	if (!s) nil = "a";
}
function if15() {
	if (!s) (s = "a");
}
function if16() {
	if (!s) {
		// first
		s = "a"; // last
	} else if (!nil) nil = "a";
}
function if17() {
	if (!s) {}
}
function if18() {
	if (!s) use(1);
}
function if19() {
	if (nil === undefined) nil = "a";
}
class Box<T> {
	#own?: string;
	other?: string;
	value?: T;
	read() {
		use(this.#own ? this.#own : "a", this.#own || "a", this.other ? this.other : "a", this.value || 1, this ? this : 1);
		if (!this.#own) this.#own = "a";
		if (!this.other) this.other = "a";
	}
}
function generic<T, U extends string | undefined, V extends string, W extends unknown, X extends { a?: string }, K extends keyof X, Y extends string | null>(t: T, u: U, v: V, w: W, x: X, k: K, y: Y, z: T | undefined, q: NonNullable<T> | undefined) {
	use(t || 1, u || 1, v || 1, w || 1, x.a || 1, x[k] || 1, y || 1, z || 1, q || 1);
	use(t === undefined ? 1 : t, u === undefined ? 1 : u, v === undefined ? 1 : v, w === undefined ? 1 : w, x.a === undefined ? 1 : x.a, x[k] === undefined ? 1 : x[k], y === undefined ? 1 : y);
	use(z === undefined ? 1 : z, q === undefined ? 1 : q, u === null ? 1 : u, y === null ? 1 : y, v === null ? 1 : v, k === undefined ? 1 : k);
}
use(unknownName || 1, unknownName ? unknownName : 1, unknownName === undefined ? 1 : unknownName);
export { Box, generic, or, assigned, conditions, if0, if1, if2, if3, if4, if5, if6, if7, if8, if9, if10, if11, if12, if13, if14, if15, if16, if17, if18, if19 };
