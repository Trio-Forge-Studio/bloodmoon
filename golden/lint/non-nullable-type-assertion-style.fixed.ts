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
const c01 = x!;
const c02 = x!;
const c03 = n!;
const c04 = both!;
const c05 = both as string | null;
const c06 = both as string | undefined;
const c07 = sure as string;
const c08 = x!;
const c09 = ab!;
const c10 = ab!;
const c11 = ab as A;
const c12 = a!;
const c13 = a as A | undefined;
const c14 = bool!;
const c15 = bool as true;
const c16 = lits!;
const c17 = lits as string;
const c18 = loose as string;
const c19 = blur as string;
const c20 = x as any;
const c21 = x as unknown;
const c22 = nothing as undefined;
const c23 = nothing as never;
const c24 = maybeVoid as string;
const c25 = x as const;
const c26 = get()!;
const c27 = get()!;
const c28 = (get()!).a;
const c29 = (get()?.b!).a;
const c30 = (a?.b!).a;
const c31 = a?.b!;
const c32 = (a ?? get())!;
const c33 = (x || n)!;
const c34 = (sure ? x : undefined)!;
const c35 = list[0]!;
const c36 = map.get("a")!;
const c37 = make<A>()!;
const c43 = x!;
const c44 = (x!)!;
const c45 = x! as string;
const c46 = x! as string;
const c47 = a as Maybe;
const c48 = (x!) + "a";
const c49 = -((1 as number | undefined)!);
const c50 = [x!, n!];
const c51 = { x: x! };
const c52 = a! satisfies A;
const c53 = `${x!}`;
const c54 = Missing as string;
const c55 = x as Missing;
const c56 = (x!).size();
const c57 = new Map([["a", x!]]);
const c58 = list as string[];
const c59 = (() => x)()!;
const c60 = (sure, x)!;
const c61 = (a!).m()!;
async function f1() { const y = (await promise())!; return (await promise())!; }
function f2<T, U extends string, V extends string | undefined, W extends {}>(t: T | undefined, u: U | undefined, v: V, w: W | undefined, z: V | undefined, q: T) {
	t as T; u!; v as V; w!; z as V; q as T; q as T & {}; t as T & {}; t as NonNullable<T>; v as NonNullable<V>;
	return x!;
}
function* f3() { const y = (yield x) as string; }
let v1: string = x!;
v1 = n!;
(a!).a = 1;
for (const k of (a as unknown as A[] | undefined)!) {}
x!;
function f4(p = x!) { return p; }
const d4 = typeof (x!);
const d5 = !(bool!);
if (lits!) {}
declare const part: Instance;
const e1 = part.FindFirstChildOfClass("Humanoid")!;
const e2 = part.FindFirstAncestorWhichIsA("Model")!;
const e3 = part.Parent!;
const e4 = (part.FindFirstChildWhichIsA("Humanoid")!).Health;
