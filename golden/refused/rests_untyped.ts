// Rest parameters without a type.
declare function call(f: (...a: string[]) => void): void; declare function some(f: unknown): void;
// ---
function f(...a) {} const g = (...a) => 1; const h = function (a: number, ...b) {};
class C { constructor(...a) {} m(...b) {} static s(...c) {} private p(...d) {} }
interface I { m(...a): void; (...b): void; new (...c): void; f: (...d) => void } type T = new (...e) => void;
declare function f(...a): void; declare class C { m(...b): void; private n(...c): void; }
function f(...[a, b]) {} function g(...{ length }) {}
some((...a) => {}); ((...b) => {})(1);
class B { m(x: number) {} } class C extends B { m(...a) {} } function o(x: number): void; function o(...a) {}
type A = (...string) => void; interface I { m(...number): void }
call((...a) => print(a[0])); call((x, ...rest) => print(x, rest)); const f: (...a: number[]) => void = (...b) => print(b[0]); f(1);
function f(...a: number[]) { return a; } const g = function (...a) { return a; } as (...a: number[]) => number[]; print(f(1), g(2));
