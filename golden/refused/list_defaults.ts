// A list pattern with a default, where the parameter may be `undefined` by its type or by its place.
export {};
declare function id<T>(x: T): T; declare function take(f: (x?: number[]) => void): void; declare function made<K, V>(x: readonly (readonly [K, V])[]): V; declare function item<T>(f: (x: T) => void, x: T): void;
interface Takes { m(x?: number[]): void; f: (x: number[]) => void }
// ---
function f([b]: number[] | undefined = [1]) { print(b); }
function f([b]: number[] = [1]) { print(b); }
function f([b] = [1]) { print(b); }
function f({ n }: { n: number } | undefined = { n: 1 }) { print(n); }
const f: (x?: number[]) => void = ([b] = [1]) => print(b);
const f: (x: number[] | undefined) => void = function ([b] = [1]) { print(b); };
const f: (x: number[]) => void = ([b] = [1]) => print(b);
const f: () => void = ([b] = [1]) => print(b);
const f = ([b] = [1]) => print(b);
const f = ([b] = [1]) => print(b); take(f);
take(([b] = [1]) => print(b));
take((x = [1]) => { const [b] = x; print(b); });
id(([b] = [1]) => b);
id(([b]: number[] = [1]) => b);
id<unknown>(([b] = [1]) => b);
id({ f: ([b] = [1]) => b, m([c] = [2]) { return c; } });
id([([b] = [1]) => b]);
id(() => ([b] = [1]) => b);
id(() => { return ([b] = [1]) => b; });
id(class { m([b] = [1]) { return b; } });
id(async ([b] = [1]) => b);
id(1 > 2 ? ([b] = [1]) => b : undefined);
item(([b] = [1]) => print(b), [2]);
made([[1, ([b] = [1]) => b]]);
new Map([[1, ([b] = [1]) => b]]);
new Map<number, unknown>([[1, ([b] = [1]) => b]]);
const o: Takes = { m([b] = [1]) { print(b); }, f: ([b] = [1]) => print(b) };
class A { f: (x?: number[]) => void = ([b] = [1]) => print(b); }
let g: Takes["m"] | undefined; g = ([b] = [1]) => print(b); g ??= ([b] = [1]) => print(b);
const g = (([b] = [1]) => print(b)) satisfies Takes["m"]; const h = (([b] = [1]) => print(b)) as Takes["m"];
function outer(cb: Takes["m"] = ([b] = [1]) => print(b)) { cb(); }
function outer(): Takes["m"] { return ([b] = [1]) => print(b); }
(([b] = [1]) => print(b))();
(([b] = [1]) => print(b))([2]);
const f: (x?: string) => void = ([b] = "ab") => print(b);
const f: (x?: Set<number>) => void = ([b] = new Set([1])) => print(b);
