declare const s: symbol; declare const a: string; declare const key: number;
// ---
class C { static [k: string]: number; static a = "a"; }
class C extends (class { a = "a"; }) { [k: string]: number; }
class C { [k: string]: number; constructor(public a: string) {} }
class C { [k: string]: number; [a + "x"]() {} }
class C { [k: string]: number; [key] = "a"; }
class C { [k: number]: number; [key] = "a"; }
class C { static [k: string]: number; static [a] = "a"; }
class C { static readonly [k: string]: number; } C.x = 1;
class C { readonly [a] = 1; } new C()["zz"] = 2;
class C { static [k: string]: number; static m() {} }
class C { static [k: string]: number; } const x: string = C.foo;
class C { static [k: string]: number; } const x: number = C.foo; print(x);
class C { static [k: string]: number; } class D extends C { static b = "b"; }
class C { static [a] = 1; } const x: string = C["zz"];
class C { [k: string]: number; [k: string]: number; }
class C { [k: string]: number; get a() { return "a"; } }
class C<T> { [k: string]: T; a = 1; }
class C { [k: string]: number; [a] = "a"; [a + "y"] = 1; }
class C { [a] = "a"; [s] = 1; m() {} } const x: number = new C()[a];
class C { [k: string]: number; get [a]() { return "x"; } }
class C { [k: string]: number; [s] = "a"; }
class C { [k: symbol]: number; [s] = "a"; }
class C { static [k: number]: number; static [a + "z"]() {} static [key + 1]() {} }
class C { [k: string]: number; [a as any]() {} }
class C { [k: string]: number; } class D extends C { [a]() {} }
