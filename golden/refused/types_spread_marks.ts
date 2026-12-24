// What may not be spread.
type Awt<T> = T extends { a: infer U } ? U : undefined; type Brand = number & { _b: 1 }; interface O { a: number }
// ---
function f<T extends unknown>(x: T) { return { ...x }; }
function f<T extends any>(x: T) { return { ...x }; }
function f<T extends string | O>(x: T) { return { ...x }; }
function f<T extends Brand>(x: T) { return { ...x }; }
function f(x: Brand) { return { ...x }; }
function f(x: Brand | undefined) { return { ...x }; }
function f(x: string & O) { return { ...x }; }
function f<T>(x: Awt<T>) { return { ...x }; }
function f<T>(x: Awaited<T>) { return { ...x }; }
function f<T extends O>(x: T & Brand) { return { ...x }; }
function f<T>(x: T & string) { return { ...x }; }
function f<T extends O | true>(x: T) { return { ...x }; }
function f<K extends keyof O>(x: O[K]) { return { ...x }; }
function f(x: "" & { _b: 1 }) { return { ...x }; } // missed: an empty string with a mark
