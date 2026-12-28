// A spread list of what `pairs` and `string.gmatch` give. In Luau that of `pairs` stops with an error.
const tell = (name: string, f: () => unknown) => {
	const [ok, value] = pcall(f);
	print(name, ok ? value : "stops");
};
const ages = new Map([["ada", 36]]);

tell("pairs", () => [...pairs(ages)]);
tell("gmatch", () => [...string.gmatch("ab", "%a")]);
tell("a loop", () => {
	const all = new Array<[string, number]>();
	for (const pair of pairs(ages)) all.push(pair);
	return all;
});
export {};
