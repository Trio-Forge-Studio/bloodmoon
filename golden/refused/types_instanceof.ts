class Base {
	x = 1;
}
class Derived extends Base {
	y = 2;
}
class Other {
	z = 3;
}
class Box<T> {
	constructor(public value: T) {}
}
interface Made {
	made: number;
}
interface Makes {
	new (): Made;
}
declare const base: Base;
declare const either: Derived | Other;
declare const text: string;
declare const maybe: Base | undefined;
declare const anything: unknown;
declare const makes: Makes;
declare const twice: { new (): Derived; new (a: number): Other };
declare const make: () => Base;
declare const holder: { a?: Base };
declare const odd: string | Base;
// ---
base instanceof Base;
text instanceof Base;
1 instanceof Base;
undefined instanceof Base;
odd instanceof Base;
maybe instanceof Base;
base instanceof base; // wording: the message
base instanceof makes;
base instanceof make;
base instanceof text; // wording: the message
anything instanceof Base && anything.x;
anything instanceof Base && anything.y; // differs: the message or its place
base instanceof Derived && base.y;
base instanceof Derived || base.y; // differs: the message or its place
if (either instanceof Derived) either.y; else either.z;
if (either instanceof Derived) either.z; // differs: the message or its place
if (either instanceof Base) either.y;
if (either instanceof Other) either.y; // differs: the message or its place
if (!(either instanceof Other)) either.y;
if (maybe instanceof Base) maybe.x; else maybe.x;
if (maybe instanceof Derived) maybe.y;
if (base instanceof Other) base.z;
if (base instanceof Other) base.x;
if (anything instanceof Box) { const held: Box<number> = anything; }
if (holder.a instanceof Derived) holder.a.y;
if (holder.a instanceof Derived) holder.a.z; // differs: the message or its place
function f1<T>(a: T) { return a instanceof Base ? a.x : 1; }
function f2<T extends Base>(a: T) { return a instanceof Derived ? a.y : a.x; }
function f3<T extends string>(a: T) { return a instanceof Base; }
const r1: number = base instanceof Base; // differs: the message or its place
const r2: boolean = base instanceof Base;
