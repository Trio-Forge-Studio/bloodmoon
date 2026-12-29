// Interfaces that come back to themselves through an alias for several types put together.
export {};
interface Plain { p: string }
declare const flag: boolean;
// ---
interface J extends B {} type B = { c: string } & J;
interface J extends B { x: 1 } type B = { c: string } & J; declare const j: J; j.x; j.c; j.p;
interface D extends J {} type B = { c: string } & D; interface J extends B {}
interface D extends J {} interface C {} type B = C & D; interface J extends B {} declare const j: J; j.q;
interface C { c: 1 } interface D extends J { d: 1 } type B = C & D; interface J extends B { j: 1 } declare const d: D; const n: number = d; d.c; d.d; d.j;
type B1 = Plain & J2; interface J1 extends B1 { a: 1 } type B2 = Plain & J1; interface J2 extends B2 { b: 1 } declare const j: J1; j.a; j.b; j.p;
type B = Plain & (J | Plain); interface J extends B {} declare const j: J; j.p;
interface J<T> extends B<T> { x: T } type B<T> = { c: T } & J<T>; declare const j: J<string>; j.x; j.c;
interface J extends B {} type B = { c: string } & Plain; declare const j: J; j.c; j.p; j.q;
class K { k = 1 } interface J extends B {} type B = K & J; declare const j: J; j.k;
interface J extends B {} type B = Plain | J; declare const j: J; j.p;
interface J extends B {} type B = Plain & (J | { z: 1 });
interface D extends J {} interface J extends B {} type B = Plain | D; declare const j: J; j.p;
interface D extends J {} interface J extends B {} type B = Plain & (D | { z: 1 }); declare const j: J; j.p;
interface J extends B { q: 1 } type B = Plain | { p: "a" }; declare const j: J; j.p; j.q;
interface J<T> extends B<T> {} type B<T> = Plain | { p: T }; declare const j: J<1>; j.p; const k: Plain = j;
