// Parameters whose context takes one of several lists.
type Args = [kind: "a", n: number] | [kind: "b", s: string];
type F = (...a: Args) => void;
declare function on(f: F): void;
declare function gen<T extends unknown[]>(x: T, f: (...a: T) => void): void;
declare const args: Args;
declare const bb: boolean;

export namespace N0 {
	export const f: F = (kind, v) => { if (kind === "a") print(v + 1); else print(v.size()); };
}

export namespace N1 {
	export const f: F = function (kind, v) { if (kind === "a") print(v + 1); else print(v.size()); };
}

export namespace N2 {
	export const f: F = (kind, v) => { switch (kind) { case "a": print(v + 1); break; case "b": print(v.size()); } };
}

export namespace N3 {
	export const f: F = (kind, v) => { print(kind === "a" ? v + 1 : v.size()); };
}

export namespace N4 {
	export const f: F = (kind, v) => { v = 1; if (kind === "a") v + 1; };
}

export namespace N5 {
	export const f: F = (kind, v?) => { if (kind === "a") v + 1; };
}

export namespace N6 {
	export const f: F = (kind: "a" | "b", v) => { if (kind === "a") v + 1; };
}

function case7() {
	on((kind, v) => { if (kind === "a") v + 1; else v.size(); });
}

function case8() {
	on((kind, v) => { if (kind !== "a") return v.size(); return v + 1; });
}

function case9() {
	gen(args, (kind, v) => { if (kind === "a") v + 1; else v.size(); });
}

function case10() {
	on((kind, v) => { const g = () => { if (kind === "a") return v + 1; return v.size(); }; g(); });
}

function case11() {
	on((kind, v) => { if (kind === "a") { [1].forEach(() => v + 1); } });
}

function case12() {
	const o: { m(...a: Args): void } = { m(kind, v) { if (kind === "a") v + 1; else v.size(); } };
}

function case13() {
	const o: { m: F } = { m: (kind, v) => { if (kind === "a") v + 1; else v.size(); } };
}

export namespace N14 {
	export const f: (this: Part, ...a: Args) => void = function (kind, v) { if (kind === "a") v + 1; else v.size(); };
}

function case15() {
	type G = (...a: [true, number] | [false, string]) => void; const f: G = (ok, v) => { if (ok) v + 1; else v.size(); };
}

function case16() {
	type G = (...a: [true, number] | [false, string]) => void; const f: G = (ok, v) => { if (!ok) return; v + 1; };
}

function case17() {
	type G = (...a: [1, number] | [2, string]) => void; const f: G = (ok, v) => { if (ok === 1) v + 1; };
}

function case18() {
	type G = (...a: [undefined, string] | [Part, undefined]) => void; const f: G = (x, v) => { if (x) { x.Name; const z: undefined = v; } else v.size(); };
}

namespace case19 {
	type G<T> = (...a: [ok: true, v: T] | [ok: false, e: string]) => void; declare function run<T>(x: T, g: G<T>): void; run(1, (ok, v) => { if (ok) v + 1; else v.size(); });
}

namespace case20 {
	type Ev = { a: [number]; b: [string] }; type U = { [K in keyof Ev]: [K, ...Ev[K]] }[keyof Ev]; declare function hub(f: (...x: U) => void): void; hub((k, v) => { if (k === "a") v + 1; else v.size(); });
}

namespace case21 {
	declare const sig: RBXScriptSignal<(...a: Args) => void>; sig.Connect((k, v) => { if (k === "a") v + 1; else v.size(); });
}

namespace case22 {
	declare const h: F | undefined; const f: typeof h = (k, v) => { if (k === "a") v + 1; };
}

export namespace N23 {
	export function f(...[k, v]: Args) { if (k === "a") v + 1; else v.size(); }
}

export namespace N24 {
	export const f = (...[k, v]: Args) => { if (k === "a") v + 1; else v.size(); };
}

export namespace N25 {
	export const f: F = ((k, v) => { if (k === "a") v + 1; });
}

export namespace N26 {
	export const f = ((k, v) => { if (k === "a") v + 1; }) as F;
}

export namespace N27 {
	export const f = ((k, v) => { if (k === "a") v + 1; }) satisfies F;
}

export namespace N28 {
	export const f: F = (k, v) => { while (k === "a") { v + 1; break; } };
}

export namespace N29 {
	export const f: F = (k, v) => k === "a" && v + 1;
}

export namespace N30 {
	export const f: F = async (k, v) => { await Promise.delay(1); if (k === "a") v + 1; };
}
