export {};
const held = "held"; let loose = "loose"; const names = { some: "some" as string, one: "one" as const }; declare const mark: unique symbol;
class Narrow { a = 1; } class Wide { a = 1; b = 1; }
declare function wants(value: string): void;
// ---
class A { get [held]() { return 1; } set [held](v) {} }
class A { get [names.one]() { return 1; } set [names.one](v) {} }
class A { get [mark]() { return 1; } set [mark](v) {} }
class A { get ["x"]() { return 1; } set ["x"](v) {} }
class A { get ["x"]() { return 1; } set x(v) {} }
class A { get "x"() { return 1; } set x(v) {} }
class A { get [-1]() { return 1; } set [-1](v) {} }
class A { get [loose]() { return 1; } set [loose](v) {} }
class A { static get [loose]() { return 1; } static set [loose](v) {} }
class A { get [names.some]() { return 1; } set [names.some](v) {} }
class A { get ["a" + "b"]() { return 1; } set ["a" + "b"](v) {} }
class A { get [1 + 1]() { return 1; } set [1 + 1](v) {} }
class A { get [("x")]() { return 1; } set [("x")](v) {} }
class A { get [loose]() { return 1; } set [loose](v: string) {} }
class A { get [held]() { return 1; } set [held](v: string) {} }
class A { [key: string]: Wide; get [1 << 6]() { return new Narrow(); } set [1 << 6](v: Wide) {} }
class A { [key: number]: Wide; get [1 << 6]() { return new Narrow(); } set [1 << 6](v: Wide) {} }
class A { private get [loose]() { return 1; } set [loose](v: number) {} }
class A { private get [held]() { return 1; } set [held](v: number) {} }
class A { get x() { return 1; } set ["x"](v: string) {} } wants(new A().x);
const o = { get [held]() { return 1; }, set [held](v) {} };
const o = { get "x"() { return 1; }, set x(v) {} };
const o = { get 1.0() { return 1; }, set 1(v) {} };
const o = { get [loose]() { return 1; }, set [loose](v) {} };
const o = { get [names.some]() { return 1; }, set [names.some](v) {} };
const o = { get ["a" + "b"]() { return 1; }, set ["a" + "b"](v) {} };
const o = { get [1 + 1]() { return 1; }, set [1 + 1](v: string) {} };
const o = { get "x"(): number { return 1; }, set x(v) {} }; o.x = 2;
interface I { get [held](): number; set [held](v); }
interface I { get "x"(): number; set x(v); }
