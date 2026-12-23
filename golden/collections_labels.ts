declare const map: Map<string, number>;
declare const labeled: IterableFunction<LuaTuple<[name: string, count: number]>>;
declare const words: IterableFunction<LuaTuple<[end: string, $size: number, last?: number]>>;
declare const open: IterableFunction<LuaTuple<[number, ...string[]]>>;
declare const named: IterableFunction<LuaTuple<[first: number, ...rest: string[]]>>;
declare const either: IterableFunction<LuaTuple<[a: number]> | LuaTuple<[b: string, c: string]>>;

export {};

for (const each of labeled) print(each);
for (const each of words) print(each[0], each[2]);
for (const [name, count] of labeled) print(name, count);
for (const each of open) print(each.size(), each[0]);
for (const each of named) print(each);
for (const [first, second] of named) print(first, second);
for (const [first, ...others] of named) print(first, others);
for (const [key, ...others] of map) print(key, others);
for (const [name, ...others] of labeled) print(name, others);
for (const each of either) print(each);

const taken: Array<[string, number]> = [];
let one: LuaTuple<[name: string, count: number]>;
for (one of labeled) taken.push([one[0], one[1]]);
print(taken, [...labeled], [...named]);

function all<T extends unknown[]>(from: IterableFunction<LuaTuple<[number, ...T]>>) {
	for (const each of from) print(each);
}
all<[string]>(labeled as never);
