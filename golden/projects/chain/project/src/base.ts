// The Luau of far/top.ts follows from these types, though it does not import this file, and
// though not all of them are exported.
interface Inner {
	tag: string;
	amount: number;
	list: number[];
}
const inner = { tag: "a", amount: 1, list: [1, 2] };
function start() {
	return inner.amount;
}
export type Shown = Inner;
export const shown = inner;
export function amount() {
	return start();
}
export function tag(of: Shown): string {
	return of.tag;
}
