// The commas that TypeScript keeps after the last thing of a list, those it does not, and modifiers.
const a = 1, b = 2;
export {
	a,
	b as c,
};
export function f({ x, y, }: { x: number; y: number }, [p, q,]: [number, number,], ...r: [a: string, b: string,]) {}
export function g({ x = 1, y, }: { x?: number; y: number }, { z: { w, }, }: { z: { w: string } }) {}
export const h = ({ x, }: { x: number }) => x;
export function i<A, B,>(first: A, second: B,): Map<A, B> {
	return new Map<A, B>();
}
export enum E { A, B, }
export interface Box<in out T, in U = T, out V = T> { change(value: T, other: U): V }
export class Table { /** Names. */ static readonly [name: string]: number; readonly [index: number]: string }
