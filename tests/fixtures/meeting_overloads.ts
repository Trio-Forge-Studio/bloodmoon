// The order in which the signatures of a call are tried: those of one symbol come with the
// declaration written last first, those of different symbols as they stand.
export {};

interface Upper {
	on<A extends Array<unknown> = Array<unknown>>(name: string, callback: (who: Instance, ...args: A) => void): void;
	pick(value: unknown): number;
}
interface Lower {
	on<A extends Array<unknown> = Array<unknown>>(name: string, callback: (...args: A) => void): void;
	pick(value: unknown): string;
}
declare const both: Upper & Lower;
declare const turned: Lower & Upper;

both.on<[string]>("a", (who, id) => {
	print(who.Name, id.size());
});
both.on<[string]>("a", (who) => {
	print(who.Name);
});
both.on<[string, number]>("b", (who, text, count) => {
	print(who.Name, text.size(), count + 1);
});
both.on("c", (who, more) => {
	print(who.Name, more);
});
turned.on<[string]>("d", (id) => {
	print(id.size());
});
turned.on<[string, number]>("e", (text, count) => {
	print(text.size(), count + 1);
});

// Both take the call, and what the first gives decides the Luau.
const counted = both.pick(1);
print(counted + 1);
const texted = turned.pick(1);
print(`${texted.size()}`);

// Functions and signatures that have no name of their own.
declare const functions: ((value: unknown) => number) & ((value: unknown) => string);
print(functions(1) + 1);
declare const members: { (value: unknown): number } & { (value: unknown): string };
print(members(1) + 1);
declare const makers: (new (value: unknown) => { left: number }) & (new (value: unknown) => { right: number });
print(new makers(1).left);

// What an interface has itself comes before what it extends.
interface Base {
	(value: unknown): string;
}
interface Own extends Base {
	(value: unknown): number;
}
declare const own: Own;
print(own(1) + 1);

// One interface written twice: the second first.
interface Twice {
	(value: unknown): string;
	pick(value: unknown): string;
}
interface Twice {
	(value: unknown): number;
	pick(value: unknown): number;
}
declare const twice: Twice;
print(twice(1) + 1, twice.pick(1) + 1);

// A literal goes to the front, past what other symbols have.
interface Plain {
	get(name: string): string;
}
interface Special {
	get(name: "one"): number;
}
declare const special: Plain & Special;
print(special.get("one") + 1, special.get("two").size());
