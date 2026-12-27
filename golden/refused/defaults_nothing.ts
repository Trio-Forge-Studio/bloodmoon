declare const several: (() => LuaTuple<[number, string]>) | undefined;
declare const some: { get?(): number; sure(): number; deep?: { get(): number } };
declare const plain: () => number;
declare const made: (<T>(x: T) => T) | undefined;
// ---
function f(x = several?.()) { return x; }
const f = (x = several?.()) => x;
class C { m(x = (several?.())) { return x; } }
function f(x = several?.()) { return x!; }
function f(x = some.get?.()) { const s: string = x; return s; }
function f(x = some.get?.()) { return x + 1; }
function f(x = some.sure?.()) { const s: string = x; return s; }
function f(x = plain?.()) { const s: string = x; return s; }
function f(x = some.deep?.get()) { return x + 1; }
function f(x = made?.(1)) { return x + 1; }
function f(x = some.get?.()!) { const s: string = x; return s; }
function f(x = some.get?.() as number) { const s: string = x; return s; }
function f(x = some.get?.()) { return x; } const s: string = f();
function f(x = several?.()!) { return x; }
class C { constructor(readonly x = some.get?.()) { const s: string = x; } }
