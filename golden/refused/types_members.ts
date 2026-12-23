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
class D17 { constructor(): void {} }
class D18 { constructor<T>() {} }
class D20 { "constructor"() {} }
class D22 { static prototype = 1; }
class D23 { static name = 1; }
class A23 { constructor(public constructor: number) {} }
class A27 { private constructor() {} static make() { return new A27(); } }
class A29 { "constructor" = 1; }
class A32 { static "constructor" = 1; }
class A33 { static prototype() {} }
class A34 { static "prototype" = 1; }
class A35 { static ["prototype"] = 1; }
class A36 { prototype = 1; }
class A38 { static async m() {} }
class A39 { public async m() {} }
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
class A55 { x?: number = 1; }
class A73 { constructor(this: A73) {} }
class A74 { f = function (this: A74) { return this; }; }
class A75 { [k: string]: number; x = 1; }
class A76 { [k: string]: number; x = "s"; }
class A78 { m(): this { return this; } }
class A79 { m(): this { return new A79(); } }
class A80 { clone(o: this) { return o; } }
class A81 { static m(): this { return this; } }
class A82 { x: typeof this = this; }
class number {}
class any {}
class object {}
interface E1 { [k: string]: number; x: string; }
interface E2 { [k: string]: number; x: number; }
interface E3 { [k: string]: unknown; x: string; m(): void; }
interface E4 { [k: string]: number; x?: number; }
interface E5 extends I { [k: string]: string; }
interface E6<T> { [k: string]: T; x: T; }
interface E7<T> { [k: string]: T; x: number; }
interface E8 { [k: string]: string; } interface E9 extends E8 { x: number; }
class B1 { [k: string]: number | (() => number); x = 1; m() { return 1; } }
class B2 { [k: string]: number; m() { return 1; } }
class B3 { [k: string]: number; static m() { return 1; } }
class B4 { [k: string]: string; } class B5 extends B4 { x = 1; }
class B6 { [k: number]: string; x = 1; }
class B7 { [k: string]: number; private x = "s"; }
class B8 { [k: string]: number | undefined; x?: number; }
class string {}
class symbol {}
class Object {}
const c5 = class number {};
class C6 { y = 1; x: typeof this.y = 2; }
class C7 { y = 1; m(x: typeof this.y) { return x; } }
class C8 { y = 1; m(): typeof this.y { return 2; } }
const { open, count } = new Base();
class Z1 { *constructor() {} }
class Z2 { "constructor"<T>() {} }
