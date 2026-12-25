// What a mapped type was undone to, inside itself: TypeScript stops after a few steps.
type Deep<T> = { [K in keyof T]: Deep<T[K]> };
declare function same<T>(v: Deep<T>): T;
interface Loop {
	next?: Loop;
	kids: Loop[];
	name: string;
}
declare const loop: Loop;
export const looped = same(loop);
export const deep = same({ a: { b: { c: { d: { e: { f: { g: [] as { h: {} }[] } } } } } } });
declare const listed: { [name: string]: { a: 1 }; b: { a: 1 } };
export const indexed = same(listed);
interface Named {
	in: { a: { b: { c: 1 } } };
}
declare const written: { a: { b: { c: 1 } }; named: Named };
export const kept = same(written);
