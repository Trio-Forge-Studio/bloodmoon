declare function print(...args: unknown[]): void;
declare let k: string; declare const o: { k: string }; declare const sy: unique symbol;
class Base { m() { return 1; } static s() { return 2; } }
// ---
class A1 { [k] = 1; } 
class A2 { [o.k] = 1; } print(new A2());
class A3 { [k + "a"] = 1; }
class A4 { static [k] = 1; } print(A4);
class A5 { [k]: number = 1; }
class A6 { [k]?: number; }
class A7 { [k]: number; }
class A8 { [k]() {} }
class A9 { [k] = 1; x = 2; } new A9().x;
class B1 { static [k]() {} }
class B2 { get [k]() { return 1; } }
abstract class B3 { abstract [k]: number; }
const B4 = class { x = 1; }; const b4: string = new B4(); const b5: string = B4;
const B6 = class extends Base {}; print(B6.nope, new B6().nope);
const B7 = class In { x = 1; }; const b7: string = new B7();
const b8 = { c: class { x = 1; } }; const b9: string = new b8.c();
let C1 = class { private x = 1; }; new C1().x;
const C2 = (class { x = 1; }); const c2: string = new C2();
print(new (class { x = 1; })().nope);
const C3 = class { x = 1; }; print(tostring(new C3()));
let c1: new () => object = class { x = 1; }; const c2 = (c1 = class { y = 1; }); const c3: string = new c2();
const c4 = { inner: undefined as unknown }; const c5: string = (c4.inner = class { y = 1; });
const c6 = (class { x = 1; }); const c7: string = new c6();
