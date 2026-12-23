// Shrunk from generated programs: names inside what a `for` goes over, `never` as an array,
// functions called where they are written, and what a cast hides from flow.
interface O { n: number; o?: O; xs: number[]; f: (x: number) => number }
declare function fo(): O;
declare function fn(): number;
declare function fmap(): Map<string, number>;
declare enum Outer { A, B = 5, C }
enum Mixed { A = fn(), B = 1 }

// roblox-ts numbers the temporaries of what a loop goes over.
for (const r of (() => { 1; 2; const x = [1].map(v => v); return x; })()) print(r);
const twice = [1].map(v => v);
for (const r of (() => {
	let i = 0;
	for (const x of (() => { let j = 0; return [j++, i++, i++]; })()) { print(i++ + i++, x); }
	return [i++];
})()) print(r, twice);

// `never` can go where an array is wanted.
const one = 1;
print(one || [...one]);
const list = fo().xs;
print(new Set<number>(list || [...list]));

// An empty array holds nothing, whatever is wanted.
const holder = fo();
print((holder.xs = []).pop() ? 1 : 2);
const numbers: Set<number> = new Set([]);

// What is wanted of the call is wanted of the function.
const made: O = { n: 1, xs: [], f: function () { return (x) => x + 1; }() };

// Members a program works out can be anything.
if (Outer.C) print(Outer.A);
if (Mixed.A) print(Mixed.B);

fmap().forEach((value, key, whole: Map<string, number>) => print(value, key, whole));

// A cast is a value of its own; an assignment and a comma stand for what they name.
let text = "a";
print(text as string | undefined ?? text + 1);
let maybe: number | undefined = fn();
if ((maybe = fo().o?.n) !== undefined) print(maybe + 1);
if ((fn(), maybe)) print(maybe + 1);

// No flow leads into a field.
const gone = fo();
delete gone.o;
class Fields { static first = gone.o?.o?.n; second = gone.o?.o?.n; }

function calls(n = calls()): number { return 7 + n; }

// Members of an enum do not narrow, and a keyword type takes no arguments.
print(Outer.C ?? Outer.C ?? Outer, "a" as string < "b");
switch (text) {
	case Outer[Outer.B]:
	case Outer[(Outer.B)]:
		print(1);
}
if (maybe) 1; else {
	// roblox-ts writes this twice
}
class Uses { early = Uses.late(1); static late(n: number) { return n; } }

export { Uses, numbers, made, calls, Fields };
