// rules: roblox-ts/size-method
// fixes differ: the plugin's forget the parentheses around the object and a `?.`, and write a call where none can stand
declare const list: Array<number>;
declare const map: Map<string, number>;
declare const anything: any;
declare const maybeList: Array<number> | undefined;
declare const maybeMap: Map<string, number> | undefined;
declare const inner: { list: Array<number> } | undefined;

export async function broken(later: Promise<Array<number>>) {
	const a = anything as Array<number>.size();
	const b = list satisfies Array<number>.size();
	const c = await later.size();
	map.size()!();
	(map.size() as () => number)();
	(map.size())();
	(map.size()!)();
	list.size() = 0;
	list.size()++;
	[list.size()] = [1];
	const d = maybeList ?? list.size();
	const e = maybeList.size();
	const f = maybeMap?.size;
	const g = inner?.list.size();
	return [a, b, c, d, e, f, g];
}
