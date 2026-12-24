// What a function returns is read for its type first. What stands in it counts all the same.
declare function wrap(x: unknown): number;
declare function make<T>(x: T): (y?: unknown) => T;
// ---
function f() { return wrap(class { q: number = "a"; }); }
function f() { return new (class { q: number = "a"; v = 1; })().v; }
const f = () => wrap(new (class { m() { const q: number = "a"; return q; } })());
function f() { return make(class { q: number = "a"; })(); }
function f() { return new (make(class { q: number = "a"; })())(); }
async function f() { return wrap(class { q: number = "a"; }); }
class A { get f() { return wrap(class { q: number = "a"; }); } }
