// Intersections that nothing can be.

interface A { kind: "a"; a: number }
interface B { kind: "b"; b: string }
class P { private p = 1; q = 1 }
class Q { private p = 2 }
type X = { k: 1 } & { k: 2 };
type Marked<T> = T & { kind: "b" };
declare const x: X;
declare const ab: A & B;
declare const held: { ab: A & B; f(): A & B; l: (A & B)[] };
// ---
x.k;
const s: number = x;
const s: string = ab;
ab.a;
declare const u: (A & B) | A; const s: number = u;
declare const u: (A & B) | A; u.a;
declare const u: (A | B) & { kind: "a" }; const s: number = u;
declare const u: (A | B) & { kind: "a" }; u.a;
declare const o: { k?: 1 } & { k?: 2 }; const s: number = o;
declare const o: { k?: 1 } & { k: 2 }; const s: number = o;
declare const o: { k: 1 | 2 } & { k: 2 | 3 }; const s: string = o;
declare const o: { k: 1 | 2 } & { k: 3 | 4 }; const s: string = o;
declare const o: { k: string } & { k: number }; const s: string = o;
declare const o: { k: string } & { k: 1 }; const s: string = o;
declare const o: { k: true } & { k: false }; const s: string = o;
declare const o: { k: undefined } & { k: null }; const s: string = o;
declare const o: { k: 1; x: A } & { k: 1; x: B }; const s: string = o;
declare const o: { k: 1; x: A } & { k: 1; x: B }; const s: string = o.x;
declare const pq: P & Q; pq.q;
declare const pp: P & { p: number }; const s: string = pp;
declare const pp: P & { q: 5 }; const s: string = pp;
function f<T extends A>(q: T & B) { q.a; }
function f(q: A | B) { if (q.kind === "a" && "b" in q) { const r: string = q.a; } }
interface Rec { kind: "r"; next: Rec & { kind: "s" } } declare const rec: Rec; const s: string = rec.next;
declare function call(x: A & B): void; call(1);
const list: (A & B)[] = [1];
const k: keyof (A & B) = 1;
const i: (A & B)["a"] = 1;
type C = A & B extends never ? 1 : 2; const c: C = 3;
type D<T> = T extends A ? "yes" : "no"; const d: D<A & B> = 3;
const m: { [K in keyof (A & B)]: 1 } = 1;
const m: { [K in keyof (A & B)]: 1 } = 1; const s: string = m;
held.ab.kind;
held.f().kind;
held.l[0].kind;
const s: string = held;
for (const e of held.l) e.kind;
declare const g: Marked<A>; g.kind;
declare const g: Marked<A | B>; const s: number = g;
const o = { ...ab }; const s: string = o;
const o = { a: 1, ...ab, b: 2 };
declare const o: Part & { ClassName: "Foo" }; const s: string = o;
declare const o: Part & Model; const s: string = o;
ab();
new ab();
ab.kind = 1;
function f(): A & B { return { kind: "a", a: 1, b: "" }; }
const lit: A & B = { kind: "a", a: 1, b: "" };
const s: string = { ...1 };
interface M extends N {} class M { b = 1 } class N extends M { static c = "x" } declare const e: N; e.b;
interface M extends L {} interface L extends M {} class M { static c = "x" } M.foo;
interface M extends N {} class M { static [k: string]: number } class N extends M { static c = "x" }
interface M<T> { a: T } class M { b = 1 } M.foo;
