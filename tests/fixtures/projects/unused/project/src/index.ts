import { K, n as one } from "./lib";
import * as all from "./lib";
import type { Space } from "./lib";

function helper(_unused: number, used: number) {
	return used;
}

class Box<T> {
	private value?: T;
	private count = 0;
	private grow(to: number) {
		this.count += to;
	}
	public put(value: T) {
		this.value = value;
		this.grow(1);
		return this.value;
	}
}

export function run<T extends K>(k: T, { a, ...rest }: { a: number; b: number }, [, second]: [number, number]) {
	const [_first, third] = [1, 2];
	const { b: _b, c } = { b: 1, c: 2 };
	for (const _ of [1, 2]) print("again");
	let written: Space.T = helper(1, 2);
	written += 1;
	enum Local {
		A = 1,
		B = A,
	}
	type Inner<U> = U extends Array<infer V> ? V : never;
	const inner: Inner<number[]> = Local.B;
	print(all.n, one, rest, second, third, c, inner, new Box<number>().put(1));
	return k;
}
