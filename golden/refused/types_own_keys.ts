// ---
class M<A = any> { a = 1; held?: A }⏎class K<T> extends M<keyof T> { mid = 1; }⏎class P extends K<P> { age = 2; }⏎const x: 0 = new P().held; // differs: as TypeScript 7.1 judges it
class M<A = any> { a = 1; held?: A }⏎class K<T> extends M<keyof T> { mid = 1; }⏎class P extends K<P> { age = 2; }⏎const x: 0 = new K<P>().held; // differs: as TypeScript 7.1 judges it
class M<A = any> { a = 1; held?: A }⏎class K<T> extends M<keyof T> { mid = 1; }⏎class P extends K<P> { age = 2; }⏎let x: keyof P = 0; // differs: as TypeScript 7.1 judges it
class M<A = any> { a = 1; held?: A }⏎class K<T> extends M<keyof T> { mid = 1; }⏎declare const early: K<P>;⏎const y: 0 = early.held;⏎interface P extends K<P> { age: number }⏎declare const p: P;⏎const x: 0 = p.held; // differs: as TypeScript 7.1 judges it
class M<A = any> { a = 1; held?: A }⏎class K<T> extends M<T[keyof T]> { mid = 1; }⏎class P extends K<P> { age = 2; other = ""; }⏎const x: 0 = new P().held; // differs: as TypeScript 7.1 judges it
class M<A = any> { a = 1; held?: A }⏎class K<T> extends M<Omit<T, keyof T & "a">> {}⏎class P extends K<P> { age = 2; }⏎const x: 0 = new P().held!.age; // differs: TypeScript 7.1 refuses the base, and tells of the last line too
type Twice<L extends number, T extends unknown[] = [1]> = T["size"] extends L ? T : Twice<L, [...T, ...T]>;⏎type A = Twice<3>;⏎const a: A = 1;
type Of<T extends unknown[]> = T extends [...infer A, 1, 1, 1] ? 1 : Of<[...T, ...T]>;⏎type A = Of<[2]>;⏎const a: A = 1;
class M<T> { bar!: T; }⏎class N<C extends { some: unknown }, T = C["some"]> extends M<T> { baz = ""; }⏎class P extends N<P> { some = { a: true }; }⏎const x: 0 = new P().bar;⏎new P().baz.size().foo;
class M<T> { bar!: T; }⏎class P extends M<P["some"]> { some!: { a: true }; f() { return this.bar.a; } }⏎const x: 0 = new P().bar;⏎class Q extends P { g() { return super.f(); } }⏎const y: 0 = new Q().g();
class M<T> { bar!: T; }⏎class P extends M<P["bar"]> { some = 1; }⏎const x: 0 = new P().bar;
class M<T> { bar!: T; }⏎class P extends M<P["other"]> { some = 1; }⏎const x: 0 = new P().bar;
