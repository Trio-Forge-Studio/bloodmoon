// What a test leaves of a union keeps the names of the unions it was made of; `in` says `Record`; a getter in an
// object literal knows what was found out of a constant around it.
export {};
type R = "a" | "b"; type W = R | "c"; type S = { k: 1 } | { k: 2 }; type P = { a: 1 }; enum E { A, B, C }
class A { a = 1; } class B { b = 1; } type C = A | B; type Result<T> = { error?: undefined; value: T } | { error: { message: string } };
declare let r: R; declare let w: W; declare let wd: W | "d"; declare let rcd: R | "c" | "d"; declare let ru: R | undefined; declare let s3: S | { k: 3 } | { k: 4 }; declare let cs: C | string; declare let su: S | undefined; declare let p: P; declare let o: object; declare let t: unknown; declare let e: E | string; declare let place: BasePart; declare let kids: { a: number } | { b: string };
interface Pair { a: number; b: number } declare let k: keyof Pair | "c"; declare const text: string | number;
// ---
if (w !== "c") { const n: 1 = w; }
if (w !== "a") { const n: 1 = w; }
if (w === "a" || w === "b") { const n: 1 = w; }
if (wd !== "d") { const n: 1 = wd; }
if (rcd !== "c" && rcd !== "d") { const n: 1 = rcd; }
if (ru !== undefined) { const n: 1 = ru; }
if (ru) { const n: 1 = ru; } else { const n: 1 = ru; }
function f(x?: R) { if (x !== undefined) { const n: 1 = x; } }
if (s3.k !== 3) { const n: 1 = s3; if (s3.k !== 4) { const n: 1 = s3; } }
if (s3.k !== 1) { const n: 1 = s3; }
switch (s3.k) { case 3: const m: 1 = s3; break; case 4: break; default: const n: 1 = s3; }
switch (rcd) { case "c": break; case "d": break; default: const n: 1 = rcd; }
switch (rcd) { case "a": case "b": const n: 1 = rcd; break; case "c": default: const m: 1 = rcd; }
switch (wd) { case "d": break; default: const n: 1 = wd; }
let y: R | number = r; const n: undefined = y; y = 1; const m: undefined = y;
if (!(cs instanceof A)) { const n: 1 = cs; }
if (!typeIs(cs, "string")) { const n: 1 = cs; } else { const n: 1 = cs; }
if (su?.k === 1) { const n: 1 = su; } else { const n: 1 = su; }
if (su) { const n: 1 = su; }
if (!typeIs(e, "string")) { const n: "1" = e; } if (e !== E.A) { const n: "1" = e; }
function f(x: Result<number>) { if (!x.error) { x.value; } else { x.error.message; } }
function f(x: Result<number>) { if (x.error) { return; } const n: string = x.value; }
switch (k) { case "c": k = "a"; } k === "c";
if (k !== "c") { const n: number = k; }
if ("z" in p) { const n: number = p; p.z.foo; }
if ("a" in p) { const n: number = p; } else { const n: number = p; }
if ("z" in p) { const { z } = p; const q = { ...p }; const n: number = q; const m: Record<"z", unknown> = p; }
if ("z" in p && "y" in p) { const n: number = p; }
if ("z" in o) { const n: number = o; o.z.foo; }
if (1 in o) { const n: number = o; }
if (typeIs(t, "table") && "a" in t) { const n: number = t; }
if ("c" in kids) { kids.a; } if ("a" in kids) { kids.b; }
if ("Foo" in place) { const n: number = place; place.Foo.x; }
function f<T extends object>(x: T) { if ("z" in x) { const n: number = x; } }
if (typeIs(text, "string")) { const q = { get a() { return text.foo; }, set b(v: number) { text.foo; }, c() { text.foo; } }; }
if (typeIs(text, "string")) { const q = { get "a"() { return text.size(); }, set b(v: number) { text.size(); }, c() { text.size(); } }; }
let moves: string | number = text; if (typeIs(moves, "string")) { const q = { get a() { return moves.foo; } }; } moves = 1;
function f(x: string | number) { if (typeIs(x, "string")) { const q = { get a() { return x.foo; } }; } }
function f(x: string | number) { if (typeIs(x, "string")) { const q = { get a() { return x.foo; } }; } x = 1; }
if (typeIs(text, "string")) { const q = class { get a() { return text.foo; } }; class Q { get a() { return text.foo; } } }
let late: number; const q = { get a() { return late; } }; late = 1; const early = { get a() { return after; } }; const after = 1;
