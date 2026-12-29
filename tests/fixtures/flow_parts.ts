interface Leaf { c: number }
interface Tree { a?: { b?: Leaf; d: string | number }; list?: (string | undefined)[]; pair: [string | undefined, number] }

export function nested(o: Tree) {
	if (!o.a?.b?.c) return 0;
	const { b } = o.a;
	return b.c;
}

export function renamed(o: Tree) {
	if (o.a === undefined || !o.a.b) return 0;
	const { b: { c }, ...rest } = o.a;
	const { a: { b: leaf } } = o as { a: { b: Leaf } };
	return c + leaf.c + (typeIs(rest.d, "number") ? rest.d : 0);
}

export function deep(o: Tree) {
	if (!o.a || !typeIs(o.a.d, "string")) return "";
	const { a: { d } } = o;
	return d.size() > 1 ? d : d.upper();
}

export function items(o: Tree) {
	if (o.pair[0] === undefined) return "none";
	const [first, second] = o.pair;
	return first.size() + second;
}

export function given(o: Tree) {
	if (!o.a) return 0;
	o.a.b = { c: 1 };
	o.a.d = 2;
	const { b, d } = o.a;
	return b.c + d;
}

export class Held {
	private leaf?: Leaf;
	set(leaf?: Leaf) {
		this.leaf = leaf;
	}
	read() {
		if (!this.leaf) return 0;
		const { leaf } = this;
		return leaf.c;
	}
}

export function looped(o: Tree) {
	let sum = 0;
	while (o.a && o.a.b) {
		const { b } = o.a;
		sum += b.c;
		if (sum > 3) o.a.b = undefined;
	}
	return sum;
}

export function defaults(o: { p?: { x: number; y?: number }; q?: [number, number?] }) {
	const { p: { x, y = x } = { x: 1 }, q: [a, b = a] = [2] } = o;
	return x + y + a + b;
}

export function params({ p: { x, y = 2 } = { x: 1 } }: { p?: { x: number; y?: number } }, [a, b = 3] = [1], c = x) {
	return x + y + a + b + c;
}
