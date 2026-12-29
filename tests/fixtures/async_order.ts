declare function use(...values: unknown[]): void;
declare const table_: { n: number; list: number[] };

let count = 0;
async function bump() {
	count++;
	return count;
}
async function still() {
	return 1;
}
function* steps() {
	count++;
	yield count;
}
const arrow = async () => {
	count++;
};
export async function order(p: Promise<number>) {
	use(count, bump(), count);
	use(count, still(), count);
	use(count, steps(), count);
	use(count, arrow(), count);
	use(count, await p, count);
	use(table_.n, await bump(), table_.n);
	const sum = count + (await bump()) + count;
	const list = [count, await bump(), ...table_.list, count];
	const held = { a: count, b: await still(), c: table_.n };
	table_.list[count] = await bump();
	table_.n += await bump();
	const text = `${count}${await bump()}${table_.n}`;
	const picked = (await p) > 1 && count > (await bump()) ? count : await still();
	const chain = (await Promise.resolve(table_ as typeof table_ | undefined))?.list[await still()];
	return [sum, list.size(), held.a, text, picked, chain];
}
export function* sent(): Generator<number, number, number> {
	use(count, yield 1, count);
	use(count, yield* sent(), count);
	const list = [count, yield 2, count, yield* sent()];
	table_.list[yield 3] = yield 4;
	table_.n += yield 5;
	return count + (yield 6) + count + list.size();
}
