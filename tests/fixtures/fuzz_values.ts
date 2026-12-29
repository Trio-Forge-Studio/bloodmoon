// Shrunk from generated programs: the types of `&&`, `||`, `??` and templates, and what
// roblox-ts does with them.
interface O { n: number; z?: number; o?: O; xs: number[]; f: (x: number) => number; m(x: number): number; [key: number]: string }
declare function fo(): O;
declare function fn(): number;
let num = fn();

// A side that always decides is the whole type.
const letter = "a";
print((letter || 1) + "a");
assert((function () { return 1 || []; })());
if (`\n${1}}${"b"}\t`) print("constant template");
const two = 2;
if (`${two}`) print("constant name");
if (`${num}`) print("not constant");

// Past `??`, the left is known to be missing.
print(num ?? num ?? 1);

// The right side takes after the left when nothing else says.
const either = fo() || { f: x => x };
fo() ?? { m(n) { return n; } };
const nothing = undefined;
const blank = "";
let [first] = nothing || [];
let [second] = blank || [];
print(first, second, either);

// Called where it is written.
print(((x) => x)(), ((x, y) => x)(1), ((...xs) => xs)(1, "a"), ((x = 1) => x)());

// `undefined` compares with everything.
switch (num) {
	case undefined:
}

// An empty array's items are neither strings nor numbers.
print([].join(", "), [].map(() => 1).join(", "));
declare const maybe: boolean[] | undefined;
print(maybe?.join(", "), maybe!.join(", "));

// `NonNullable` leaves a number alone.
const kept: number[] = [num].filterUndefined();
print(-[1].mapFiltered((x) => x)[0], kept);

delete fo()[1];
delete kept[0];

// A literal fits a number index with whatever other names it has.
const literal: O = { n: 1, xs: [], f: (x) => x, m() { return 1; }, [3]: "c" };
print(literal, undefined?.[1]);

// Parentheses hide the object from roblox-ts, which works it out twice.
kept[0] = 1;
kept[1] = 2;
(fo().z) ||= 1;
print(++(fo().n), (fo().n)++, (kept[fn()])--, ((fo().o) = fo()));
++fo().n;

function own(self_ = own): number {
	return 1;
}
print(own(), typeOf(num) ? 1 : 2);
export {};
