// Lists spread into arguments, optional and rest items, and what `pcall` gives.
declare const list: number[];
declare const opt: [number, string?, ...boolean[]];
declare const lead: [...string[], number];
declare function rest(...v: [string, ...number[]]): void;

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
