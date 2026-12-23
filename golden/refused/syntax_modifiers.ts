class Base {
	open = 1;
	method() { return 1; }
	static count = 0;
	protected hid = 1;
}
abstract class Abs { abstract a: number; abstract m(): void; }
interface I { x: number; }
declare const key: "k1";
// ---
class D19 { static constructor() {} }
class D20 { "constructor"() {} }
class D23 { static name = 1; }
class D46 { public private x = 1; }
class D47 { static public x = 1; }
class D48 { readonly static x = 1; }
class D52 { constructor(readonly { a }: { a: number }) {} }
class D53 { constructor(public ...a: number[]) {} }
class A1 { override public x = 1; }
class A2 { public public x = 1; }
class A4 { readonly readonly x = 1; }
class A5 { readonly public x = 1; }
abstract class A6 { abstract public m(): void; }
abstract class A7 { abstract private m(): void; }
abstract class A8 { abstract static m(): void; }
abstract class A9 { static abstract m(): void; }
class A10 extends Base { override static count = 1; }
class A11 extends Base { static override count = 1; }
class A12 extends Base { readonly override open = 1; }
abstract class A13 extends Base { override abstract open: number; }
abstract class A14 extends Base { abstract override open: number; }
class A15 { declare readonly x: number; }
class A16 { readonly declare x: number; }
class A17 { declare public x: number; }
class A18 { constructor(static x: number) {} }
class A19 { constructor(readonly public x: number) {} }
class A20 { constructor(abstract x: number) {} }
class A22 { constructor(declare x: number) {} }
class A24 { readonly constructor() {} }
class A25 { abstract constructor() {} }
class A26 { override constructor() {} }
class A27 { private constructor() {} static make() { return new A27(); } }
class A36 { prototype = 1; }
class A37 { async static m() {} }
class A38 { static async m() {} }
class A39 { public async m() {} }
class A40 { async public m() {} }
class A41 { static readonly x = 1; }
class A42 { private static readonly x = 1; m() { return A42.x; } }
class A43 { static m() {} static { this.m(); } }
class A44 { static = 1; readonly = 2; public = 3; abstract = 4; declare = 5; }
class A45 { static() {} readonly() {} async() {} get() {} set() {} }
class A46 { static static = 1; }
class A47 { static async = 1; async = 2; }
class A48 { [key] = 1; m() { return this[key]; } }
class A49 { [key]() { return 1; } }
class A50 { 0 = 1; 1 = 2; m() { return this[0]; } }
class A51 { "a b" = 1; m() { return this["a b"]; } }
class A52 { x!: number; }
class A53 { x! = 1; }
class A54 { static x!: number; }
class A55 { x?: number = 1; }
class A74 { f = function (this: A74) { return this; }; }
class A75 { [k: string]: number; x = 1; }
class A78 { m(): this { return this; } }
class A80 { clone(o: this) { return o; } }
class A81 { static m(): this { return this; } }
class number {}
class any {}
class object {}
interface E2 { [k: string]: number; x: number; }
interface E3 { [k: string]: unknown; x: string; m(): void; }
interface E6<T> { [k: string]: T; x: T; }
class B1 { [k: string]: number | (() => number); x = 1; m() { return 1; } }
class B3 { [k: string]: number; static m() { return 1; } }
class B6 { [k: number]: string; x = 1; }
class B8 { [k: string]: number | undefined; x?: number; }
class C1 { x!; }
class C2 { declare x!: number; }
abstract class C3 { abstract x!: number; }
declare class C4 { x!: number; }
class string {}
class symbol {}
const c5 = class number {};
class C7 { y = 1; m(x: typeof this.y) { return x; } }
class C8 { y = 1; m(): typeof this.y { return 2; } }
