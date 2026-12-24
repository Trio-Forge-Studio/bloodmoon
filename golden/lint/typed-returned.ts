// rules: roblox-ts/lua-truthiness, roblox-ts/size-method, roblox-ts/no-post-fix-new
// What the checker needs early it reads on the side, and only once.
declare function pick(a: number, b?: number): number;
declare const text: string;
declare const list: Array<number>;
declare const table: { [key: string]: () => number };

export function returned() {
	return pick(text ? 1 : 2);
}

export function nested() {
	return [pick(pick(text ? 1 : 2), text ? 3 : 4), new Map([[text ? 1 : 2, 3]])];
}

export function chained() {
	return list.map((n) => (n ? 1 : 2)).filter((n) => !n);
}

export function size() {
	return pick(list.length, table.new());
}

export function reads() {
	return early;
}
const early = pick(text ? 1 : 2);

export const arrow = () => pick(text ? 1 : 2);
export const inside = () => pick([1, 2].map((n) => pick(n ? 1 : 2)).size());

export class Holder {
	field = pick(text ? 1 : 2);

	method() {
		return pick(this.field ? 1 : 2);
	}
}
