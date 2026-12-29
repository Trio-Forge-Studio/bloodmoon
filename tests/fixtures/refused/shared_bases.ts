interface I0 { i0: string; go(n: number): string; cb: (n: number) => string; near?: number }
interface A1 extends I0 { a1: string }
interface B1 extends I0 { b1: string }
interface I1 extends A1, B1 {}
interface A2 extends I1 { a2: string }
interface B2 extends I1 { b2: string }
interface I2 extends A2, B2 {}
interface A3 extends I2 { a3: string }
interface B3 extends I2 { b3: string }
interface I3 extends A3, B3 {}
interface A4 extends I3 { a4: string }
interface B4 extends I3 { b4: string }
interface I4 extends A4, B4 {}
interface A5 extends I4 { a5: string }
interface B5 extends I4 { b5: string }
interface I5 extends A5, B5 {}
interface A6 extends I5 { a6: string }
interface B6 extends I5 { b6: string }
interface I6 extends A6, B6 {}
interface A7 extends I6 { a7: string }
interface B7 extends I6 { b7: string }
interface I7 extends A7, B7 {}
interface A8 extends I7 { a8: string }
interface B8 extends I7 { b8: string }
interface I8 extends A8, B8 {}
interface J0 { j0: string; run(): number }
interface C1 extends J0 { c1: string }
interface D1 extends J0 { d1: string }
type Both1 = C1 & D1;
interface J1 extends Both1 {}
interface C2 extends J1 { c2: string }
interface D2 extends J1 { d2: string }
type Both2 = C2 & D2;
interface J2 extends Both2 {}
interface C3 extends J2 { c3: string }
interface D3 extends J2 { d3: string }
type Both3 = C3 & D3;
interface J3 extends Both3 {}
interface C4 extends J3 { c4: string }
interface D4 extends J3 { d4: string }
type Both4 = C4 & D4;
interface J4 extends Both4 {}
interface C5 extends J4 { c5: string }
interface D5 extends J4 { d5: string }
type Both5 = C5 & D5;
interface J5 extends Both5 {}
interface C6 extends J5 { c6: string }
interface D6 extends J5 { d6: string }
type Both6 = C6 & D6;
interface J6 extends Both6 {}
interface C7 extends J6 { c7: string }
interface D7 extends J6 { d7: string }
type Both7 = C7 & D7;
interface J7 extends Both7 {}
interface C8 extends J7 { c8: string }
interface D8 extends J7 { d8: string }
type Both8 = C8 & D8;
interface J8 extends Both8 {}
interface G0<T> { held: T; [at: number]: T; same(): this }
interface E1<T> extends G0<T> { e1: T }
interface F1<T> extends G0<T> { f1: T }
interface G1<T> extends E1<T>, F1<T> {}
interface E2<T> extends G1<T> { e2: T }
interface F2<T> extends G1<T> { f2: T }
interface G2<T> extends E2<T>, F2<T> {}
interface E3<T> extends G2<T> { e3: T }
interface F3<T> extends G2<T> { f3: T }
interface G3<T> extends E3<T>, F3<T> {}
interface E4<T> extends G3<T> { e4: T }
interface F4<T> extends G3<T> { f4: T }
interface G4<T> extends E4<T>, F4<T> {}
interface E5<T> extends G4<T> { e5: T }
interface F5<T> extends G4<T> { f5: T }
interface G5<T> extends E5<T>, F5<T> {}
interface E6<T> extends G5<T> { e6: T }
interface F6<T> extends G5<T> { f6: T }
interface G6<T> extends E6<T>, F6<T> {}
interface E7<T> extends G6<T> { e7: T }
interface F7<T> extends G6<T> { f7: T }
interface G7<T> extends E7<T>, F7<T> {}
interface E8<T> extends G7<T> { e8: T }
interface F8<T> extends G7<T> { f8: T }
interface G8<T> extends E8<T>, F8<T> {}
interface Leaf { leaf: string }
interface Left extends Leaf {}
interface Right extends Leaf {}
interface Shared extends Left, Right {}
// ---
declare const x: I8; const a: 1 = x.i0; const b: 1 = x.b1; const c: 1 = x.a8; const d: 1 = x.near;
// ---
declare const x: I8; x.nope;
// ---
declare const x: J8; const a: 1 = x.j0; const b: 1 = x.d1; const c: 1 = x.c8; const d: 1 = x.run();
// ---
declare const x: J8; x.nope;
// ---
const x: I8 = { i0: "" };
// ---
declare const x: I8; const y: J0 = x;
// ---
declare const x: I8; const y: I0 = x; const z: B1 = x; const w: I8 = y;
// ---
declare const x: I8; const k: keyof I8 = 1;
// ---
interface Last extends I8 { i0: number }
// ---
interface Last extends I8 { b1: number }
// ---
interface Other { b1: number } interface Last extends I8, Other {}
// ---
interface Other { j0: number } interface Last extends Other, J8 {}
// ---
declare const x: G8<number>; const a: 1 = x.held; const b: 1 = x[4]; const c: 1 = x.f1; const d: 1 = x.same();
// ---
declare const x: G8<number>; const y: G8<string> = x;
// ---
interface Last extends G8<string> { held: number }
// ---
interface Last extends G8<string> { 1: number }
// ---
declare const x: I8; x(); new x();
// ---
interface Cycle1 extends Shared, Cycle2 {}⏎interface Cycle2 extends Left, Cycle1 {}
// ---
interface Self extends Shared, Self {}
// ---
interface DefaultBase<T = DefaultDerived> extends Shared { next?: T }⏎interface DefaultDerived extends DefaultBase {}⏎declare const x: DefaultDerived; const y: 1 = x.next;
// ---
declare const x: I8; x.go(""); x.cb(""); x.near = "";
// ---
interface Up<T> { up: T } interface Last extends Up<I8 extends { i0: string } ? 1 : 2>, I8 {}⏎declare const x: Last; const a: 9 = x.up; const b: 9 = x.i0; const c: 9 = x.b1; x.nope;
// ---
interface Up<T> { up: T } interface Last extends Up<I8 extends { nope: string } ? 1 : 2> {}⏎declare const x: Last & I8; const a: 9 = x.up; const b: 9 = x.i0; x.nope;
// ---
interface Up<T> { up: T } interface Last extends Up<G8<1>["held"]>, G8<2> {}⏎declare const x: Last; const a: 9 = x.up; const b: 9 = x.held; const c: 9 = x[0];
// ---
interface Up<T> { up: T } interface Last extends Up<keyof J8> {}⏎declare const x: Last; const a: 9 = x.up;
// ---
interface Up<T> { up: T }⏎interface Z0 extends Up<Z7 extends { up: unknown } ? 1 : 2> { z: 1 }⏎interface P1 extends Z0 { p1: 1 } interface Q1 extends Z0 { q1: 1 } interface Z1 extends P1, Q1 {}⏎interface P2 extends Z1 { p2: 1 } interface Q2 extends Z1 { q2: 1 } interface Z2 extends P2, Q2 {}⏎interface P3 extends Z2 { p3: 1 } interface Q3 extends Z2 { q3: 1 } interface Z3 extends P3, Q3 {}⏎interface P4 extends Z3 { p4: 1 } interface Q4 extends Z3 { q4: 1 } interface Z4 extends P4, Q4 {}⏎interface P5 extends Z4 { p5: 1 } interface Q5 extends Z4 { q5: 1 } interface Z5 extends P5, Q5 {}⏎interface P6 extends Z5 { p6: 1 } interface Q6 extends Z5 { q6: 1 } interface Z6 extends P6, Q6 {}⏎interface P7 extends Z6 { p7: 1 } interface Q7 extends Z6 { q7: 1 } interface Z7 extends P7, Q7 {}⏎declare const x: Z0; const a: 9 = x.up; const b: 9 = x.z; // differs: with one level already, other interfaces on the way are told, and Z0 is the one without `up`
