export {};
declare const n: number; declare const s: string; declare const b: boolean; declare const u: unknown; declare const nums: number[]; declare const maybe: number[] | undefined;
declare const o: { a: number; b: string; c?: number; f: boolean; list: number[] }; declare const on: { a: number; in: { x: number; y?: number } } | undefined; declare const k: "a" | "b"; declare const ka: "a" | "c";
// ---
interface I { [k: boolean]: number }
interface I { [k: "a" | "b"]: number }
interface I { [k: "a"]: number }
interface I<T extends string> { [k: T]: number }
interface I { [k: string | number]: number }
interface I { [k: `a${string}`]: number }
interface I { [k: symbol]: number }
interface I { [k: object]: number }
interface I { [k: unknown]: number }
interface I { [k: any]: number }
interface I { [k: never]: number }
interface I { [k: undefined]: number }
interface I { [k: Foo]: number }
interface I { [k: number & { _b: 1 }]: number }
type Keys = "a" | "z"; interface I { [k: Keys]: number }
enum E { A, B } interface I { [k: E]: number }
interface I { [k: string | "a"]: number }
interface I { [k: string | boolean]: number }
type T = { [k: boolean]: number };
class C { [k: boolean]: number; }
class C { static [k: "a"]: number; }
interface I { [k: string]: number; [l: number]: number }
interface I { [k: `a${number}`]: number }
interface I<T> { [k: `a${T & string}`]: number }
interface I { [k: string & { _n: 1 }]: number }
interface I { [k: `a` | `b`]: number }
interface I { [ /* a */ k /* b */ : boolean ]: number }
interface I { [k: keyof typeof o]: number }
interface I<T> { [k: keyof T]: number }
interface I { [k: Uppercase<string>]: number }
interface I { [k: Uppercase<"a">]: number }
interface I { [k: null]: number }
interface I { [k: void]: number }
interface I { [k: {}]: number }
interface I { [k: string | undefined]: number }
interface I { [k: number | symbol | string]: number }
