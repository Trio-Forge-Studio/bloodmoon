type If<T> = T extends string ? T : number;
type Text<T> = T extends string ? T : never;
type Lists<T> = T extends unknown[] ? { all: T } : never;
type Named<T, K extends keyof T> = T[K] extends string ? T[K] : never;
function text<T>(value: Text<T>) {
	print(value.size(), value.sub(1, 2), `${value}!`, value + "?");
	for (const letter of value) print(letter);
	return value ? "full" : "empty";
}
function both<T>(value: If<T>) {
	return value ? 1 : 2;
}
function count<T>(value: Lists<T>) {
	let n = 0;
	for (const _ of value.all) n += 1;
	return n + value.all.size() + (value.all[0] ? 1 : 0);
}
function named<T, K extends keyof T>(from: T, key: K, value: Named<T, K>) {
	return value.upper();
}
print(text<"abc">("abc"), text<"">(""), both<"a">("a"), both<number>(0), count<number[]>({ all: [1, 2] }));
export {};
