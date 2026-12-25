// Overloads and implementations that do not follow each other.
// ---
export {}; class C { m1(), m1(); m2(), m2() {} m3() {}, m3(); } function f1(), function f1(); function f2(), function f2() {} function f3() {}, function f3();
export {}; class C { m() {} n() {} m(): void; } class D { m(): void; ; m() {} } class E { m(): void /*a*/ ; /*b*/ m() {} } function g(): void; ; function g() {} function h() {} let q = 1; function h(): void;
export {}; function f1() {} function f1(a: string) {} class A { x; constructor() { this.x.y; } declare y; static z }
export {}; function function() { } function f(); function f() {} function f() {}
