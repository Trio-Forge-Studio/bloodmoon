declare const tuple: LuaTuple<[number, string]>;
declare const maybe: LuaTuple<[number]> | undefined;
declare const plain: [number, string];
declare const cond: boolean;
declare const either: LuaTuple<[number]> | LuaTuple<[string]>;
declare const anything: any;
declare const obj: { tuple: LuaTuple<[number]>; get: () => LuaTuple<[number]>; inner?: { get: () => LuaTuple<[number]>; tuple: LuaTuple<[number]> } };
declare const event: RBXScriptSignal<(player: Player) => void>;
declare const crossed: LuaTuple<[number]> & { extra: number };
type Pair = LuaTuple<[number, number]>;
type Box<T extends Array<unknown>> = LuaTuple<T>;
interface Row extends LuaTuple<[number]> {}
declare const pair: Pair;
declare const box: Box<[number]>;
declare const row: Row;
declare function get(): LuaTuple<[number, string]>;
declare function many<T extends Array<unknown>>(...args: T): LuaTuple<T>;
declare function same<T>(value: T): T;

export function tests() {
	if (tuple[0]) {
	}
	if (get()[0]) {
	}
	if ((get()[0])) {
	}
	if (!get()[0]) {
	}
	if (!!tuple[0]) {
	}
	if (get()[0]) {
	}
	if (plain) {
	}
	if (maybe) {
	}
	if (either) {
	}
	if (anything) {
	}
	if (crossed) {
	}
	if (pair) {
	}
	if (box) {
	}
	if (row) {
	}
	while (event.Wait()[0]) {
	}
	do {
	} while (event.Wait()[0]);
	for (let i = 0; get()[0]; i++) {
	}
	for (;;) {
		break;
	}
	const a = get()[0] ? 1 : 2;
	const b = cond ? get() : 1;
	return [a, b];
}

export function logic() {
	const a = get()[0] && cond;
	const b = cond && get()[0];
	const [c] = get()[0] || get()[0];
	const d = maybe ?? get()[0];
	const [e] = get()[0] ?? 1;
	if (cond && get()[0]) {
	}
	if (get()[0] || (get()[0] && cond)) {
	}
	return [a, b, c, d, e];
}

export function equality() {
	return [
		get()[0] === undefined,
		undefined === get()[0],
		get()[0] !== tuple[0],
		get()[0] == undefined,
		get()[0] != undefined,
		get() < 5,
		get() + 1,
		get()[0] === 1,
		tuple[0] === plain,
		maybe === undefined,
	];
}

export function candidates() {
	let copy: LuaTuple<[number, string]>;
	if (obj.tuple[0]) {
	}
	if (obj["tuple"][0]) {
	}
	if (obj.get()[0]) {
	}
	if (obj?.get()[0]) {
	}
	if (obj.inner?.get()) {
	}
	if (obj.inner!.get()[0]) {
	}
	if (obj.inner?.tuple) {
	}
	if (tuple![0]) {
	}
	if ((tuple as LuaTuple<[number, string]>)[0]) {
	}
	if ((<LuaTuple<[number, string]>>tuple)[0]) {
	}
	if ((tuple satisfies LuaTuple<[number, string]>)[0]) {
	}
	if (((copy = get())[0])) {
	}
	if ((cond ? get() : get())[0]) {
	}
	if (((cond, get())[0])) {
	}
	if (many(1, 2)[0]) {
	}
	if (same(tuple)[0]) {
	}
	if (((get() as unknown) as LuaTuple<[number]>)[0]) {
	}
	if (undefined) {
	}
	return copy;
}

