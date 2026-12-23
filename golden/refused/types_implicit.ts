export {};
interface Mine { a: number }
declare const any: unknown;
// ---
function g(a) { return 1; }
function g(a, b?) {}
function g(a = 1, ...rest) {}
function h({ a, b: [c, d = 1], e: { f } }) {}
function h([a, , b]) {}
function h({ a } = { a: 1 }) {}
type T = (string, x) => void;
type T = (Mine) => void;
type T = (...string) => void;
type T = new (string) => void;
type T = { (undefined): void };
type T = { (a) };
type T = { new (a) };
interface I { m(a: number); } // differs: the message or its place
interface I { m?(string): void; }
interface I { f; readonly g?; "h i"; }
declare let v;
declare const v;
declare let v, w: number;
declare function k(a: number);
declare function k(a): void;
function k(a: number); function k(a: unknown) { return 1; }
type M = { [K in "a"] };
const e = ({ q }) => 1;
const e = (...q) => 1;
const e = function (q) {};
const e = { m(q) {} };
const e: (a: number) => void = (a) => {};
const e: { m(a: number): void } = { m(q) {} };
class C { m({ z }, [y], ...x) {} }
class C { m(a); m(a: unknown) {} }
abstract class C { abstract m(); }
declare class C { m(); private n(); }
declare class C { constructor(a); }
declare namespace N { let v; function f(); }
class C { constructor(readonly a) {} }
class C { set a(v) {} }
class C { a; }
