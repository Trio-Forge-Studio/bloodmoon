// Defaults that see the parameters before them, and patterns that take nothing.

function follows(first: number, second = first + 1, third = second * 2) {
	return first + second + third;
}

function later(read = () => after, after = 5) {
	return read() + after;
}

function parts({ x, y = x }: { x: number; y?: number }, [p, q = p + y]: [number, number?] = [x]) {
	return x + y + p + q;
}

function ignores({}: { a: number }, []: number[], last = 1) {
	return last;
}

function owned(this: void, self_ = typeOf(this)) {
	return self_;
}

export function results() {
	return [follows(1), follows(1, 5), later(), parts({ x: 1 }), parts({ x: 1, y: 2 }, [3]), ignores({ a: 1 }, [])];
}

export function nothing() {
	const {} = { a: 1 };
	const [] = [1, 2];
	const [,] = [1, 2];
	const { inner: {} = { a: 1 } } = {} as { inner?: { a: number } };
	const take = ({}) => 1;
	let count = 0;
	for (const {} of [1, 2, 3]) count += 1;
	const held = { a: count };
	({} = held);
	[] = [count];
	return [count, take({}), owned()];
}

export function loops() {
	let total = 0;
	for (let next = 0; next < 2; next++) total += next;
	for (let table = 2; table > 0; table--) total += table;
	return total;
}

const opened = ({ p, q = 1 } = { p: 1 }) => p + q;
const optional = ({ p = 1, q = 2 } = {}) => p + q;

export function patterns() {
	return [opened(), opened({ p: 2 }), opened({ p: 2, q: 3 }), optional(), optional({ q: 5 })];
}
