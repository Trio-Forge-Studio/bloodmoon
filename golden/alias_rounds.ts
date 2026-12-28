// Arrays, tuples, sets and maps of an alias that hold themselves: what is read from the inner ones is known as well.
type Nested<T> = T extends number ? Nested<T>[] : T;
type Steps<T> = T extends 2 ? ["p", Steps<T>?] : ["o", Steps<2>];
type Pair<T, U> = U extends 2 ? [T, Pair<T, U>?] : T;
type Group<T> = T extends 2 ? Set<Group<T>> : T;
type Named<T> = T extends 2 ? Map<string, Named<T>> : T;
type Meta<T> = [T] extends [{ p?: [infer V] }] ? ["p", Meta<V>?] : undefined extends T ? ["o", Meta<NonNullable<T>>?] : ["b"];

const nested: Nested<number> = [[], [[], []], [[[]]]];
print(nested.size(), nested[1].size(), nested[2][0].size(), nested[2][0][0].size());
for (const inner of nested[1]) print(inner.size(), inner.isEmpty());

function depth(list: Nested<number>): number {
	let deepest = 0;
	for (const inner of list) deepest = math.max(deepest, depth(inner));
	return deepest + 1;
}
print(depth(nested), nested.map(depth).join(" "));

const steps: Steps<1> = ["o", ["p", ["p"]]];
const [first, [second, rest]] = steps;
print(first, second, rest?.[0], rest?.[1]?.[0], steps[1][1]?.size());

let pair: Pair<string, 2> | undefined = ["a", ["b", ["c"]]];
while (pair) {
	print(pair[0], pair.size());
	pair = pair[1];
}

const empty: Group<2> = new Set();
const group: Group<2> = new Set([empty, new Set([empty])]);
let members = 0;
group.forEach((inner) => (members += inner.size()));
print(group.size(), members, group.has(empty));

const named: Named<2> = new Map([["a", new Map([["b", new Map()]])]]);
print(named.get("a")?.get("b")?.size(), named.get("a")?.has("c"));

function tag<T>(meta?: Meta<T>) {
	const kind = meta?.[0];
	const under = meta?.[1];
	return `${kind} ${under !== undefined}`;
}
print(tag<string>(["b"]), tag<string | undefined>(["o", ["b"]]), tag());
