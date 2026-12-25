// What a mapped type was undone to has a rule of its own for what it leaves out.
type Deep<T> = { [K in keyof T]: Deep<T[K]> };
type Box<T> = { [K in keyof T]: { v: T[K] } };
declare function same<T>(v: Deep<T>): T;
declare function open<T>(v: Box<T>): T;
interface Loop {
	next?: Loop;
	kids: Loop[];
	name: string;
}
declare const loop: Loop;
declare const some: { a?: { v: string }; b: { v: string }; readonly c?: { v: { d?: number } } };
export const looped = same(loop);
export const deep = same({ a: { b: { c: { d: { e: { f: { g: [] as { h: {} }[] } } } } } } });
export const opened = open(some);
export const member = open(some).a;
export const spread = { ...open(some) };
export const kinds = open({ f: { v: () => 5 }, g: { v: [1, 2] }, h: { v: { i: { j: 1 } } } });
export type Mapped = { [K in keyof typeof opened]: typeof opened[K] };
export type Undone = typeof spread;
export const picked = {} as Pick<typeof opened, "a" | "b">;
type Plain<T> = { [K in keyof T]: T[K] };
declare function plain<T>(v: Plain<T>): T;
declare function part<T>(v: Partial<T>): T;
interface Written {
	/** Of the first. */
	first?: { v: string };
	second?: string; // of the second
	readonly third: number | undefined;
	run?(): void;
}
declare const written: Written;
export const whole = plain(written);
export const parts = part(written);
