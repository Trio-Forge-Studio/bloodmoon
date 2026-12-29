// `pairs` gives `next` and what it goes over, which only a `for` hands on: a list spread from it, and a loop into a variable of before.
const ages = new Map([["ada", 36]]);
const list = [7, 8];
print("alone:", [...pairs(ages)]);
print("among others:", [["zoe", 1] as const, ...pairs(ages), ["bob", 2] as const].size());
print("after another:", [...pairs(ages), ...pairs(ages)].size());
print("of a list:", [...pairs(list)]);
print("ipairs:", [...ipairs(list)]);
const count = (...all: unknown[]) => all.size();
print("as arguments:", count(...pairs(list)));
let pair: [string, number];
for (pair of pairs(ages)) print("into a variable:", pair[0], pair[1]);
// Any other that a call gives, but for one that can be called in several ways: which of them counts is not looked for.
print("a call:", [...string.gmatch("a1b2", "(%a)(%d)") as IterableFunction<LuaTuple<[string, string]>>]);
type Overloaded = ((at: number) => LuaTuple<[string]>) & IterableFunction<LuaTuple<[string, string]>>;
print("in several ways:", [...string.gmatch("ab", "(.)(.)") as Overloaded]);
// More values than a function of Luau has variables.
type Ten = [number, number, number, number, number, number, number, number, number, number];
type Hundred = [...Ten, ...Ten, ...Ten, ...Ten, ...Ten, ...Ten, ...Ten, ...Ten, ...Ten, ...Ten];
declare function wide(): IterableFunction<LuaTuple<[...Hundred, ...Hundred]>>;
print("many:", [...wide()].size());
// One that is no call may be a function of the program, which a `for` would give arguments.
let at = 0;
const counted = ((_?: unknown, before = 0) => $tuple(++at <= 2 ? at : undefined, before)) as IterableFunction<LuaTuple<[number | undefined, number]>>;
// Only JavaScript needs an iterator for it. Luau has no `Symbol`, and the key is taken as a string so that the line stays stock's.
if (Symbol) {
	const key = (Symbol as unknown as { iterator: string }).iterator;
	(counted as unknown as Record<string, () => unknown>)[key] = function* () {
		yield counted();
		yield counted();
	};
}
print("of the program:", [...counted]);
declare const steps: IterableFunction<LuaTuple<[at: number, name: string]>>;
print("given:", [...steps]);
let step: LuaTuple<[number, string]>;
for (step of steps) print("given, into a variable:", step[0], step[1]);
// The second value may be missing.
declare const partly: IterableFunction<LuaTuple<[number, string?]>>;
print("partly:", [...partly]);
export {};
