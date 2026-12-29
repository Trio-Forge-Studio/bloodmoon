// Fields that a class declares again: when TypeScript says that the value of the base is lost, and how it names the field.
// Then names in brackets that give a class no member, and roblox-ts, which asks for a method only under a name that needs no looking up.
declare const S: unique symbol; const K = "k"; const N = 5; enum E { X = "x" }
// ---
class C { [S] = 1 } class D extends C { [S]!: number }
class C { [S] = 1 } class D extends C { [S]: number }
class C { [S] = 1 } class D extends C { [S]: number; constructor() { super(); this[S] = 1; } }
class C { [K] = 1; [N] = 2; [E.X] = 3 } class D extends C { [K]!: number; [N]?: number; [E.X]: any }
class C { a = 1; "b c" = 2; 1 = 3; ["d"] = 4; [`e`] = 5; [-1] = 6 } class D extends C { a!: number; "b c"!: number; 1!: number; ["d"]!: number; [`e`]!: number; [-1]!: number }
class C { a = 1; "b" = 2; 1 = 3; ["d"] = 4 } class D extends C { a: number; "b": number; 1: number; ["d"]: number; constructor() { super(); this.a = 1; this.b = 2; this[1] = 3; this.d = 4; } }
class C { a = 1; b = 2 } class D extends C { declare a: number; b = 3 }
class C { [K] = 1 } class D extends C { k!: number }
class C { k = 1 } class D extends C { [K]!: number }
class C { k = 1 } class D extends C { k!: number; [K]!: number } // missed: TypeScript 7.1 takes it
class C { k = 1 } class D extends C { k = 1; k!: number } // differs: as TypeScript 7.1 judges it
class C { a: any = 1; b: unknown = 1 } class D extends C { a: any; b: unknown; constructor() { super(); } }
class C { a: number | undefined = 1 } class D extends C { a: number | undefined; constructor() { super(); } }
class C { a: number | undefined = 1 } class D extends C { a: number | undefined; constructor() { super(); this.a = undefined; } }
class C { a: number | undefined = 1 } class D extends C { a: number | undefined; constructor(x: boolean) { super(); if (x) this.a = undefined; } }
class C { a?: number = 1 } class D extends C { a?: number; constructor() { super(); this!.a = undefined; } }
class C { a?: number = 1 } class D extends C { a!: number | undefined; constructor() { super(); this.a = 1; } }
class C { a: number; b: number; constructor() { (this).a = 1; this!.b = 1; } }
class C { k = 1 } interface D { k: number } class D extends C { k!: number }
class C { k = 1 } interface D { [K]: number } class D extends C { k!: number }
class C { k = 1 } interface D { k: number } class D extends C {}
class C { get k() { return 1; } } interface D { k: number } class D extends C {}
class C { [K] = 1; j = 1 } class D extends C { get k() { return 2; } j() { return 1; } }
class C { get ["a b"]() { return 1; } get 'c'() { return 1; } } class D extends C { "a b" = 2; c = 2 }
abstract class C { abstract a: number; abstract [S]: number } class D extends C { a!: number; [S]!: number }
class C { [("a")] = 1 } print(new C().a);
class C { static [("a")] = 1; [E["X"]] = 2 } print(C.a, new C().x);
class C { [K as "k"] = 1 } const c: { k: number } = new C();
class C { [("a")] = 1 } class D extends C { [("a")]!: number; constructor() { super(); this[("a")] = 2; } }
abstract class C { abstract [("a")]: number } class D extends C {}
class C { [S](x: number) {} } class D extends C { [S] = (x: number) => {} }
interface I { k(x: number): void } class D implements I { [K] = (x: number) => {} }
interface I { k(x: number): void } class D implements I { ["k"] = (x: number) => {} }
class C { ["k"](x: number) {} } class D extends C { [K] = (x: number) => {} }
class C { [("a")]; }
class C { get [K]() { return 1 } set [K](v: number) {} } class D extends C { [K]!: number }
