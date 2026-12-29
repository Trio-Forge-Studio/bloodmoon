export {};
declare const n: number; declare const s: string; declare const b: boolean; declare const u: unknown; declare const nums: number[]; declare const maybe: number[] | undefined;
declare const o: { a: number; b: string; c?: number; f: boolean; list: number[] }; declare const on: { a: number; in: { x: number; y?: number } } | undefined; declare const k: "a" | "b"; declare const ka: "a" | "c";
// ---
type G<T = U, U = 1> = [T, U];
type G<T, U = T> = [T, U];
type G<T, U = T, V = U[]> = [T, U, V];
type G<T, U = V, V = 1> = [T, U, V];
type G<T, U = (x: U) => T> = [T, U];
interface G<T = G<number>> { a: T }
interface G<T = T[]> { a: T }
class G<T = U, U = 1> { a!: T; b!: U }
function f<T = U, U = 1>(a: T, c: U) {}
function f<T extends T>(a: T) {}
function f<T extends T[]>(a: T) {}
function f<T extends U, U extends T>(a: T, c: U) {}
function f<T extends U, U extends number>(a: T, c: U) {}
function f<T extends keyof T>(a: T) {}
function f<T extends { a: T }>(a: T) {}
function f<T extends T | number>(a: T) {}
function f<T extends T & number>(a: T) {}
function f<T extends U, U extends V, V extends U>(a: T, c: U, d: V) {}
class C<T extends T> { a!: T; }
interface I<T extends I<T>> { a: T }
class C<T extends C<T>> { a!: T; }
type R<T extends R<T>> = T;
type R<T extends R<T>[]> = { a: T };
interface I { m<T extends T>(a: T): void }
function f<const T>(a: T): T { return a; } f([1]);
class C { m<const T>(a: T) {} n<in T>(a: T) {} }
interface I { m<const T>(a: T): void; n<out T>(): void }
type F = <const T>(a: T) => void;
type F = <in T>(a: T) => void;
interface G<out in T> { a: T }
interface G<in out const T> { a: T }
const f = <const T,>(a: T) => a;
const f = <in T,>(a: T) => a;
let y = <number>n ** 2;
let y = (<number>n) ** 2;
let y = n ** <number>n;
let y = n as number ** 2;
let y = -(<number>n) ** 2;
o?.b.size() ** 2;
