// What an item of a generic array takes.
declare const n: number;
declare const s: string;

export namespace N0 {
	export const f = <const T extends readonly string[]>(x: T): T[number] => x[0];
}

export namespace N1 {
	export const f = <T extends readonly string[]>(x: T): T[number] => x[0];
}

export namespace N2 {
	export const f = <T extends string[]>(x: T): T[number] => x[0];
}

export namespace N3 {
	export const f = <T extends string[]>(x: T): T[number] => "a";
}

export namespace N4 {
	export const f = <T extends string[]>(x: T): T[0] => "a";
}

export namespace N5 {
	export const f = <T extends string[]>(x: T, i: number): T[number] => x[i];
}

export namespace N6 {
	export const f = <T extends string[], K extends number>(x: T, i: K): T[K] => "a";
}

export namespace N7 {
	export const f = <T extends string[], K extends number>(x: T, i: K): T[K] => x[i];
}

export namespace N8 {
	export const f = <T extends { [k: number]: string }>(x: T): T[number] => "a";
}

export namespace N9 {
	export const f = <T extends { a: string }>(x: T): T["a"] => "a";
}

export namespace N10 {
	export const f = <T extends { a: string }>(x: T): T["a"] => x["a"];
}

export namespace N11 {
	export const f = <T extends { a: string }>(x: T): T["a"] => x.a;
}

export namespace N12 {
	export const f = <T extends [string, number]>(x: T): T[0] => "a";
}

export namespace N13 {
	export const f = <T extends [string, number]>(x: T): T[0] => x[0];
}

export namespace N14 {
	export const f = <T extends [string, number]>(x: T): T[number] => "a";
}

export namespace N15 {
	export const f = <T extends [string, number]>(x: T): T[number] => x[1];
}

export namespace N16 {
	export const f = <T extends unknown[]>(x: T): T[number] => 1;
}

export namespace N17 {
	export const f = <T extends unknown[]>(x: T): T[number] => x[0];
}

export namespace N18 {
	export const f = <T extends unknown[]>(x: T): T[number] | undefined => x[0];
}

export namespace N19 {
	export const f = <T extends defined[]>(x: T): T[number] => x[0];
}

export namespace N20 {
	export function f<T extends readonly unknown[]>(x: T): T[number] { return x[math.random(0, x.size() - 1)]; }
}

export namespace N21 {
	export function f<T extends string[]>(x: T) { x[0] = "a"; }
}

export namespace N22 {
	export function f<T extends string[]>(x: T, y: T[number]) { x[0] = y; const z: string = y; }
}

export namespace N23 {
	export function f<T extends { a: string }>(x: T, y: T["a"]) { x.a = y; x["a"] = "a"; }
}

export namespace N24 {
	export function f<T extends string[]>(x: T, g: (y: T[number]) => void) { g(x[0]); g("a"); for (const v of x) g(v); x.forEach((v) => g(v)); }
}

export namespace N25 {
	export function f<T extends string[][]>(x: T): T[number][number] { return "a"; }
}

export namespace N26 {
	export function f<T extends string[][]>(x: T): T[number][number] { return x[0][0]; }
}

function case27() {
	interface I<T extends string[]> { v: T[number] } function f<T extends string[]>(x: T): I<T> { return { v: "a" }; }
}

function case28() {
	class C<T extends string[]> { constructor(private x: T) {} first(): T[number] { return this.x[0]; } rnd(): T[number] | undefined { return this.x[n]; } }
}

export namespace N29 {
	export function f<T extends Record<number, string>>(x: T, i: number): T[number] { return x[i]; }
}
