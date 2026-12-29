class Base { base = 1; m() { return 1; } static s = 1; static sm() { return 1; } }
// ---
class A1 { static x = A1.m(); static m() { return 1; } }
class A2 { static x = this.m(); static m() { return 1; } }
class A3 { static { this.m(); } static m() { return 1; } }
class A4 { static { A4.m(); } static m() { return 1; } }
class A5 { static { new A5().m(); } m() { return 1; } }
class A6 { m() { return 1; } static { new A6().m(); } }
class A7 { static x = new A7().m(); m() { return 1; } }
class A8 { x = this.m(); m() { return 1; } }
class A9 { x = A9.m(); static m() { return 1; } }
class B1 { static { new B1().y; } y = 1; }
class B2 { static x = new B2().y; y = 1; }
class B3 { x = B3.y; static y = 1; }
class B4 { x = () => this.y; y = 1; }
class B5 { static { const f = () => this.y; f(); } static y = 1; }
class B6 { static { this.y; } static y = 1; }
class B7 { x = this.y; constructor(public y: number) {} }
class B8 { x = this.y; y?: number; }
class B9 { y?: number; x = this.y; }
class C1 { static x: number = C1.x; }
class C2 { x: number = this.x; }
class C3 { x: () => number = () => this.x(); }
class C4 extends Base { x = this.base; }
class C5 extends Base { x = this.base; base = 2; }
class C6 extends Base { static x = this.s; static s = 2; }
class C7 { x = this.y.z; y = { z: 1 }; }
class C8 { static x = C8.y.z; static y = { z: 1 }; }
class C9 { static x = [C9.y]; static y = 1; }
class D1 { static x = (() => D1.y)(); static y = 1; }
class D2 { x = (() => this.y)(); y = 1; }
class D3 { x = { a: this.y }; y = 1; }
class D4 { x = { a() { return 1; } }; y = this.x.a(); }
class D5 { y: number; x = this.y; constructor() { this.y = 1; } }
class D6 { y!: number; x = this.y; }
class D7 { static y: number; static x = this.y; }
class D8 { static y: number; static { this.y = 1; } static x = this.y; }
class D9 { static x = class { z = D9.y; }; static y = 1; }
class E1 { static x = E1.y ?? 1; static y?: number; }
class E2 { a = new Inner(); } class Inner {}
class E3 { static a = new Inner2(); } class Inner2 {}
class E4 { static { new Inner3(); } } class Inner3 {}
class E5 { static { later; } } const later = 1;
class E6 { x = later2; } const later2 = 1;
class E7 { static x = later3; } const later3 = 1;
class E8 { [later4] = 1; } const later4 = "k";
class E9 { m() { return later5; } } const later5 = 1;
class F1 { static x = F1; }
class F2 { static x = new F2(); }
class F4 extends F5 {} class F5 {}
class F6 { x = F7; } const F7 = 1;
