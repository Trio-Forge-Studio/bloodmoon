// `in` asks a list for its place as it stands in Luau, where the first is 1.
const pick = <T>(value: T) => value;
const pair = pick<[number, string]>([10, "ten"]);
print("tuple", 0 in pair, 1 in pair, 2 in pair);
print("text", "0" in pair, "1" in pair);
const list = pick<number[]>([10, 20]);
print("list", 0 in list, 1 in list, 2 in list);
const at = pick<number>(0);
print("value", at in list);
export {};
