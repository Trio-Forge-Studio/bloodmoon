// Types that are no `number[]` by name, but have all that a list has. Their first element is at 0, as that of any list.
const list = [1, 2, 3];
const pair: [number, string] = [4, "b"];
let at = 1;

const omitted: Omit<number[], "push"> = list;
const fromPair: Omit<[number, string], "push"> = pair;
const picked: Pick<number[], keyof number[]> = list;
const pickedReadonly: Pick<ReadonlyArray<number>, keyof ReadonlyArray<number>> = list;
type Kept<T> = { [K in keyof T as K extends "push" ? never : K]: T[K] };
const kept: Kept<number[]> = list;
const keptReadonly: Kept<ReadonlyArray<number>> = list;
const same: { [K in keyof number[]]: number[][K] } = list;
const frozen: Readonly<Omit<number[], "push">> = list;
print(omitted[0], omitted[at], fromPair[0], fromPair[1], picked[at], pickedReadonly[at]);
print(kept[at], keptReadonly[at], same[at], frozen[at], omitted.size());

// What holds one, or is built on one.
interface Built extends Omit<number[], "push"> {
	kind?: string;
}
interface Twice extends Built {
	more?: string;
}
const built: Built = list;
const twice: Twice = list;
const both: Omit<number[], "push"> & { kind?: string } = list;
function maybe(of?: Omit<number[], "push">, other?: Built | string[]) {
	return [of?.[at], other?.[0]];
}
function bounded<T extends Omit<number[], "push">>(of: T) {
	return of[of.size() - 1];
}
print(built[at], twice[at], both[at], maybe(list, ["a"])[1], maybe(list)[0], bounded(list));

// Written, taken apart, gone through.
omitted[at] = 20;
omitted[0] += 9;
at++;
omitted[at]++;
const { 0: first, [at]: last } = omitted;
print(list[0], list[1], list[2], first, last);
for (const n of omitted) print(n);
for (const n of built) print(n);
for (let i = 0; i < omitted.size(); i++) print(i, omitted[i]);
omitted.forEach((n, i) => print(i, n, omitted[i]));
print(built.map((n, i) => n + i + built[i]).join(", "));
print([...omitted, ...kept].size());

// These have numbers for keys and are no lists.
const named: Record<number, string> = { 0: "zero", 1: "one" };
const some: Omit<{ [n: number]: string; size: number; name?: string }, "name"> = { 0: "zero", 1: "one", size: 2 };
print(named[0], named[1], some[0], some[1]);
export {};
