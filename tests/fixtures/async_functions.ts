declare function get(n: number): Promise<number>;
declare function use(...xs: Array<unknown>): number;
declare const maybe: Promise<string> | undefined;

// Declarations, which are variables once wrapped.
export async function first(n: number) {
	const x = await get(n);
	return x + 1;
}
async function nothing() {}
async function typed(a: string, b = 1, ...rest: Array<number>): Promise<string> {
	return `${a}${b}${rest.size()}`;
}
async function again(n: number): Promise<void> {
	if (n > 0) await again(n - 1);
}
{
	early();
	async function early() {
		await get(1);
	}
}

// Expressions.
const arrow = async (x: string) => x;
const bare: (x: number) => Promise<number> = async x => x * 2;
const block = async () => {
	return await arrow("a");
};
const expr = async function (n: number) {
	return n;
};
const generic = async <T extends string>(x: T): Promise<T> => x;
const settled = async () => get(1);

// Methods.
const o = {
	async m(x: number) {
		return x;
	},
	f: async (x: number) => x,
	b: async function (y: number) {
		return y;
	},
	async ["c d"]() {},
	async: 1,
	n: 1,
};
const spread = {
	...{ a: 1 },
	async late() {
		return 1;
	},
};
interface Loader {
	load(id: string): Promise<number>;
	save: (id: string) => Promise<void>;
}
const loader: Loader = {
	async load(id) {
		return id.size();
	},
	save: async id => {
		print(id);
	},
};

// `await` where an expression may stand, in order.
async function positions(p: Promise<{ a: number; list: Array<string>; f: (n: number) => string }>) {
	let i = 0;
	print(await get(1), i++, await get(i));
	print([await get(1), await get(2)], { a: await get(3), b: i++ });
	const sum = 1 + (await get(2)) * (await get(3));
	const text = `${await get(1)} and ${i++}`;
	const member = (await p).a;
	const element = (await p).list[await get(0)];
	(await p).list.push("a");
	const called = (await p).f(await get(1));
	const picked = (await get(1)) > 1 ? await get(2) : await get(3);
	const both = (await get(1)) > 1 && (await get(2)) > 2;
	const other = (await maybe) ?? "none";
	if (await get(1)) print("some");
	while ((await get(1)) > 1) i++;
	for (const x of [await get(1)]) print(x);
	for (let j = 0; j < (await get(3)); j++) await get(j);
	switch (await get(1)) {
		case await get(2):
			print("two");
			break;
	}
	i = await get(1);
	i += await get(1);
	const { a, list } = await p;
	await (await get(1));
	await get(1), await get(2);
	use(use(await get(1)), ...[await get(2)]);
	print(sum, text, member, element, called, picked, both, other, a, list);
	return await p;
}

// Contexts reach through the promise.
async function contextual(): Promise<{ kind: "a" | "b"; f: (n: number) => number }> {
	return { kind: "a", f: n => n + 1 };
}
const nested = async () => async () => 1;
const outer = async () => {
	const inner = () => 1;
	return inner();
};
print(nothing, typed, bare, block, expr, generic, settled, o, spread, loader, positions, contextual, nested, outer, Promise);
