// Properties that functions are given under constant keys, in what is declared of them.
const key = "count";
const place = 3;
const spaced = "a b";
const word = "default";
declare const mark: unique symbol;
export declare const open: unique symbol;
enum Kind { A, B = "big" }
export enum Shown { A, B = "bigger" }
export const names = { deep: "inner" } as const;

export function plain(n: number) { return n; }
/** Of the first. */
plain[key] = 1;
plain[key] = "one";
plain[place] = "three";
plain[spaced] = true;
plain[mark] = true;
plain[open] = 1;
plain[names.deep] = [1, 2].size();
plain[Kind.A] = 1;
plain[Kind.B] = 2;
plain[Shown.B] = 2;

export function reserved() {}
reserved[word] = 1;
reserved[key] = 2;

export function none() {}
none[mark] = 1;

export default function main() {}
main[key] = 1;

export const arrow = (a: string) => a;
/** Said of it. */
arrow[key] = arrow("x");
arrow.early = 1;
arrow[place] = 1;
arrow[spaced] = 1;
arrow[names.deep] = arrow;
arrow[Kind.B] = 1;
arrow[Shown.A] = 1;
arrow[Shown.B] = 1;

export const symbols = () => 1;
symbols[open] = 1;

export const typed: { (): void; count: number } = () => {};
typed[key] = 2;

export const held = { arrow, plain };
export const copy = arrow;

export let changed = () => 1;
changed[key] = 1;
function overloaded(a: string): void;
function overloaded(a: number): void;
function overloaded(a: unknown) {}
overloaded[key] = 1;
export { overloaded };
export namespace Marks {
	export declare const mark: unique symbol;
	export const word = "word";
	export function inside() {}
	inside[key] = 1;
	inside[word] = "x";
}
export const by = () => 1;
by[Marks.mark] = 1;
by[Marks.word] = 1;
by[mark] = 1;
export function outer<T>(value: T) {
	const f = () => 1;
	f[key] = value;
	return f;
}
export type Of = typeof overloaded;
export const calls = () => {};
calls[key] = print;
