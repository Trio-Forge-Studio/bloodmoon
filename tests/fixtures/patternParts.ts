// What a pattern that is a parameter names is kept in no variable of its own: roblox-ts takes it
// for one that cannot change, except inside a `let`.
export {};
enum Size { Long, Thin }
declare function next(): number;

function part({ size, w }: { size: Size; w: number }) {
	switch (size) {
		case Size.Long: return w;
		case Size.Thin: return 2;
	}
}
function whole(size: Size) {
	switch (size) {
		case Size.Long: return 1;
		case Size.Thin: return 2;
	}
}
function sums({ a, b: [c, d = 1] }: { a: number; b: number[] }, e: number) {
	print(a + next(), c + next(), d + next(), e + next());
	const list = [a, c, e, next()];
	return [list, { a, e, n: next() }] as const;
}
function writes({ a }: { a: number }) {
	print(a, a++, a);
	const b = a + (a = 3);
	return b;
}
const inConst = ({ a }: { a: number }, b: number) => [a, b, next()];
let inLet = ({ a }: { a: number }, b: number) => [a, b, next()];
let named = function ({ a }: { a: number }): unknown {
	const held = 1;
	function inner() { return held; }
	enum Own { A }
	switch (a) {
		case Own.A: return [inner, held, next()];
	}
	return [inner, Own, next()];
};
for (const [k, v] of pairs({ a: 1 })) print(k, v + next());
for (let [k, v] of [[1, 2]]) print(k, v + next());
let [first, second] = [1, 2];
print(first, second, next());
try {
	next();
} catch (e) {
	print(e, next());
}
let run = () => {
	try {
		next();
	} catch (e) {
		print([e, next()]);
	}
	for (const x of [1]) print([x, next()]);
};
class Made {
	constructor({ a }: { a: number }, b: number) { print([a, b, next()]); }
}
inLet = inConst;
print(part, whole, sums, writes, named, run, Made);
run();
