// Names that Luau keeps for itself, that it has no letters for, or that the Luau of the compiler uses. A variable of
// such a name goes by another one, and a field or an export by its own.

// ---- Loops and `catch` ----

// The compiler writes `string.sub` for `text.sub`, and roblox-ts then asks the loop's own variable for it.
for (let string = 0; string < 2; string++) print("abc".sub(string + 1, string + 1));
for (const table of [[2, 1], [4, 3]]) {
	table.sort();
	print(table.join(","));
}
for (const [math, next] of [[1.5, "a"], [2.5, "b"]] as [number, string][]) print(math, next.size(), next.upper());
for (const [type, end] of new Map([["door", 1]])) print(type, end, typeOf(end), typeIs(type, "string"));
for (let string = 0, tostring = 1; string < 4; string += tostring) {
	if (string === 1) tostring = 2;
	print(string, `${string}`, () => string);
}
try {
	throw { why: "one" };
} catch (string) {
	print((string as { why: string }).why, "abc".sub(2, 2));
}
try {
	throw ["two"];
} catch (error) {
	try {
		throw { again: error };
	} catch (pcall) {
		print((error as string[])[0], (pcall as { again: string[] }).again[0]);
	}
}

// ---- What is taken apart ----

interface Span {
	end?: number;
	then?: string;
	$x?: number;
	nil?: { until: number };
}

function span(): Span {
	return { end: 3, then: "later", $x: 4, nil: { until: 5 } };
}

const { end, ...rest } = span();
print(end, rest.then, rest.$x);
let { then = "never", $x: local, nil: { until } = { until: 0 } }: Span = {};
print(then, local, until);
({ then = "never", $x: local = 7 } = span());
print(then, local);
({ then = "never", nil: { until } = { until: 1 } } = {} as Span);
print(then, until);
const or = 9;
({ $x: local = or } = {} as Span);
print(local);
{
	let end: number | undefined;
	let not = 2;
	({ end } = span());
	print(end);
	({ end = 1 } = {} as Span);
	print(end);
	({ end = not } = {} as Span);
	print(end, not);
	[end, not] = [not, end];
	print(end, not);
	print({ end, not }.end, { end }.end);
}
print(end);

// ---- Functions ----

function repeated(end = 2, then = end * 2, { nil = then }: { nil?: number } = {}, ...local: number[]) {
	return [end, then, nil, local.size()];
}
print(repeated().join(","), repeated(5).join(","), repeated(1, 2, { nil: 3 }, 4, 5).join(","));

function elseif(repeat: number): number {
	return repeat <= 1 ? 1 : repeat * elseif(repeat - 1);
}
print(elseif(5));

function* function_(self: number) {
	for (let and = 0; and < self; and++) yield and;
}
for (const nil of function_(2)) print(nil);

function later() {
	return select(2);
}
function select(unpack: number) {
	return unpack + 1;
}
print(later(), select(4));

const counted = (() => {
	let until = 0;
	const next = () => {
		until++;
		return until;
	};
	return { next, until: () => until };
})();
counted.next();
counted.next();
print(counted.until());

const waits = async (end: number, until: Promise<number>) => {
	print(end);
	end += await until;
	return end;
};
waits(1, Promise.resolve(1));

// ---- Classes ----

class nil {
	static until = 1;
	static own = () => nil.until;
	next?: nil;
	constructor(readonly end: number, then?: nil) {
		this.next = then;
	}
	last(): nil {
		return this.next === undefined ? this : this.next.last();
	}
	copy() {
		return new nil(this.end + nil.until);
	}
}
const list = new nil(1, new nil(2));
print(list.last().end, list.copy().end, nil.own(), list instanceof nil);

class repeat extends nil {
	copy() {
		return new repeat(super.copy().end * 10);
	}
}
print(new repeat(1).copy().end);

const made = class exports {
	static of() {
		return new exports();
	}
	name = "made";
};
print(made.of().name);

const elsewhere = 10;
class Fields {
	value = or + (end ?? 0);
	own = elsewhere;
	constructor(or: number, end: number, elsewhere: number) {
		print(or, end, elsewhere);
	}
}
print(new Fields(1, 2, 3).value, new Fields(1, 2, 3).own);

// ---- The program's own, and Luau's ----

{
	const string = (value: number) => `own ${value}`;
	const text = "some text";
	print(string(1), text.sub(1, 4), text.upper(), "a,b".split(",").size());
}
print(string.format("%d", 3), math.max(1, 2));
{
	const math = { max: (a: number, b: number) => a - b };
	const tostring = "none";
	const game = 1;
	print(math.max(5, 3), `${game}`, tostring);
	const setmetatable = 2;
	class Inside {
		value = setmetatable;
	}
	print(new Inside().value);
}
const table = [1, 2, 3];
table.push(4);
print(table.map(type => type * 2).join(","), [...table, 5].size());

// ---- Names that come out alike ----

const $x = 1;
const _x = 2;
const _x_1 = 3;
const éx = 4;
const ex$ = 5;
const $ = 6;
const _ = 7;
const π = 3.14;
const 名前 = "name";
print($x, _x, _x_1, éx, ex$, $, _, π, 名前);
{
	const $x = 8;
	const end = 9;
	print($x, end, (() => $x + end)());
	const { x: $y } = { x: 10 };
	print($y);
}
print($x, end);
const optional = { $x: undefined as Span | undefined };
const $deep = (at: number): Span | undefined => (at > 1 ? span() : undefined);
print($deep(2)?.nil?.until, $deep(1)?.end, optional.$x?.end);
let $count = 0;
print($count++ + $count++, ($count += 2), $count);
for (let $i = 0; $i < 2; $i++) {
	const kept = () => $i;
	const inner = [1, 2].map(end => end + kept());
	print(inner.join(","));
}

// ---- `switch` ----

function chosen(kind: number) {
	switch (kind) {
		case 0:
			let end = 1;
			const then = () => end;
			end++;
			print(then());
		case 1:
			if (kind === 0) {
				end = 5;
				print(end);
			}
			return kind;
		default:
			function nil() {
				return "nothing";
			}
			return nil();
	}
}
print(chosen(0), chosen(1), chosen(2));

// ---- Enums and namespaces ----

enum and {
	nil,
	end = 5,
	$x = "text",
}
print(and.nil, and.end, and.$x, and[5]);

namespace until_ {
	export const end = 1;
	export let then = 2;
	export function local(nil: number) {
		return nil + end + then;
	}
	export enum not {
		yes,
	}
	export namespace $deep {
		export const type = "deep";
	}
	export class error {
		value = then;
	}
	then++;
}
print(until_.end, until_.then, until_.local(1), until_.not.yes, until_.$deep.type, new until_.error().value);
namespace string_.table {
	export const next = 1;
}
import type_ = string_.table;
print(type_.next);
namespace $space {
	export const of = () => $space.value;
	export const value = 3;
}
print($space.of());

// ---- Exports ----

export let nilled = 1;
export let pairs = 2;
export const ipairs = 3;
export function getmetatable(self: number) {
	pairs += self;
	return pairs;
}
export class $Exported {
	value = pairs;
}
export enum while_ {
	a,
}
const TS = 4;
export { TS as other, elseif as and, repeat as "a name", éx };
export const { $x: $given, then: thenGiven } = span();
print(getmetatable(3), pairs, new $Exported().value, nilled);
({ end: pairs = TS } = {} as Span);
print(pairs);
export default nil;
