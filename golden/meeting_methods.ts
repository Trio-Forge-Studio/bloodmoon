// A method of Roblox's is one that nothing can replace, unless another type has it as well.
export {};

interface Own {
	FindFirstChild(name: number): string;
	Own(name: string): string;
}
declare const met: Instance & Own;
declare const chained: (Instance & Own) | undefined;
declare const plain: Instance;
declare function next_name(): string;
let held = "a";

print(met["FindFirstChild"]("x"), plain["FindFirstChild"]("x"));
print(met["Destroy"](), met["Own"]("x"));
print(chained?.["FindFirstChild"]("x"), chained?.["Destroy"]());

// What the arguments do can change it, or not.
print(met.FindFirstChild((held = next_name())));
print(plain.FindFirstChild((held = next_name())));
print(met.Destroy(), met.Own((held = next_name())));
print(held);

// Several of Roblox's meet one of our own, which has several signatures.
interface Tests {
	IsA(name: number | string): LuaTuple<[number, string]>;
	IsA<T>(name: T, then: (value: number) => number): { made: T };
	FindFirstChild(name: string): number;
}
declare const many: (Tool & Humanoid & Tests) | undefined;
declare const tested: Instance & Tests;
let count = 0;
const found = many?.FindFirstChild(`${count++}`);
print(found, tested.IsA(count++, (value) => value + count));
const alone: Tool & Humanoid = many!;
print(alone.FindFirstChild(`${count++}`), alone["FindFirstChild"]("x"), alone.GetTags());

// A macro goes by the first type that has the member.
interface Finds {
	find(text: string): number;
	size(): string;
}
declare const first: Finds & string;
declare const last: string & Finds;
print(first.find("x"), last.find("x"));
print(first.size(), last.size());
declare const list: number[] & { push(text: string): string; size(): string };
declare const listed: { push(text: string): string; size(): string } & number[];
print(list.push(1), listed.push("a"), list.size(), listed.size());
