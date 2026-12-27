export {};
declare function id<T>(v: T): T;
declare function first<T>(v: T[]): T;
declare function pair<T>(v: { y: T }): T;
declare function two<T>(v: T, w: T): T;
type Resolve<T> = T extends () => infer R ? R : T;
type Validate<def> = { [K in keyof def]: def[K] extends () => infer R ? () => R : def[K] };
interface Scope<def> { type<k extends keyof def>(k: k): Resolve<def[k]> }
interface Type<T> { pipe<U>(f: (x: T) => U): Type<U> }
declare function scope<const def>(def: Validate<def>): Scope<def>;
declare function type<T>(x: T): Type<T>;
interface Up { kind: string }
// ---
type Non<T> = { [P in keyof T]: undefined extends T[P] ? never : P }[keyof T]; type Child<T> = { [P in Non<T>]: T[P] }; interface W { type: "list"; size?: number; each: Child<W> } export declare const x: Child<W>; // wording: the mapped type is shown worked out, not as it is written
interface C { [k: string]: keyof C; } declare const c: C; const n: number = c.a;
interface C { [k: string]: keyof C; a: "a" }
declare namespace A { export import Q = A.Q; } declare const x: A.Q;
declare namespace A { const v: B.T; } declare namespace B { const T: typeof A.v; }
declare const words: string[]; let seen; seen = []; for (const w of words) { if (!seen.some((s) => s === w)) { seen.push(w); } }
const words = ["a"]; const seen = []; while (!seen.includes("a")) { seen.push(words[0]); }
declare let z: Three;⏎z.x;⏎z.y;⏎interface One extends Three { x: string }⏎interface Two extends One { y: string }⏎interface Three extends Two { z: string }⏎declare let d: Two;⏎d.x;
declare let z: Three;⏎interface One extends Three { x: string }⏎interface Two extends One { y: string }⏎interface Three extends Two { z: string }⏎z.x;⏎z.y;⏎declare let d: One; d.y; d.z;
declare let z: Two;⏎z.x; z.z;⏎interface One extends Three { x: string }⏎interface Two extends One { y: string }⏎interface Three extends Two { z: string }⏎declare let d: Three; d.x; d.y;
declare const B: (new (x: C["p"]) => {}) & (new () => {}); declare class C extends B { p: number }
declare class C extends B { p: number } declare const B: (new (x: C["p"]) => {}) & (new () => {});
declare const B: (new (x: C["p"], y: string) => {}) & (new () => {}); declare class C extends B { p: number }
declare const B: new (x: C["p"]) => {}; declare class C extends B { p: number }
declare function b<U extends A = A>(): U; interface A<T = number> { value: T; child: typeof b<A<T>> } // missed: roblox-ts compares the default of U with its bound first, and keeps what it finds of A then
declare function b<U extends A>(): U; interface A<T = number> { value: T; child: typeof b<A<T>> }
class A<T = number> { value!: T; child!: InstanceType<typeof A.B<A<T>>>; static B = class B<T extends A> { parent!: T } }
function f({ a = 1 as number | undefined, b = a } = {}) { const n: string = b; }
function f({ a = 1 as number | undefined, b = a } = {}) { const n: string = a; }
function f({ a = 1 as number | undefined, b = id(a) } = {}) { const n: string = b; }
function f({ a = 1 as number | undefined, b = id([a]) } = {}) { const n: string = b; }
function f({ a = 1 as number | undefined, b = [id(a)] } = {}) { const n: string = b; }
function f({ a = 1, b = a.toString() } = {}) { const n: number = b; }
function f({ a = 1, b: { c = id(a) } = {} } = {}) { const n: string = c; }
function f([a = 1, b = id(a)] = []) { const n: string = b; }
function f({ a, b = id(a) }: { a: number; b?: number }) { const n: string = b; }
type Deep<T> = { [K in keyof T]: Deep<T[K]> }; declare function undo<T>(x: Deep<T>): T; interface A { a: A; n: number } declare const a: A; const r = undo(a); const s: string = r.a.a.n;
interface Node { kind: string; [key: string]: string | Token["data"] } interface Token extends Node { kind: "token"; data: Data } interface Data { offset: number }
interface Token extends Node { kind: "token"; data: Data } interface Node { kind: string; [key: string]: string | Token["data"] } interface Data { offset: number }
interface Node { kind: string; [key: string]: string | Token["data"] } interface Token extends Node { kind: "token"; data: Data } interface Data { offset: number } declare const t: Token; const s: string = t.other;
declare const B: (new (x: keyof C) => {}) & (new () => {}); declare class C extends B { p: number }
declare const B: (new (x: C) => {}) & (new () => {}); declare class C extends B { p: number }
declare const B: (new (x: C["p"][] | string) => {}) & (new () => {}); declare class C extends B { p: number }
declare const B: (new (y: number, x?: C["p"]) => {}) & (new () => {}); declare class C extends B { p: number }
declare const B: (new (x: { a: C["p"] }) => {}) & (new () => {}); declare class C extends B { p: number }
function f({ a = 1 as number | undefined, b = { x: id(a), y: a } } = {}) { const n: string = b; } // wording: the call is read again once the name is told of
function g({ a = 1 as number | undefined, b = id({ y: a }) } = {}) { const n: string = b; }
function h({ a = 1 as number | undefined, b = id([[a]]) } = {}) { const n: string = b; }
function i({ a = 1 as number | undefined, b = id(a!) } = {}) { const n: string = b; }
function j({ a = 1 as number | undefined, b = id((a)) } = {}) { const n: string = b; }
function k({ a = 1 as number | undefined, b = id(true ? a : 1) } = {}) { const n: string = b; }
function l({ a = 1 as number | undefined, b = id(() => a) } = {}) { const n: string = b; } // wording: what the callback gives is read before the pattern is known
function m({ a = 1 as number | undefined, b = id(a as number) } = {}) { const n: string = b; }
function f({ a = 1 as number | undefined, b = first([a]) } = {}) { const n: string = b; }
function g({ a = 1 as number | undefined, b = pair({ y: a }) } = {}) { const n: string = b; }
function h({ a = 1 as number | undefined, b = two(a, 1) } = {}) { const n: string = b; } // wording: the call is read again once the pattern is known
function i({ a = 1 as number | undefined, b = first([a, 1]) } = {}) { const n: string = b; }
function j({ a = 1 as number | undefined, b = id({ a }) } = {}) { const n: string = b; }
function k({ a = 1 as number | undefined, b = id([a, 1]) } = {}) { const n: string = b; }
function l({ a = 1 as number | undefined, b = id([a] as const) } = {}) { const n: string = b; }
function m({ a = 1 as number | undefined, b = first([(a)]) } = {}) { const n: string = b; }
const all = scope({ a: type("string").pipe((s) => 1), b: () => all.type("a").pipe((n) => n === 1) }); const q: 1 = all.type("b"); const r: 1 = all.type("a"); // differs: what `b` returns is asked for once before inference does, where roblox-ts leaves it to inference
const all = scope({ a: type("string").pipe(function (s) { return 1; }), b: () => all.type("a").pipe(function (n) { return n === 0; }) }); // missed: what `b` returns is asked for once before inference does, where roblox-ts leaves it to inference
const all = scope({ a: type("string").pipe(function (s) { return 1; }), b: () => all.type("a").pipe((n: number) => n === 0) }); // missed: what `b` returns is asked for once before inference does, where roblox-ts leaves it to inference
const all = scope({ a: () => all.type("b"), b: () => all.type("a") }); // missed: what `b` returns is asked for once before inference does, where roblox-ts leaves it to inference
const all = scope({ a: () => 1, b: () => all.type("a") }); const q: "x" = all.type("b"); const r: "x" = all.type("a"); // differs: what `b` returns is asked for once before inference does, where roblox-ts leaves it to inference
const all = scope({ b: () => all }); const q: "x" = all.type("b"); // differs: what `b` returns is asked for once before inference does, where roblox-ts leaves it to inference
