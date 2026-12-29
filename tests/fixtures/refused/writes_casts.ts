// What is written through a cast, and a `never` that is spread.
export {};
interface D { readonly n: string; readonly m: { readonly k: number } }
declare const d: D;
declare const arr: readonly number[];
const c = 1;
let v: number;
// ---
(d.n as unknown) = 1;
(d.n as string) = 1;
(d.n) = "y";
(d.n!) = "y";
(<string>d.n) = "x";
(d.n satisfies string) = "x";
((d.n as string)) = "x";
(d.n as string) += "x";
(d.m.k as number) += "x";
(d.m.k as number)++;
(d.m.k as unknown)++;
(c as number) = 2;
(c as string) = "x";
(arr[0] as number) = 2;
[d.n as string] = ["a"];
[d.n as string] = [1];
({ a: d.n as string } = { a: "x" });
({ a: d.n as string } = { a: 1 });
(v as number) = 1;
(1 as number) = 2;
(d?.n as string) = "x";
for (d.n as string of ["a"]) {}
function f<F extends Callback>(cb: (...args: Parameters<F>) => void) { cb(...({} as never)); }
function f(cb: (a: number, b: string) => void) { cb(...({} as never)); }
function f(cb: (a: number, b: string) => void) { cb(...(1 as number)); }
function f<P extends unknown[]>(cb: (...args: P) => void) { cb(...({} as never)); }
function f<P extends unknown[]>(cb: (a: string, ...args: P) => void) { cb("", ...({} as never)); }
function f<P extends unknown[]>(cb: (...args: P) => void) { cb(1, ...({} as never), 2); }
function f(cb: (...args: number[]) => void) { cb(1, ...({} as never)); }
