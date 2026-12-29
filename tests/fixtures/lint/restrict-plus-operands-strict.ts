// rules: @typescript-eslint/restrict-plus-operands [{ "allowAny": false, "allowBoolean": false, "allowNullish": false, "allowNumberAndString": false, "allowRegExp": false }]
declare const n: number;
declare const s: string;
declare const b: boolean;
declare const loose: any;
declare const dark: unknown;
declare const never: never;
declare const maybe: number | undefined;
declare const text: string | undefined;
declare const either: string | number;
declare const lit: "a" | "b";
declare const obj: { a: number };
declare const list: Array<number>;
declare const pair: LuaTuple<[number, string]>;
declare const v3: Vector3;
declare const part: Part;
declare const branded: string & { brand: 1 };
declare let sum: number;
declare let out: string;
enum Kind { One, Two }
declare function use(...args: Array<unknown>): void;
use(n + n, s + s, n + s, s + n, 1 + "a", lit + 1);
use(s + b, b + s, s + loose, loose + n, loose + loose);
use(s + maybe, s + text, either + n, either + s, either + either);
use(s + obj, s + list, s + pair, s + undefined, s + branded);
use(s + v3, s + part, s + never, Kind.One + 1, Kind.One + s, s + dark);
sum += n;
out += s;
out += n;
out += b;
out += maybe;
function generic<T, U extends string, N extends number>(t: T, u: U, m: N) {
	use(s + t, u + s, m + n, s + u, u + n);
}
export { generic, sum, out };
