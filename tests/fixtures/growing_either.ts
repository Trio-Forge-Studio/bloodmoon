// A variable that begins as `[]` and is given a list of one kind or another.
declare const more: boolean;
declare function lists(): Array<number> | Array<string>;
declare function again(): boolean;
export function once() {
	let list = [];
	list = more ? [1] : ["a"];
	print(list[0] + "x");
	return list;
}
export function each() {
	let list = [];
	while (again()) {
		list = lists();
		if (list[0]) print(`first ${list[0]}`);
	}
}
export function pair() {
	let list = [];
	list = more ? ([1, "a"] as [number, string]) : [true];
	for (const item of list) print(item);
	return list.size();
}
