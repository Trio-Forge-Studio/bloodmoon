// rules: @typescript-eslint/no-array-delete
declare const list: number[];
declare const frozen: readonly number[];
declare const pair: [number, number?];
declare const record: Record<string, number>;
declare const map: { [key: number]: string; a?: number };
declare const either: number[] | string[];
declare const mixed: number[] | Record<number, string>;
declare const maybe: number[] | undefined;
declare const branded: number[] & { brand?: true };
declare const nested: { list: number[]; lists: number[][]; tuple: [a?: number] };
declare const both: (number[] & { a: 1 }) | (string[] & { a: 2 });
declare const loose: any;
declare const lost: Missing[];
declare const missing: Missing;
declare const i: number;
declare function get(): number[];
interface Own extends Array<number> { own?: true }
declare const own: Own;
type Alias = Array<string>;
declare const alias: Alias;
delete list[0];
delete list[i];
delete list[i + 1], delete list[2];
delete (list[0]);
delete (list)[0];
delete ((list)[0]);
delete list["length"];
delete list.length;
delete frozen[0];
delete pair[1];
delete record["a"];
delete record.a;
delete map[0];
delete map.a;
delete either[0];
delete mixed[0];
delete maybe[0];
delete maybe![0];
delete maybe?.[0];
delete (maybe?.[0]);
delete nested?.list[0];
delete (nested?.list)[0];
delete branded[0];
delete branded.brand;
delete nested.list[0];
delete nested.lists[0];
delete nested.lists[0][0];
delete nested.tuple[0];
delete both[0];
delete loose[0];
delete loose.list[0];
delete lost[0];
delete missing[0];
delete own[0];
delete own.own;
delete alias[0];
delete get()[0];
delete [1, 2, 3][0];
delete (record as unknown as number[])[0];
delete /* one */ list[/* two */ 0]; // three
delete list[(i, 0)];
delete list;
delete list[0]!;
const done = delete list[0] && !delete list[1];
function f<T extends number[], U extends number[] | string[], V, W extends V[], X extends Record<string, number>>(t: T, u: U, v: V[], w: W, x: X, y: T & { a: 1 }, z: T | number[]) {
	delete t[0];
	delete u[0];
	delete v[0];
	delete w[0];
	delete x["a"];
	delete y[0];
	delete z[0];
	return () => delete t[1];
}
function g(...rest: number[]) {
	delete rest[0];
	if (true) delete rest[1];
	for (const one of [rest]) delete one[0];
}
class K {
	private list = new Array<number>();
	private set = new Set<number>();
	m() {
		delete this.list[0];
		delete this["list"][0];
	}
}
export { done, f, g, K };
