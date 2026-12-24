// A cast around a method decides whether it is one: for calls through `super`, and where it is
// taken without being called.
class Upper {
	twice(value: number) {
		return value * 2;
	}
}
export class Lower extends Upper {
	twice(value: number) {
		const plain = (super.twice as (value: number) => number)(value);
		const keyed = (super["twice"] as (value: number) => number)(value);
		const maybe = (super.twice as (value: number) => number)?.(value);
		const own = (super.twice as (this: Upper, value: number) => number)(value);
		return plain + keyed + maybe + own + super.twice!(value);
	}
}
declare const o: { m(v: number): number; xs: number[] };
export const taken = o.m as (v: number) => number;
export const hidden = (o.m as unknown);
export const macro = o.xs.push as unknown;
export const held: { a: (v: number) => number } = { a: o["m"] as (v: number) => number };
