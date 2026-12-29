interface List<T> {
	map<U>(this: List<defined>, callback: (value: T, index: number) => U): Array<U>;
}
interface Table {
	[key: string | number]: number;
}
interface Named {
	[key: string]: string;
}
declare const branded: List<number> & { x: 1 };
declare const several: LuaTuple<Array<number>>;
declare const table: Table;
declare const named: Named;
export {};

print(branded.map((v) => `v${v}`), several.map((v) => v > 1));
print(table[1], table.a, table["b"], named[1], named.a);
table[2] = table.c;
