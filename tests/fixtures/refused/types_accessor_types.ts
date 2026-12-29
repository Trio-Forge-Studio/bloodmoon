// Properties whose getter and setter have different types.
// ---
interface P { get x(): number; set x(value: number | string); } declare const p: P; p.x = "a"; p.x = true; const p1: undefined = p.x;
// ---
interface P { get x(): number; set x(value: number | string); } declare const p: P; p["x"] = "a"; p["x"] = true;
// ---
interface G<T> { get x(): T; set x(value: T | undefined); y: T } declare const g: G<1>; g.x = undefined; g.x = 1; g.x = 2; const g1: undefined = g.x;
// ---
interface G<T> { get x(): T; set x(value: T | undefined); y: T } interface H extends G<string> { z: 1 } declare const h: H; h.x = undefined; h.x = "a"; h.x = 2;
// ---
interface R { get x(): number; } declare const r: R; r.x = 1;
// ---
interface S { set x(v: string); } declare const s: S; s.x = "a"; s.x = 1; const s1: undefined = s.x;
// ---
interface T1 { set x(v: string); get x(): string | number } declare const t: T1; t.x = "a"; t.x = 1; const t1: undefined = t.x;
// ---
declare class C<T> { get a(): T; set a(v: T[] | undefined); static get s(): 1; static set s(v: 2); get b(): T; } declare const k: C<5>; k.a = [5]; k.a = 5; k.a = undefined; k.b = 5; const k1: undefined = k.a;
// ---
declare class C<T> { get a(): T; set a(v: T[] | undefined); static get s(): 1; static set s(v: 2); get b(): T; } C.s = 2; C.s = 1; const c1: undefined = C.s;
// ---
type O = { get x(): number; set x(v: string) }; declare const o: O; o.x = "a"; o.x = 1; const o1: undefined = o.x;
// ---
interface P { get x(): number; set x(value: number | string); } type O = { get x(): number; set x(v: string) }; declare const p: P; declare const o: O; p.x += 1; o.x += 1; p.x ??= "a"; o.x++;
// ---
interface P { get x(): number; set x(value: number | string); } type O = { get x(): number; set x(v: string) }; declare const p: P; declare const o: O; [p.x, o.x] = ["a", "b"]; [p.x, o.x] = [true, 1];
// ---
interface P { get x(): number; set x(value: number | string); } type O = { get x(): number; set x(v: string) }; declare const p: P; declare const o: O; ({ a: p.x, b: o.x } = { a: "a", b: 1 });
// ---
interface P { get x(): number; set x(value: number | string); } declare const p: P; const p2: { x: number } = p; const p3: P = { x: 1 }; const p4: P = { x: "a" };
// ---
interface P { get x(): number; set x(value: number | string); } declare const p: P; function f<K extends "x">(key: K, q: P & { w: 1 }) { p[key] = "a"; q.x = "a"; q.x = true; }
// ---
interface P { get x(): number; set x(value: number | string); } type K1 = P["x"]; const k2: undefined = 0 as K1;
// ---
interface P { get x(): number; set x(value: number | string); } declare const p: P; p.x = "a"; const p5: undefined = p.x;
// ---
function narrow(q: { get x(): string | undefined; set x(v: number | undefined) }) { q.x = undefined; const z: 5 = q.x; q.x = 1; const w: 5 = q.x; if (q.x !== undefined) { const v: 5 = q.x; } }
// ---
interface P { get x(): number; set x(value: number | string); } type O = { get x(): number; set x(v: string) }; declare const u: P | O; u.x = "a"; u.x = 1; u.x = true;
// ---
type O = { get x(): number; set x(v: string); b: string }; declare const o: O; const q: Partial<O> = {}; q.x = 1; q.x = "a"; type M<T> = { [K in keyof T]: T[K] }; declare const m: M<O>; m.x = 1; m.x = "a"; declare const p: Pick<O, "x">; p.x = 1; p.x = "a"; const r = { ...o }; r.x = 1; r.x = "a";
// ---
type O = { get x(): number; set x(v: string); b: string }; declare const o: O; declare const k: "x" | "b"; o[k] = "a"; o[k] = 1; declare const j: O & { x: number }; j.x = "a"; j.x = 1; declare const l: O & { c: 1 }; l.x = "a"; l.x = 1;
// ---
type O = { get x(): number; set x(v: string) }; type P = { get x(): number; set x(v: string | boolean) }; declare const u: O | P; u.x = true; u.x = "a"; u.x = 1; declare const w: O & { c: 1 } | { x: boolean }; w.x = "a"; w.x = true; w.x = 1;
// ---
interface P { get x(): number; set x(v: number | string) } function f<T extends P>(q: T) { q.x = "a"; q.x = true; const y: string = q.x; } function g<K extends keyof P>(q: P, k: K) { q[k] = 1; }
// ---
interface P { get x(): number; set x(v: number | string) } declare const p: P; p.x = "a"; p.x += 1; p.x = 1; p.x += 1; p.x = "b"; p.x -= 1;
