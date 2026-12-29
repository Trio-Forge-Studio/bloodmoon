// A list keeps its first value at 1 in Luau. A type that names the places as fields reads them from 0.
const pick = <T>(value: T) => value;
const pair = pick<[number, string]>([10, "ten"]);
print("list", pair[0], pair[1]);
const plain: { 0: number; 1: string } = pair;
print("variable", plain[0], plain[1]);
const wants = (value: { 0: number; 1: string }) => `${value[0]} ${value[1]}`;
print("argument", wants(pair));
const by: { [place: number]: number } = pick<number[]>([10, 20]);
print("index", by[0], by[1]);
const { 0: first, 1: second } = pair;
print("pattern", first, second);
const back = plain as [number, string];
print("back", back[0], back[1]);
export {};
