// Interfaces that extend each other: which of them keeps its base.
// ---
interface A extends A { x: number }⏎declare const a: A;⏎print(a.x, a.y);
interface B extends C { b: number }⏎interface C extends D { c: number }⏎interface D extends B { d: number }⏎declare const b: B, c: C, d: D;⏎print(b.b, b.c, b.d, b.nope, c.c, c.b, c.d, d.b, d.c);
interface B extends C { b: number }⏎interface C extends D { c: number }⏎interface D extends B { d: number }⏎declare const b: B, c: C, d: D;⏎print(d.b, d.c, c.c, c.b, c.d, b.b, b.c, b.d);
interface F { f: number }⏎interface E extends E, F { e: number }⏎declare const e: E;⏎print(e.e, e.f, e.g);
interface G<T> extends H<T> { g: T }⏎interface H<T> extends G<T[]> { h: T }⏎declare const g: G<number>, h: H<number>;⏎print(g.g, g.h, h.h, h.g);
