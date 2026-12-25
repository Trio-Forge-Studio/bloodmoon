// rules: @typescript-eslint/no-unnecessary-type-assertion
// fixes differ: a `{}` that was an `unknown` may be a text, and only an `object` stands behind `in`
declare const any: unknown;
declare const key: string;
declare const thing: object;
declare const box: { a?: number };
declare const some: {};
declare const either: { a: 1 } | { b: 2 };
declare const list: Array<number>;

if (any && key in (any as object)) print(1);
if (any && typeOf(any) === "table" && key in (any as object)) print(2);
if (key in (some as object)) print(3);
if (key in (thing as object)) print(4);
if (key in (box as object)) print(5);
if ("a" in (either as object)) print(6);
if (key in (list as object)) print(7);
if (key in (some as {})) print(8);
if (any !== undefined && key in (any as object)) print(9);
if (any && (key as string) in (thing)) print(10);
export function generic<T>(a: T, b: NonNullable<T>, c: T & {}) {
	if (key in (a as object)) print(11);
	if (key in (b as object)) print(12);
	if (key in (c as object)) print(13);
	if (a && key in (a as object)) print(14);
}
export function bound<T extends object>(a: T) {
	if (key in (a as object)) print(15);
}
if (any && key in (any as {})) print(16);
if (any) {
	const later = any as object;
	print(key in later, key in (any as unknown as object));
}
const taken: object = any ? (any as object) : thing;
const wide: object = some as object;
for (const [k] of pairs(some as object)) print(k);
print(taken, wide, any ? { ...(any as object) } : 1, any instanceof (some as never));
