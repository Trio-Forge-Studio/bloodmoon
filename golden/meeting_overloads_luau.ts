// What the first signature gives decides the Luau: no other error tells when another is taken.
export {};

interface Counts {
	pick(value: unknown): number;
	pair(value: unknown): LuaTuple<[number, string]>;
	list(value: unknown): number[];
	run(value: unknown): number;
}
interface Texts {
	pick(value: unknown): string;
	pair(value: unknown): [number, string];
	list(value: unknown): Set<number>;
	run(value: unknown): string;
}
declare const both: Counts & Texts;
declare const turned: Texts & Counts;

print(both.pick(1) + both.pick(2), turned.pick(1) + turned.pick(2));
print(both.pick(1) ? "yes" : "no", turned.pick(1) ? "yes" : "no");
const [count, text] = both.pair(1);
const [other, more] = turned.pair(1);
print(count, text, other, more);
print(both.pair(1), turned.pair(1));
print(both.list(1).size(), turned.list(1).size());
for (const x of both.list(1)) print(x);
for (const x of turned.list(1)) print(x);

// The same for functions and call signatures.
declare const call: { (value: unknown): number } & { (value: unknown): string };
print(call(1) + call(2), call(1) ? "yes" : "no");
interface Base {
	(value: unknown): string;
}
interface Own extends Base {
	(value: unknown): number;
}
declare const own: Own;
print(own(1) + own(2), own(1) ? "yes" : "no");
