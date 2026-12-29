// Lists spread into tuples and arguments, optional and rest items, and what `pcall` gives.
declare const list: number[];
declare const opt: [number, string?, ...boolean[]];
declare const lead: [...string[], number];
declare function rest(...v: [string, ...number[]]): void;

export function after() {
	return $tuple("a", ...list);
}
export function only() {
	return $tuple(...list);
}
export function ofSet() {
	return $tuple("a", ...new Set([1]));
}
export function around<A extends unknown[]>(...args: A) {
	return $tuple(true, ...args);
}
export const [h, ...i] = after();
export const [ok, n, s] = around(1, "a");
export const [o1, o2, ...o3] = opt;
export const [q = 1, w = "d"] = opt;
export const [l1, ...l2] = lead;
rest("a", ...list);

type Row = [number, number];
interface Named extends Row {}
declare function take(v: Named): void;
take([1, 2]);
export const named: Named = [1, 2];

declare function read(): LuaTuple<[] | Row>;
declare function readAt(x: number): LuaTuple<[] | Row>;
function forward<T extends unknown[]>(fn: () => LuaTuple<T>): LuaTuple<T> {
	return fn();
}
print(select("#", ...pcall(read)));
print(select("#", ...pcall(readAt, 7)));
print(...forward(read));
export const [good, ...others] = pcall(read);
export const each = (() => $tuple(1 as number | undefined, undefined)) as IterableFunction<
	LuaTuple<[number, number?]>
>;

let index = 1;
function later(fn?: () => LuaTuple<Row>) {
	return fn?.()![index++];
}
function first(fn?: () => LuaTuple<Row>) {
	return fn?.()[0];
}
function inner(o?: { f(): LuaTuple<Row> }) {
	return o?.f()[index];
}
print(later(), first(), inner());
