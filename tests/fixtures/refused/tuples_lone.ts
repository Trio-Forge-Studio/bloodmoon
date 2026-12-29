// `[...T]` against a `T` alone, and lists given to an interface built on a tuple.
type Row = [number, number]; interface Named extends Row {}
// ---
function a1<T extends unknown[]>(a: T) { const b: [...T] = a; return b; }
function a2<T extends unknown[]>(a: [...T]) { const b: T = a; return b; }
function a3<T extends readonly unknown[]>(a: T) { const b: [...T] = a; return b; }
function a4<T extends readonly unknown[]>(a: T) { const b: readonly [...T] = a; return b; }
function a5<T extends readonly unknown[]>(a: readonly [...T]) { const b: T = a; return b; }
function a6<T extends unknown[], U extends T>(a: U) { const b: [...T] = a; return b; }
function a7<T extends unknown[]>(a: [...T]) { const b: unknown[] = a; const c: number[] = a; return b; }
const n: Named = [1, 2];
const n: Named = [1, "a"];
function f<A extends unknown[]>(...args: A): LuaTuple<[boolean, ...A]> { return $tuple(true, ...args); }
function f<A extends unknown[]>(...args: A): LuaTuple<[string, ...A]> { return $tuple(true, ...args); } // wording: roblox-ts stops before it says which element
