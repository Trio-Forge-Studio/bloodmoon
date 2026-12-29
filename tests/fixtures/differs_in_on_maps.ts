// `key in map` says whether the map has the key, since Luau keeps the entries of a map as the fields of its table. For JavaScript they are no
// properties, but the methods are.
const counts = new Map<string, number>([["apple", 2]]);
const seen = new Set<number>([3]);
const list = ["first"];

print("apple" in counts, counts.has("apple"));
print(3 in seen, seen.has(3));
print("pear" in counts, 4 in seen);
print("get" in counts, "push" in list);

const fruit = { apple: 2 } as { apple?: number; pear?: number };
print("apple" in fruit, "pear" in fruit);
