// A tuple spread into an object: its places are read from the new table as from the tuple.
const pick = <T>(value: T) => value;
const pair = pick<[number, string]>([10, "ten"]);
const key = pick<0 | 1>(1);
const alone = { ...pair };
print("alone", alone[0], alone[1], alone[key]);
const named = { ...pair, name: "a" };
print("named", named[0], named[1], named.name);
const { 0: first } = { ...pair };
print("first", first);
const fixed = { ...pick<readonly [number, string]>([10, "ten"]) };
print("readonly", fixed[0], fixed[1]);
const open = { ...pick<[number, ...string[]]>([1, "a", "b"]) };
print("open", open[0], open[1], open[2]);
export function bound<T extends [number, string]>(value: T) {
	const copy = { ...value };
	print("bound", copy[0], copy[1]);
}
bound(pair);
export const args = (...given: Parameters<(a: number, b: string) => void>) => {
	const copy = { ...given };
	print("parameters", copy[0], copy[1]);
};
args(10, "ten");
