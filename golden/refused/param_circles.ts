export {};
// ---
function f(a = f()) { return a; }
function f(a = f()) { const b = a; return b; }
function f(a = f()) { return a as number; }
function f(a = f()) { return [1, a]; }
function f(a = g()) { return a; } function g(b = f()) { return b; }
function f(a = f()) { if (a) { print(a); } return 1; }
function f(a = f()) { return () => a; }
function f(x = 1 || f(1)): number { return x; }
function f(x = 1, y = f(2)): number { return x + y; }
const f = (a = f()) => a;
class C { m(a = this.m()) { return a; } } // differs: only the first circle is reported, as the method's own type
function g(of: unknown) { return "a"; } function f(a = g(f())) { return a; }
function f(a = (f())) { return a; }
function f(a = f(1).size()): string { return a; }
