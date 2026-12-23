declare function print(...args: unknown[]): void;
class Base { m() { return 1; } static s() { return 2; } }
// ---
class A1 { x() { return y; } y = 1; }
class A2 { x() { y(); } static y() {} }
class A3 { static x() { return y; } y = 1; }
class A4 { static x() { return y; } static y = 1; }
class A5 extends Base { x() { return m(); } }
class A6 extends Base { x() { return s(); } }
class A7 { x() { return () => y; } y = 1; }
class A8 { x() { return function () { return y; }; } y = 1; }
class A9 { x() { return function () { return y; }; } static y = 1; }
class B1 { x = y; y = 1; }
class B2 { x(): typeof y { return 1; } y = 1; }
class B3 { x(): y { return 1; } y = 1; }
class B4 { x() { y = 2; } y = 1; }
class B5 { x() { return { y }; } y = 1; }
class B6 { constructor(private y: number) {} x() { return y; } }
class B7 { x() { class In { z() { return y; } } } static y = 1; }
class B8 { [y] = 1; y = 1; }
class B9 { static { y; } static y = 1; }
class C1 { x(a = y) {} y = 1; }
class C2 { x() { return toString; } } // differs: the message or its place
const C3 = class { x() { return y; } static y = 1; };
class C4 { x() { return prototype; } }
