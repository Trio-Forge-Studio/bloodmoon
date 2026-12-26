// rules: @typescript-eslint/non-nullable-type-assertion-style
interface A { a: number; b?: A; m(): A | undefined }
interface B { b: string }
declare const x: string | undefined;
declare const n: string | null;
declare const both: string | null | undefined;
declare const sure: string;
declare const ab: A | B | undefined;
declare const a: A | undefined;
declare const bool: boolean | undefined;
declare const lits: "a" | "b" | undefined;
declare const loose: any;
declare const blur: unknown;
declare const nothing: undefined;
declare const maybeVoid: string | void;
declare const list: (string | undefined)[];
declare const map: Map<string, A>;
declare function get(): A | undefined;
declare function make<T>(): T | undefined;
declare function find<T>(key: string, other?: T): T | undefined;
declare function promise(): Promise<A | undefined>;
type Text = string;
type Maybe = A | undefined;
const c01 = x as string;
const c02 = <string>x;
const c03 = n as string;
const c04 = both as string;
const c05 = both as string | null;
const c06 = both as string | undefined;
const c07 = sure as string;
const c08 = x as Text;
const c09 = ab as A | B;
const c10 = ab as B | A;
const c11 = ab as A;
const c12 = a as A;
const c13 = a as A | undefined;
const c14 = bool as boolean;
const c15 = bool as true;
const c16 = lits as "a" | "b";
const c17 = lits as string;
const c18 = loose as string;
const c19 = blur as string;
const c20 = x as any;
const c21 = x as unknown;
const c22 = nothing as undefined;
const c23 = nothing as never;
const c24 = maybeVoid as string;
const c25 = x as const;
const c26 = get() as A;
const c27 = (get()) as A;
const c28 = (get() as A).a;
const c29 = (get()?.b as A).a;
const c30 = (a?.b as A).a;
const c31 = a?.b as A;
const c32 = (a ?? get()) as A;
const c33 = (x || n) as string;
const c34 = (sure ? x : undefined) as string;
const c35 = list[0] as string;
const c36 = map.get("a") as A;
const c37 = make<A>() as A;
const c43 = (x) as (string);
const c44 = (x as string)!;
const c45 = x as string as string;
const c46 = x! as string;
const c47 = a as Maybe;
const c48 = (x as string) + "a";
const c49 = -(1 as number | undefined as number);
const c50 = [x as string, n as string];
const c51 = { x: x as string };
const c52 = a as A satisfies A;
const c53 = `${x as string}`;
const c54 = Missing as string;
const c55 = x as Missing;
const c56 = (<string>x).size();
const c57 = new Map([["a", x as string]]);
const c58 = list as string[];
const c59 = (() => x)() as string;
const c60 = (sure, x) as string;
const c61 = (a as A).m() as A;
async function f1() { const y = await promise() as A; return (await promise()) as A; }
function f2<T, U extends string, V extends string | undefined, W extends {}>(t: T | undefined, u: U | undefined, v: V, w: W | undefined, z: V | undefined, q: T) {
	t as T; u as U; v as V; w as W; z as V; q as T; q as T & {}; t as T & {}; t as NonNullable<T>; v as NonNullable<V>;
	return x as string;
}
function* f3() { const y = (yield x) as string; }
let v1: string = x as string;
v1 = n as string;
(a as A).a = 1;
for (const k of (a as unknown as A[] | undefined) as A[]) {}
x as string;
function f4(p = x as string) { return p; }
const d4 = typeof (x as string);
const d5 = !(bool as boolean);
if (lits as "a" | "b") {}
declare const part: Instance;
const e1 = part.FindFirstChildOfClass("Humanoid") as Humanoid;
const e2 = part.FindFirstAncestorWhichIsA("Model") as Model;
const e3 = part.Parent as Instance;
const e4 = (part.FindFirstChildWhichIsA("Humanoid") as Humanoid).Health;
