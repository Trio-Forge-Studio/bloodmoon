// A getter whose type only its setter says, and that can end without a value.
export {};
declare const flag: boolean; declare const kind: "a" | "b"; declare function stop(): never; interface Box { held: number }
// ---
class A { get a() { if (flag) return 1; } set a(v: number) {} }
class A { get a() { if (flag) { return 1; } else { return 2; } } set a(v: number) {} }
class A { get a() { if (flag) return 1; } set a(v: number | undefined) {} }
class A { get a() { if (flag) return 1; } set a(v: any) {} }
class A { get a() { if (flag) return 1; } set a(v: unknown) {} }
class A { get a() { if (flag) return 1; } set a(v: void) {} }
class A { get a() { if (flag) return 1; } set a(v: number | void) {} }
class A { get a() { if (flag) return 1; } set a(v: undefined) {} }
class A { get a() { if (flag) return 1; } set a(v: null) {} }
class A { get a() { if (flag) return 1; } set a(v) {} }
class A { get a() { if (flag) return 1; } }
class A { get a() { } set a(v: number) {} }
class A { get a() { } set a(v: any) {} }
class A { get a() { } set a(v: undefined) {} }
class A { get a() { } set a(v: void) {} }
class A { get a() { } set a(v) {} }
class A { get a() { } set a(v: never) {} }
class A { get a() { if (flag) return stop(); } set a(v: never) {} }
class A { get a() { throw "x"; } set a(v: number) {} }
class A { get a() { throw "x"; } set a(v: never) {} }
class A { get a() { stop(); } set a(v: number) {} }
class A { get a() { while (true) {} } set a(v: number) {} }
class A { get a() { while (flag) { return 1; } } set a(v: number) {} }
class A { get a() { switch (kind) { case "a": return 1; case "b": return 2; } } set a(v: number) {} }
class A { get a() { switch (kind) { case "a": return 1; } } set a(v: number) {} }
class A { get a(): number { if (flag) return 1; } set a(v: number) {} }
class A { get a(): number | undefined { if (flag) return 1; } set a(v: number) {} }
class A { get a(): number { return 1; } set a(v: string | number) { if (flag) return; } }
class A { set a(v: number) {} get a() { if (flag) return 1; } }
class A { static get a() { if (flag) return 1; } static set a(v: number) {} }
class A { static get a() { if (flag) return 1; } set a(v: number) {} }
class A { get "a b"() { if (flag) return 1; } set "a b"(v: number) {} }
class A { get ["a"]() { if (flag) return 1; } set ["a"](v: number) {} }
class A { get ["a" + "b"]() { if (flag) return 1; } set ["a" + "b"](v: number) {} }
class A { get 1() { if (flag) return 1; } set 1(v: number) {} }
class A { get #a() { if (flag) return 1; } set #a(v: number) {} }
class A { get a() { if (flag) return { held: 1 }; } set a(v: Box) {} }
class A { get a() { if (flag) return 1; } set a(v: Missing) {} }
class A<T> { t!: T; get a() { if (flag) return this.t; } set a(v: T) {} }
abstract class A { abstract get a(); abstract set a(v: number); }
declare class A { get a(); set a(v: number); }
const o = { get a() { if (flag) return 1; }, set a(v: number) {} };
const o = { get a() { if (flag) return 1; }, set a(v: number | undefined) {} };
const o = { get a() { }, set a(v: number) {} };
const o = { set a(v: number) {}, get a() { if (flag) return 1; } };
const o = { get a() { if (flag) return 1; } };
const o = { get "a"() { if (flag) return 1; }, set a(v: number) {} };
