declare function print(...args: unknown[]): void;
class Base { m() { return 1; } }
// ---
class A1 {} const A1 = 1;
const A2 = 1; class A2 {}
class A3 {} function A3() {}
function A4() {} class A4 {}
class A5 {} let A5 = 1;
class A6 {} enum A6 { X }
enum A7 { X } class A7 {}
class A8 {} type A8 = number;
type A9 = number; class A9 {}
interface B1 { a: number } type B1 = number;
type B2 = number; interface B2 { a: number }
type B3 = number; type B3 = string;
enum B4 { X } type B4 = number;
enum B5 { X } const B5 = 1;
const B6 = 1; enum B6 { X }
function B7() {} const B7 = 1;
const B8 = 1; function B8() {}
let c1 = 1; let c1 = 2; let c1 = 3;
class C2 {} class C2 {} class C2 {}
function c3(a: number) { let a = 1; }
function c4(a: number, a: string) {}
const { c5, c5 } = { c5: 1 };
const c6 = 1; { const c6 = 2; }
{ function c7() {} let c7 = 1; }
class C8 {} { class C8 {} }
declare class C9 {} function C9() {} // missed: ?
declare function D1(): void; class D1 {}
interface D2 { a: number } const D2 = 1;
class D3 {} interface D3 { a: number }
interface D4 { a: number } class D4 {} class D4 {}
try {} catch (e) { let e = 1; }
super.m();
const d5 = { f: () => super.m() };
const d6 = { f() { return super.m(); } };
const d7 = { f: super.m };
class D8 { x = super.m(); }
class D9 extends Base { [super.m()] = 1; }
class E1 extends Base { k() { function f() { super.m(); } } }
function f1(a: number) { function a() {} }
function f2(a: number) { class a {} }
function f3(a: number) { { const a = 1; } }
const f4 = (a: number) => { const a = 1; };
function f5({ a }: { a: number }) { const a = 1; }
function f6(a: number) { type a = string; }
class F7 { m(a: number) { let a = 1; } constructor(b: number) { let b = 1; } }
const f8 = function g(a: number) { const g = 1; };
