declare const list: Array<number>;
declare const pair: [number, number];
declare const obj: { a: number };
declare const maybe: ((...args: Array<number>) => void) | undefined;
declare function take(...args: Array<number>): number;
declare class Many {
	constructor(...args: Array<number>);
	add(...args: Array<number>): this;
}

export function flagged() {
	take(...list, 1);
	take(1, ...list, 2);
	take(...list, ...list);
	take(...list, ...list, ...list);
	new Many(...list, 1);
	new Many(1, ...pair, 2);
	new Many(1).add(...list, 1);
	math.max(...list, 0);
	maybe?.(...list, 1);
	take(...(list), 1);
	take(...take(...list, 1), 2);
	take(... list
		, 1);
	take(...[1, 2], 3);
}

export function left() {
	take(...list);
	take(1, ...list);
	take(1, 2, ...pair,);
	new Many(...list);
	new Many;
	const a = [...list, 1];
	const b = [1, ...list, ...list];
	const c = { ...obj, b: 1 };
	take(...[...list, 1]);
	const { a: d, ...rest } = c;
	const [e, ...others] = a;
	let f: number;
	let g: Array<number>;
	[f, ...g] = a;
	return [b, d, rest, e, others, f, g];
}

export class More extends Many {
	constructor(...args: Array<number>) {
		super(...args, 1);
	}

	add = (...args: Array<number>) => super.add(1, ...args) && this;
}

type Args = [...Array<number>, string];
export const typed = (...args: Args) => args;
