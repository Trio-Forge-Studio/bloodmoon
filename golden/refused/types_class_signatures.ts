// Signatures that an instance or a class must have, and how a constructor that does not fit is told.
// ---
interface I { new (): I; } class A {} const a: I = new A();
interface I { (): void; } class A {} const a: I = new A();
interface I { (): void; } class A implements I {}
interface I { (): void; x: number; } class A implements I { x = 1; }
interface I { new (): I; x: number; } class A implements I { x = 1; }
interface I { x: number; } interface J extends I { new (): I; } class A implements J { x = 1; }
type I = { new (): number }; class A implements I { x = 1; }
interface I { new (): I; } class A { constructor() {} } class B extends A implements I {}
interface I { new (): I; (): void; y: number; } class A implements I { x = 1; }
class A { constructor(x: number) {} } interface N { new (): A; } const a: N = A;
class A { constructor(x: number) {} } class B { constructor(x: string) {} } const a: typeof B = A;
class A { constructor(x: number) {} } class B { x = 1; } const a: typeof B = A;
class A { x = "a"; } class B { x = 1; } const a: typeof B = A;
class A { x = "a"; constructor() {} } class B { x = 1; } const a: typeof B = A;
class A { x = "a"; constructor() {} } const a: new () => { x: number } = A;
declare function f(c: new () => object): void; class A { constructor(x: number) {} } f(A);
declare function f(c: new (x: string) => object): void; class A { constructor(x: number) {} } f(A);
class A<T> { constructor(x: T, y: T) {} } const a: new (x: number) => A<number> = A;
class A { constructor(x: number) {} } const a: { new (): A; s: number } = A;
class A { constructor(x: number) {} } const o: { c: new () => A } = { c: A };
class A { constructor(private x: number) {} } class B extends A { constructor() { super(1); } } const a: typeof B = A;
class A { constructor(x: number); constructor(x: string); constructor(x: unknown) {} } const a: new () => A = A;
class A { constructor(x: number) {} } type N = new () => A; const a: N = A;
interface I { (): void; } interface A { (): void; } class A implements I {} new A()();
interface I { new (): I; [k: string]: unknown; } class A implements I { x = 1; }
class A { readonly b: unique symbol; }
class A { static readonly b: unique symbol; }
class A { static readonly b: unique symbol = undefined!; }
class A { static b: unique symbol = undefined!; }
class A { declare b: unique symbol; }
declare class A { b: unique symbol; static readonly c: unique symbol; readonly d: unique symbol; }
class A { constructor(readonly b: unique symbol) {} }
