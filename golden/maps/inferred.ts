// Types nobody wrote, with parts that somebody did.
interface I2 { a: number }
interface G<T> { g: T }
export const a1 = (p: I2, q?: string, r = 1, ...s: number[]): I2 => p;
export const a2 = (p: I2) => p;
export const a3 = { m(p: I2) { return p; }, n: (p: I2): I2 => p, o: 1 as unknown as I2, k: <T>(x: G<T>) => x };
export const a4 = [a1];
export const a5 = undefined as unknown as G<I2>;
export const a6 = undefined as unknown as I2[] | string;
export function f1(x: I2) { return a3; }
export function f2(x: I2) { return { x, y: x.a }; }
export function f3(x: G<string>) { return (y: I2, z: string) => x; }
export function f4<T extends I2>(x: T) { return <U extends T>(u: U, v: T) => x; }
export class K { f = (x: I2) => x; g = { a: 1 as unknown as I2 }; h(x: I2) { return x; } i() { return (y: G<I2>): G<I2> => y; } j = 1 as unknown as G<string>; }
export const k = new K();
export const l = k.h;
export const n = f1;
export const o: typeof a1 = a1;
export function f5(x: I2 = { a: 1 }, y: string) { return y; }
export function f6({ a, ...rest }: { a: number, b: { c: string } }, [q] = [1]) { return rest; }
export const u = { t: "a" as "a" | "b", v: undefined as unknown as { x: I2 } };
export const { t, v: { x: xx } } = u;
export const s1 = "a" as const, s2 = [1, "b"] as const, s3 = -1, s4 = `x`, s5 = 1 as 1 | 2;
export let w = -1;
export default { a: a1, b: undefined as unknown as I2 };
