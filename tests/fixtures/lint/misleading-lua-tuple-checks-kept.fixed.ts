// rules: roblox-ts/misleading-lua-tuple-checks
// fixes differ: who reads the variable gets another value from the plugin's, and an error where it needs the whole
declare function get(): LuaTuple<[boolean, string]>;
declare function whole(tuple: LuaTuple<[boolean, string]>): void;
declare const words: IterableFunction<LuaTuple<[string, number]>>;

export function kept(): LuaTuple<[boolean, string]> {
	const [a] = get();
	if (a[0]) print(a[1]);
	const [b] = get();
	whole(b);
	const [c] = get();
	print(c);
	let [d] = get();
	[d] = get();
	let [e]: unknown = get();
	[e] = get();
	let f: boolean | LuaTuple<[boolean, string]>;
	[f] = get();
	let g;
	[g] = get();
	const [h] = get();
	if (h[0]) print(h[1]);
	const [i] = get();
	const j = { i };
	const [k] = get();
	const l: string = k[0] && "a";
	for (const [m] of words) {
		print(m[0]);
	}
	let n;
	for ([n] of words) {
	}
	const [o] = get();
	type P = typeof o;
	const [q] = get() as P;
	print(d, e, f, g, j, l, n);
	const [r] = get();
	return r;
}
export const [top] = get();
const [shown] = get();
export { shown };

export function taken() {
	const [a] = get();
	if (a[0]) {
	}
	const [b] = get();
	if (!b[0] || b[0] === undefined) return 1;
	const [c] = get();
	while (c[0] && b[0]) {
	}
	const [d] = get();
	const e = d[0] ? 1 : 2;
	for (const [f] of words) {
		if (f[0]) return e;
	}
	const [g] = get();
	let h: boolean;
	[h] = get();
	return h;
}
