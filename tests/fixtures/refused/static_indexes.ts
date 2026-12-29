// The static index signatures of a class, against all that its static side has.
declare const k: unique symbol; declare const key: string;
// ---
class A { static a = "a"; static b = 1; } class B extends A { static [s: string]: number; }
class A { static a = "a"; static f() {} static [k]: string; static "d-e" = "x"; static 1 = "y"; protected static p = "p"; private static q = "q"; static #r = "r"; } class B extends A { static [s: string]: number; static b = "own"; }
class A { static 1 = "y"; static a = "z"; } class B extends A { static [s: number]: number; }
class A { static a = "z"; } class B extends A {} class C extends B { static [s: string]: number; static c = 1; }
class A { static a = "z"; } class B extends A { static a = "y"; static [s: string]: number; }
class A<T> { static a: string; v!: T; } class B extends A<number> { static [s: string]: number; }
class A { static [s: string]: string; static a = "z"; } class B extends A { static [s: string]: number; }
declare const Base: { new (): { q: 1 }; a: string; b: number }; class B extends Base { static [s: string]: number; }
declare const Base: (new () => { q: 1 }) & { a: string }; class B extends Base { static [s: string]: number; static [n: number]: string; }
class A { static a = "x"; } const B = class extends A { static [s: string]: number; static [s: `a${string}`]: number; };
class A { static a?: number; static get g() { return "a"; } static set g(v: string) {} } class B extends A { static [s: string]: number; }
class A { static [k] = "a"; } class B extends A { static [s: symbol]: number; }
class A { static a = this.b; static b = "b"; } class B extends A { static [s: string]: number; static z = this.a; }
declare class A { static [s: string]: number; } declare namespace A { const x: string; function f(): void; class K {} enum E { a } namespace M { const y: 1; } type T = 1; interface I {} let ok: number; }
declare class A { static [s: string]: number; } declare namespace A { namespace M { const y: "s"; } export import Q = M.y; }
class A { static [s: string]: number; static [s: number]: string; }
class A { static [s: string]: boolean; static [s: number]: 1; static [s: `a${string}`]: string; }
class A { static [s: string]: number; } class B extends A { static [s: number]: string; }
class A { static [s: string]: number; static a = "x"; static b = 1; static c() {} static [key] = "y"; }
class A { static [s: string]: number; a = "x"; static b = 1; } class B extends A { static c = "x"; } print(B.b, B.c);
class A { static a = 1; private static b = 2; } class B extends A { static [s: string]: number; static c = 3; } print(B.zz);
class A { static [s: string]: string; static [s: number]: "x"; [s: string]: number; } print(A[1]);
class A { static m() { return 1; } } class B extends A { static [s: string]: () => number; static n = () => 2; } print(B.n());
