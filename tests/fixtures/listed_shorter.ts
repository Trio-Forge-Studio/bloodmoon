// What is made from the type of a list, and has a member left that only a list has, holds a list, whatever else is left out.
// Its first element is at 0.
const list = [7, 9, 11];
const pair: [number, string] = [4, "b"];
let at = 1;

const joinless: Omit<number[], "join"> = list;
const sizeless: Omit<ReadonlyArray<number>, "size" | "map"> = list;
const few: Pick<number[], number | "isEmpty"> = list;
const pushing: Pick<number[], number | "push"> = list;
const fromPair: Omit<[number, string], "join" | "size"> = pair;
type Without<T, K> = { [P in keyof T as P extends K ? never : P]: T[P] };
const without: Without<number[], "join"> = list;
const twice: Omit<Omit<number[], "join">, "size"> = list;
const frozen: Readonly<Omit<number[], "join">> = list;
print(joinless[0], joinless[at], sizeless[0], few[0], few[at], pushing[at], fromPair[0], fromPair[1]);
print(without[at], twice[at], frozen[at]);

// What holds one, or is built on one.
interface Built extends Omit<number[], "join"> {
	kind?: string;
}
interface Combo extends Omit<number[], "size">, Pick<number[], "size"> {}
const built: Built = list;
const combo: Combo = list;
const both: Omit<number[], "join"> & { kind?: string } = list;
print(built[at], combo[at], combo.size(), both[at], both["kind"]);
function any(of: Omit<number[], "join"> | number[] | undefined) {
	return of?.[at];
}
function bounded<T extends Omit<number[], "join">>(of: T) {
	return of[0];
}
function open<T extends number[]>(of: Omit<T, "join">, less: Pick<T, number | "size" | "map">) {
	return [of[0], less[at]];
}
print(any(list), any(joinless), bounded(list), open(list, list).join(","));

// Written, taken apart, copied.
joinless[at] = 20;
few[0] += 1;
at++;
pushing[at]++;
const { 0: first, [at]: last } = joinless;
print(list[0], list[1], list[2], first, last);
const copied: Omit<number[], "join"> = { ...joinless };
print(copied[0]);
const { kind, ...rest } = built;
print(kind, rest[at]);

// These have numbers for keys and are no lists.
type Names = { [n: number]: string; size: number; name?: string };
const named: Omit<Names, "name"> = { 0: "zero", 1: "one", size: 2 };
const only: Pick<Names, number> = { 0: "zero", 1: "one" };
const record: Pick<Record<number, string>, number> = { 1: "one" };
print(named[0], named[1], only[0], only[1], record[1]);

// Nothing that only a list has is left in these: an object fits as well, and is what they are read as.
const held: Record<number, number> = { 0: 5, 3: 1 };
const bare: Pick<number[], number> = held;
const loose: Partial<Pick<number[], number | "join">> = held;
const sized: Pick<number[], number | "size"> = { 3: 2, size: () => 1 };
print(bare[0], bare[3], loose[3], sized[3]);
export {};
