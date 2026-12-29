declare const o: { m(v: number): number; f: (v: number) => number };
declare const c: boolean;
declare const v: { o?: number };
// ---
const g = o.f as (this: number, v: number) => number;
const g = o.m as typeof o.m;
const g = (o.m satisfies unknown);
const f = () => new (() => 1)();
const g = (n: number) => n; const f = () => new g("a");
const g = () => 1; const f = () => { const x = new g(); return x; };
export function* f() { (yield 1)!; }
export function* f() { (yield 1) as any; }
(c ? v : { f: 1 }).o = 2;
(c ? v : { f: 1 })["o"] = 2;
(c ? v : { f: 1 }).o!++;
[(c ? v : { f: 1 }).o] = [1];
[{ a: 1 }, {}][0] = 1;
class C { [("a")] = 1; }
class C { static ["a" as "a"] = 1; }
class C { ["a" + "b"] = 1; }
function f<T extends (...a: any) => any>(x: ReturnType<T>) { return x === 1; }
function f<T extends (...a: any) => any>(x: ReturnType<T> | undefined) { return x || 1; }
for (const i of ($range as (a: number, b: number) => Iterable<number>)(1, 2)) print(i); // differs: `$range` behind a cast is told of too, as what it is: Luau has no function of that name
