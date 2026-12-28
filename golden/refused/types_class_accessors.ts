export {};
declare function print(...a: unknown[]): void;
// ---
class A { get g() {} }
class A { get g(): number {} }
class A { set y(v: number, w: number) {} }
class A { get z(a: number) { return 1; } }
class A { set w(v: number): void {} }
class A { set w() {} }
class A { set u(v?: number) {} }
class A { set r(...v: number[]) {} }
class A { set i(v = 1) {} }
class A { get t(this: A) { return 1; } set t(this: A, v: number) {} }
class A { get g<T>() { return 1; } set g<T>(v: number) {} }
const o = { set y(v: number, w: number) {}, get z(a: number) { return 1; }, set w(v: number): void {}, set u(v?: number) {} };
let x: A.B; class A { static B = class {}; }
let x: A.q; class A { q = 1; }
let x: A.q.r; class A { q = { r: 1 }; }
let x: I.q; interface I { q: 1 } let y: T.q; type T = { q: 1 }; let z: I.n;
if (true) class A {} // missed: TypeScript 7.1 refuses it
if (os.clock() > 1) class A { x = 1; } else class B {}  // missed: TypeScript 7.1 refuses it
while (true) class A { static s = print(1); } // missed: TypeScript 7.1 refuses it
for (const x of [1]) class A { v = x; } // missed: TypeScript 7.1 refuses it
abstract class A { abstract a: number; abstract b: number; abstract c(): void; abstract d: 1; abstract e: 1; abstract f: 1; } class B extends A {}
abstract class A { abstract a: number; abstract b: number; abstract c(): void; abstract d: 1; abstract e: 1; } class B extends A {} const C = class extends A {};
abstract class A { abstract a: number; abstract b: number; abstract c(): void; abstract d: 1; abstract e: 1; abstract f: 1; abstract g: 1; } const C = class extends A {}; class D extends A { a = 1; b = 1; }
class A { get x() { throw 1; } get y() { error("a"); } get z() { if (os.clock() > 1) return 1; } get w(): undefined {} get v(): void {} }
class A { get⏎x() { return 1; } } const n: string = new A().x;
class A { static⏎x = 1; set⏎y(v: number) {} get⏎z = 1; }
if (true) const x = 1; while (false) let y = 1; for (;;) const z = 1; do let q = 1; while (false);
if (true) interface I {} else type T = 1; for (const x of [1]) interface J {} let i: I = 1; let t: T = 1; let j: J;
if (true) enum E { A } print(E.A); if (true) function ff() {} ff(); print(new B2()); while (false) class B2 {} // differs: as TypeScript 7.1 judges it
interface I { get x(v: number): number; set y(); set z(v?: number); set w(v: number): void; get t<T>(): T; }
class A { get x() { if (os.clock() > 1) return; } get y() { while (true) {} } get z(): number { while (true) {} } }
class A { get x() { return 1; } set x(v: string) {} get y(): number { return 1; } set y(v: string) {} } const a = new A(); const q: boolean = a.x; const r: boolean = a.y; a.x = 1; a.y = 1;
abstract class A { abstract get x(): number; set x(v: number) {} abstract get y() { return 1; } abstract set z(v: number); }
class A { protected get x() { return 1; } set x(v: number) {} private get y() { return 1; } protected set y(v: number) {} get z() { return 1; } private set z(v: number) {} }
class A { get x(): number; set y(v: number); }
