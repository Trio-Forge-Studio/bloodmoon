// Defaults in a parameter's pattern that ask for another part of it, each on its own.
export {};
// ---
const f = ({ p, q = p } = { p: 1 }) => q;
const f = ({ p, q = p }: { p: number; q?: number } = { p: 1 }) => q;
const { p, q = p } = { p: 1 };
const [p, q = p] = [1];
const f = ([p, q = p] = [1]) => q;
function f({ p, q = p } = { p: 1 }) { return q; }
function f({ p, q = p } = { p: 1, q: 2 }) { return q; }
function f({ p, q = p + 1 } = { p: 1, q: 2 }) { return q; }
function f({ p, q = 1 + p } = { p: 1 }) { return q; }
function f({ p, q = () => p } = { p: 1 }) { return q; }
function f({ p, q = [p] } = { p: 1 }) { return q; }
function f({ p, q = { p } } = { p: 1 }) { return q; }
function f({ p, r: { q = p } } = { p: 1, r: {} }) { return q; }
function f({ p, q = tostring(p) } = { p: 1 }) { return q; }
function f({ p, q = math.max(p) } = { p: 1 }) { return q; }
function f({ p = 1, q = p } = {}) { return q; }
function f({ p = 1, q = p + 1 } = {}) { return q; }
class C { constructor({ p = 1, q = p } = {}) {} }
class C { m({ p, q = p } = { p: 1 }) {} }
function f({ q = p, p } = { p: 1 }) { return q; }
function f({ p, r, q = p + r } = { p: 1, r: 2 }) { return q; }
function f({ p, r: { q = p } = {} } = { p: 1 }) { return q; }
function f({ p = 1, a = p, q = a } = {}) { return q; }
function f({ p, q = p as number } = { p: 1 }) { return q; }
function f({ p, q = !p } = { p: true }) { return q; }
function f({ p, q = p.size() } = { p: "a" }) { return q; }
function f({ p, q = [p].size() } = { p: "a" }) { return q; }
function f({ p, q = p! } = { p: "a" }) { return q; }
function f(p = 1, { a, b = p } = { a: 1 }) { return b; }
function f({ p }: { p: number }, { a, b = p } = { a: 1 }) { return b; }
function f({ p } = { p: 1 }, { a, b = p } = { a: 1 }) { return b; }
const { r: { p, q = p } = { p: 1 } } = {} as { r?: { p: number; q?: number } };
const { r: { p, q = p } = { p: 1 } } = { };
function f([p, q = p, r = q] = [1] as [number, number?]) { return q; }
function f({ p, q = p ? 1 : 2 } = { p: "a" }) { return q; }
function f({ p, q = `${p}` } = { p: "a" }) { return q; }
function f({ p, q = <const>[p] } = { p: "a" }) { return q; }
const { r: { p, q = 1 } = { p: 1 } } = {}; print(q);
const { r: { p, q = p } = { p: 1 } } = {} as { r?: { p: number } }; // missed: TypeScript 7.1 takes it
const { r: [p, q = 1] = [1] } = {} as { r?: [number, number?] };
for (const { r: { p, q = p } = { p: 1 } } of [{}]) print(q);
for (const { r: { p, q = p } = { p: 1 } } of [{ r: { p: 1 } }]) print(q);
const { r: { p, q = 1 } = { p: 1 } } = { r: { p: 2 } }; print(q);
const { r: [p, q = 1] = [1] } = { r: [1] }; print(q);
function f({ p, q = p satisfies number } = { p: 1 }) { return q; }
declare function g(cb: (x?: { p: number; q?: number }) => void): void; g(({ p, q = p } = { p: 1 }) => print(q));
const h: (x?: { p: number; q?: number }) => number = ({ p, q = p } = { p: 1 }) => q;
const h = { m({ p, q = p } = { p: 1 }) { return q; } };
const h: { m(x?: { p: number; q?: number }): number } = { m({ p, q = p } = { p: 1 }) { return q; } };
declare function g(a: number): void; g((({ p, q = p } = { p: 1 }) => q)());
declare function g<T>(a: T): T; g(({ p, q = p } = { p: 1 }) => q);
declare function g(a: unknown): void; g(({ p, q = p } = { p: 1 }) => q);
declare function g(a: () => void): void; g(({ p, q = p } = { p: 1 }) => q);
declare function g<T extends (x?: { p: number; q?: number }) => number>(a: T): T; g(({ p, q = p } = { p: 1 }) => q!);
