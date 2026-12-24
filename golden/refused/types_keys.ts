declare let b: boolean;
declare let s: string | undefined;
declare let u: unknown;
declare let n: number;
declare const never: never;
declare function nothing(): void;
namespace N { export const enum K { A } }
// ---
print({ [b]: 1 });
print({ [s]: 1 });
print({ [u]() {} });
print({ [() => 1]: 1 });
class A { [b] = 1; }
class A { static [b] = 1; }
class A { [b]() {} }
class A { [n + 1] = 1; }
interface I { [b]: 1 }
function f<T>(k: T) { return { [k]: 1 }; }
export default N.K;
for (const { n, ...r } of []) print(r);
for (const [a, b = 1 - a] of []) print(a, b);
for (const { n: { k } } of []) print(k.x);
{ let m: number; [m] = never; }
let [] = 1;
const {} = undefined;
const {} = s;
const {} = nothing();
const [] = s;
const [,] = 1;
const [{}] = [undefined];
const { a: [] } = { a: 1 };
function f([]: number) {}
function f({}: undefined) {}
for (const [] of [1]) {}
{ const xs = [1]; for (const xs of xs) {} }
for (const x of [1].map(() => x)) {}
for (const [a] of a) {}
for (const x of [typeof x]) {}
