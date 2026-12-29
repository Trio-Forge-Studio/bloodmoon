// The type of a spread union: its members in TypeScript's order, whichever of them was read first.
interface B { n: string }
interface A { n: number }
declare const b: B;
declare const x: B | A;
export const spread = { ...x };
export const after = { m: 1, ...x };
export function made(y: B | A) {
	return { ...y, k: true };
}
