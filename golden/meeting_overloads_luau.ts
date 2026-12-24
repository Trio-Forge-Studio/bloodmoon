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

// And for what `new` makes.
interface MakesCount {
	new (value: unknown): { left: number };
}
interface MakesText {
	new (value: unknown): { left: string };
}
declare const makers: MakesCount & MakesText;
declare const makers_turned: MakesText & MakesCount;
print(new makers(1).left + new makers(2).left, new makers_turned(1).left + new makers_turned(2).left);
interface OwnMaker extends MakesText {
	new (value: unknown): { left: number };
}
declare const own_maker: OwnMaker;
print(new own_maker(1).left ? "yes" : "no", new own_maker(1).left + 1);
declare class Left {
	constructor(value: unknown);
	left: number;
}
declare class Right {
	constructor(value: unknown);
	left: string;
}
declare const classes: typeof Left & typeof Right;
print(new classes(1).left + new classes(2).left);

// Two that an interface extends come in the order they are written.
interface Counted {
	(value: unknown): number;
}
interface Inherits extends Counted, Base {}
interface Inherits_turned extends Base, Counted {}
declare const inherits: Inherits;
declare const inherits_turned: Inherits_turned;
print(inherits(1) + inherits(2), inherits_turned(1) + inherits_turned(2));

// One interface written twice: the signatures written last come first.
interface Twice {
	(value: unknown): string;
	new (value: unknown): { left: string };
	pick(value: unknown): string;
}
interface Twice {
	(value: unknown): number;
	new (value: unknown): { left: number };
	pick(value: unknown): number;
}
declare const twice: Twice;
print(twice(1) + twice(2), new twice(1).left + new twice(2).left, twice.pick(1) + twice.pick(2));