export function declared() {
	const [a] = get();
	const [b]: LuaTuple<[number, string]> = get();
	let [c] = get(),
		[d] = tuple;
	const [e] = get();
	const { size } = get();
	const f = get()[0];
	let g: [number, string];
	[g] = get();
	let h: LuaTuple<[number, string]>;
	h = get();
	[c] = get();
	obj.tuple = event.Wait();
	const [i] = (get());
	const [j]: (LuaTuple<[number, string]>) = get();
	const [k] = cond ? get() : get();
	const l = maybe;
	const [m] = maybe!;
	const [n] = many(1);
	const [o] = obj?.get();
	const p = obj.inner?.get();
	const [q] = event.Wait();
	const r = pair;
	let s: number | LuaTuple<[number, string]>;
	[s] = get();
	let [t]: unknown = get();
	[t] = get();
	let v: any;
	[v] = get();
	let w;
	[w] = get();
	print(([g] = get()));
	const [x] = ([g] = get());
	const y = () => get();
	return [a, b, c, d, e, size, f, g, h, i, j, k, l, m, n, o, p, q, r, s, t, v, w, x, y];
}
const [top] = get();
export let [shown] = get();
export { top };

declare const words: IterableFunction<LuaTuple<[string, number]>>;
declare const single: IterableFunction<string>;
declare const maybeWords: IterableFunction<LuaTuple<[string]>> | undefined;
declare const twoWords: IterableFunction<LuaTuple<[string]>> | IterableFunction<LuaTuple<[number]>>;
declare const brandedWords: IterableFunction<LuaTuple<[string]>> & { extra: number };
interface World extends IterableFunction<LuaTuple<[string]>> {}
interface Query<T> extends IterableFunction<LuaTuple<[T]>> {}
interface Rows<T> extends IterableFunction<T> {}
declare const world: World;
declare const query: Query<string>;
declare const rows: Rows<LuaTuple<[string]>>;
declare const lists: Array<LuaTuple<[string]>>;

export function loops() {
	let x;
	let y: LuaTuple<[string, number]>;
	for (const [w] of words) {
	}
	for (const [w] of words) {
	}
	for (let [w] of words) {
	}
	for ([x] of words) {
	}
	for ([y] of words) {
	}
	for ([x] of words) {
	}
	for (obj.tuple of words) {
	}
	for (const [w] of "a b".gmatch("%S+")) {
	}
	for (const [w] of pairs({ a: 1 })) {
	}
	for (const w of single) {
	}
	for (const w of maybeWords) {
	}
	for (const [w] of maybeWords!) {
	}
	for (const w of twoWords) {
	}
	for (const w of brandedWords) {
	}
	for (const w of world) {
	}
	for (const w of query) {
	}
	for (const [w] of rows) {
	}
	for (const w of lists) {
	}
	for (const w of get()[0]) {
	}
	for (const w of (get()[0])) {
	}
	for (const w of tuple[0]) {
	}
	for (const w of plain) {
	}
	for (const w of many(1, 2)[0]) {
	}
}

export function generic<T extends LuaTuple<[number]>, U extends Array<string>, V extends IterableFunction<LuaTuple<[number]>>, W>(t: T, u: LuaTuple<U>, v: V, w: W, x: T | undefined) {
	if (t[0]) {
	}
	if (u[0]) {
	}
	if (w) {
	}
	if (x) {
	}
	for (const [i] of v) {
	}
	for (const i of t[0]) {
	}
	const [a] = t;
	const [b] = u;
	return [a, b];
}

export function narrowed(value: LuaTuple<[number]> | string) {
	if (typeIs(value, "string")) {
		if (value) {
		}
	} else {
		if (value[0]) {
		}
	}
}

export async function waits(promise: Promise<LuaTuple<[number]>>, done: Promise<number>) {
	if ((await promise)[0]) {
	}
	if (done.await()[0]) {
	}
	const [a] = await promise;
	const [b] = done.await();
	return [a, b];
}

export function* yields(): Generator<number, void, LuaTuple<[number]>> {
	if ((yield 1)[0]) {
	}
	const [a] = yield 2;
	print(a);
}

export function dead() {
	return 0;
	const [a] = get();
	if (get()[0]) {
	}
}

export class Holder {
	field = get();
	method(value = get()) {
		return this.field[0] || value[0];
	}
}
