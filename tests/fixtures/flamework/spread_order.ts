// The guard of a spread union: its members in TypeScript's order, whichever of them was read first.
interface Generic<T, M> {
	_flamework_macro_generic: [T, M];
}
/** @metadata macro */
declare function guard<T>(meta?: Generic<T, "guard">): void;

interface B {
	n: string;
}
interface A {
	n: number;
}
declare const first: B;
declare const either: B | A;
const spread = { ...either };
const after = { m: first.n, ...either };
guard<typeof spread>();
guard<typeof after>();
export {};
