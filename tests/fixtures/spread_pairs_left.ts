// `pairs` gives `next` and what it goes over. Kept in a variable, in parentheses or in a `?:`, only `next` is left of them.
const tell = (name: string, f: () => unknown) => {
	const [ok, value] = pcall(f);
	print(name, ok ? value : "stops");
};
const ages = new Map([["ada", 36]]);
const none = new Map<string, number>();

tell("kept", () => {
	const each = pairs(ages);
	return [...each];
});
tell("kept, in a loop", () => {
	const each = pairs(ages);
	let sum = 0;
	for (const [, age] of each) sum += age;
	return sum;
});
tell("in parentheses", () => [...(pairs(ages))]);
tell("in parentheses, in a loop", () => {
	let sum = 0;
	for (const [, age] of (pairs(ages))) sum += age;
	return sum;
});
tell("one of two", () => {
	let sum = 0;
	for (const [, age] of ages.has("ada") ? pairs(ages) : pairs(none)) sum += age;
	return sum;
});
export {};
