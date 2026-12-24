declare const a: { o?: { xs: number[] } } | undefined;
// ---
function f(x = x) {}
function f(x = x, y = (z = y) => x) { return x; } // differs: only the first circle is reported
function f(x = [x].size()) { return x; }
const f = (x = x + 1) => x;
function f(x: number = x) {}
function f(x: number | undefined = x) {}
function f(x = y, y = 1) { return x + y; }
function f({ a = b, b = 1 }: { a?: number; b?: number }) { return a + b; }
function f({ a }: { a: number } = { a }) { return a; } // differs: not that its type depends on itself
function f(x: number = (() => y)(), y = 1) { return x + y; }
function f([a = b, b]: number[]) { return a; }
{ const x: number[] = a?.o!.xs; }
function f(x = 1 || f(1)): number { return x; }
function f(x = [1].map(y => f(y))): number { return 1; } // differs: not that the arrow function depends on itself
