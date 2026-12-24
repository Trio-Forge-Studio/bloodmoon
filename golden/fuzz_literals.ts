// Shrunk from changed fixtures: what object literals become in a variable, forms around what is
// called, and names used where they are declared.
declare const c: boolean;
declare const o: { a: number };

// ---- Literals in a union ----
const list = [{ a: 1 }, {}];
print(list[0].a);
const asked: { a?: number }[] = list;
const both = c ? { a: { b: 1 } } : { a: { d: 1 }, e: 2 };
print(both.e, both.a.b, both.a.d);
function either() {
	return c ? { a: 1 } : { b: 2 };
}
const held = either();
if (held.a !== undefined) print(held.a + 1, held.b);
const mixed = c ? { b: 1 } : { ...o };
print(mixed.b);
const spread = { ...[{}, { e: 1 }][1] };
print(spread.e);
interface Named {
	name: string;
}
declare function maybe(): { o?: Named };
print((maybe().o || {}).name);
declare const point: { x: number; y?: string } | undefined;
const over = { ...{ x: 1 }, x: 2, ...[{}, point][1] };
print(over, asked);
export let { q = 2 } = [{}][1];

// ---- Around what is called ----
declare const v2: Vector2;
print((v2.mul as (this: Vector2, other: number | Vector2) => Vector2)(3));
declare const xs: number[];
(xs.push as (this: number[], n: number) => number)(3);
declare const made: { kind: new (n: number) => object } | undefined;
print(new made!.kind!(3));
export function pair(): LuaTuple<[number, string]> {
	return ($tuple ?? 1)(1, "a");
}

// ---- Before and inside a declaration ----
enum Late {
	"a\\b",
	'c"d',
}
print(late);
declare const late: Late;
const Bar = class {
	n = 1;
	1 = 1;
	make() {
		return Bar;
	}
	static twice() {
		return new Bar().make();
	}
};
print(Bar.twice());
print((() => () => after)()());
const after = 1;
const [first = () => second, second = () => first] = [];
print(first, second);

// ---- Tests of an enum that is exported ----
export enum Level {
	Low,
	High,
	Top = Level.High ? 7 : 8,
}
print(Level.High ? 1 : 2);
const both2 = { f: () => 1 };
print(both2.f && both2.f);

// ---- Reading what is changed ----
let one: 1 | 2 = 1;
one += 1;
one = one + 1;
one <<= 1;
declare const held2: { a: 1 | 2; s?: "q" };
held2.a += 1;
held2.s += "q";
let some: 1 | undefined = 1;
some **= 2;
some &&= 1;
print(one, some);
declare const mix: number | `${number}`;
if (mix) print(3);
declare const upper: Uppercase<string> | undefined;
print(upper ? 1 : 2);
let sure = 1;
sure ??= sure ?? 1;
declare let unsure: string | undefined;
unsure &&= unsure.upper();
unsure ??= unsure ?? "a";
if (xs[[][1]]) print(sure, unsure);

// ---- What "!" makes of a value that is known ----
const yes: true = !false;
let no = !1;
no = true;
declare const table: object;
const none: false = !table;
print(yes, no, none, !table ? 1 : 2, [!0]);
declare const wide: { a: 1 | 2 | "x" };
if (wide.a === 1) wide.a += 1;
