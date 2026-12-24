// Each place that roblox-ts refuses `any` at: a name once, what is cast or in parentheses every time.
// ---
declare const x: any, c: string | undefined, a: string | undefined, b: string;⏎export const x2 = c || (a ?? (b as any));⏎export const x3 = ((a ?? b) as any) || c;⏎export const y1 = (a ?? (b as any)) && c;⏎export const y2 = c && (a ?? (b as any));⏎export const y3 = (x as any) && c;⏎declare function test(p: unknown): void;⏎test((c as any) && c);⏎export const n = +(x as any);⏎export function* g() { yield (x)["a"]; }⏎export function r() { return (x)["a"]; }
// ---
declare const x: any;⏎export function r1() { return (x)["a"]; }⏎export function r2() { return x["a"]; }⏎export function r3() { return (x).a; }⏎export function r4() { return (x)(); }⏎export const r5 = (x)[1];
// ---
declare const o: { a: any; b: { c: any }; [k: string]: any }; declare const x: any; declare const l: any[];⏎declare function f(...p: unknown[]): void;⏎f(o.a.z, o.a.z);⏎f((o.a).z, (o.a).z, o.a["z"]);⏎f(o.b.c.z, o.b.c.z);⏎f(o.zz.z, o.zz.z);⏎f(o["a"].z, o["a"].z);⏎f((x).z, (x).z, x.z, x.z);⏎f(...l); f(...l); f(...(l)); f(...o.a);⏎class K { q: any; m() { f(this.q.z, this.q.z); return this; } }⏎f(x!.z, (x as any).z, x!.z, -x, !x, x === 1, -(x), (x) || 1, x || 1, `${x}`, `${(x)}`);⏎export { K };
