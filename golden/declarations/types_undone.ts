// What a mapped type was undone to has a rule of its own for what it leaves out.
type Box<T> = { [K in keyof T]: { v: T[K] } };
declare function open<T>(v: Box<T>): T;
declare const some: { a?: { v: string }; b: { v: string }; readonly c?: { v: { d?: number } } };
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
