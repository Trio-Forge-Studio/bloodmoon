export const a: import("./lib").Box<number> = { v: 1 };
export const b: import("./lib").Kind = "a";
export const c: import("./lib").N.T = 2;
export const d: import("./lib").N.M.U = { q: "" };
export const e = (k: import("./lib").E, l: import("./lib").E.A) => k + l;
export function g(x: import("./lib").C, y: import("./lib").default) { return x.a + y.d; }
export const h: import("./lib").G<string> = 1;
export const i: typeof import("./lib").value = 1;
export function j(m: typeof import("./lib")) { return m.f() + m.N.x + m.value; }
export function k(x: typeof import("./lib").N.x, y: typeof import("./lib").C.s) { return `${x}${y}`; }
export function l(x: import("./eq").P, y: import("./ty"), z: typeof import("./eq").z) { return x.p + y.t + z; }
export const m: import("./again").Space.M.U = { q: "" };
export const n: import("./again").whole.N.M.U = m;
export function o(x: typeof import("./again").OnlyType, y: import("./again").Box<import("./again").Kind>) { return x.s + y.v; }
export type P<T> = import("./lib").Box<T>;
export const p: P<string> = { v: "s" };
export interface Q extends Array<import("./lib").Box<string>> {}
export const q = (x: Q) => x.size() + x[0].v.size();
export const r = (x: import("./lib").Rec) => x.all[0].next;
export const s = (x: import("./lib").Small) => x;
export let t = i;
export const u = { i, j: [i] };
export let v: typeof import("./lib").value | "x" = 1;
export const w = v;
export class Fields {
	readonly one: typeof import("./lib").value = 1;
	two: typeof import("./lib").value = 1;
}
export const x = new Fields().one;
