// What `prefer-optional-chain` makes of `optional_chain_checks.ts`, and both must print the same.
interface Inner { name: string; deep?: { word: string }; say(this: Inner, more: string): string; find(key: string): Inner | undefined; nothing(): void }
interface Outer { inner?: Inner; sure: Inner; hook?: (n: number) => string; method?(more: string): string; pair(): LuaTuple<[number, string]>; list?: Array<Inner | undefined>; count(): number }
let made = 0;
const inner = (name: string, isDeep: boolean): Inner => ({
	name,
	deep: isDeep ? { word: `${name}!` } : undefined,
	say(more) {
		print(`say ${this.name} ${more}`);
		return `${this.name}${more}`;
	},
	find(key) {
		made++;
		print(`find ${key} in ${this.name}`);
		return key === "none" ? undefined : inner(key, true);
	},
	nothing() {
		print(`nothing of ${this.name}`);
	},
});
const outer = (isFull: boolean): Outer => ({
	inner: isFull ? inner("full", true) : undefined,
	sure: inner("sure", isFull),
	hook: isFull ? n => `hook ${n}` : undefined,
	method: isFull
		? function (this: Outer, more) {
				return `method ${this.sure.name} ${more}`;
			}
		: undefined,
	pair: () => $tuple(1, "two"),
	list: isFull ? [inner("first", false), undefined] : undefined,
	count: () => 0,
});
const show = (what: string, value: unknown) => print(what, value === undefined ? "nothing" : `${typeOf(value)} ${typeIs(value, "table") ? "" : value}`);
const step = (text: string) => {
	print(`step ${text}`);
	return text;
};
function returnedName(a: Outer | undefined) {
	return a?.inner?.deep?.word;
}
function returnedNothing(a: Outer | undefined) {
	return a?.sure.nothing();
}
export function values(which: number) {
	const a = which === 0 ? undefined : outer(which === 2);
	show("member", a?.sure.name);
	show("three", a?.inner?.deep);
	show("returned", returnedName(a));
	show("not", !a?.inner);
	show("not three", !a?.inner?.deep);
	show("compared", a?.inner !== undefined);
	show("compared three", a?.inner?.deep !== undefined);
	show("compared or", a?.inner === undefined);
	show("index", a?.list?.[0]);
	show("index gone", a?.list?.[1]);
	show("number", a?.count());
}
export function calls(which: number) {
	const a = which === 0 ? undefined : outer(which === 2);
	show("method", a?.method?.("x"));
	show("hook", a?.hook?.(1));
	show("order", a?.inner?.say(step("argument")));
	show("found", a?.inner?.find(step("none")));
	a?.inner?.say(step("statement"));
	const tuple = a?.pair();
	show("tuple", tuple?.[1]);
	show("tuple itself", a?.pair());
	a?.pair();
	if (a?.pair()) print("tuple as a condition");
	show("nothing returned", returnedNothing(a));
	print(a?.sure.nothing());
	print(`made ${made}`);
}
export function conditions(which: number) {
	const a = which === 0 ? undefined : outer(which === 2);
	if (a?.inner) print("if");
	if (a?.inner !== undefined) print("if compared");
	if (!(a?.inner)) print("if not");
	if (which > 0 && a?.inner) print("behind and");
	if (which > 5 || (a?.inner !== undefined)) print("behind or");
	if (a?.count()) print("a count that is 0");
	show("choice", a?.inner ? 1 : 2);
	show("not not", !!(a?.inner?.deep));
	let turns = 0;
	while (a?.inner && turns < 2) turns++;
	for (; a?.inner !== undefined && turns < 4; ) turns++;
	do turns++;
	while (a?.inner && turns < 6);
	show("turns", turns);
}
