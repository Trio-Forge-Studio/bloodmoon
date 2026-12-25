// With `strictFunctionTypes` off, what a function takes goes both ways, as for a method.
type Handler<T> = (value: T) => void;
interface Box<T> {
	member: (value: T) => void;
}

const narrow: Handler<string> = value => print(value.size());
export const wide: Handler<string | number> = narrow;
declare const box: Box<"">;
export const wider: Box<string> = box;

/** What `T` is comes from what the functions take, all of them, as from any other place. */
function common<T>(first: (value: T) => void, second: (value: T) => void): T | undefined {
	return undefined;
}
export const found = common(
	(value: string) => print(value),
	(value: "a" | "b") => print(value),
);
print(found ? "found" : "nothing");

/** `infer` goes the strict way all the same. */
type Taken<F> = F extends { a: (value: infer V) => void; b: (value: infer V) => void } ? V : never;
export type Both = Taken<{ a: (value: string | number) => void; b: (value: number | boolean) => void }>;
export const both: Both = 5;
