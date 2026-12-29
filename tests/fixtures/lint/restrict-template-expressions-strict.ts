// rules: @typescript-eslint/restrict-template-expressions [{ "allowAny": false, "allowBoolean": false, "allowNullish": false, "allowNumber": false, "allowNever": false, "allowArray": true }]
declare const n: number;
declare const s: string;
declare const b: boolean;
declare const loose: any;
declare const dark: unknown;
declare const never: never;
declare const maybe: number | undefined;
declare const obj: { a: number };
declare const list: Array<number>;
declare const objs: Array<{ a: number }>;
declare const pair: LuaTuple<[number, string]>;
declare const v3: Vector3;
declare const part: Part;
declare const branded: string & { brand: 1 };
declare const p: Promise<number>;
enum Kind { One, Two }
declare function use(...args: Array<unknown>): void;
declare function tag(texts: TemplateStringsArray, ...rest: Array<unknown>): string;
use(`${n} ${s} ${b} ${1} ${"a"} ${true}`);
use(`${loose} ${dark} ${never}`);
use(`${maybe} ${undefined}`);
use(`${obj} ${list} ${objs} ${pair}`);
use(`${v3} ${part} ${branded} ${p} ${Kind.One}`);
use(`${(obj)} ${() => 1} ${n > 1 ? obj : s}`);
use(tag`${obj}`);
function generic<T, U extends string>(t: T, u: U) {
	use(`${t} ${u}`);
}
type Shown = `${number}`;
export { generic, Shown };
