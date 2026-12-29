// Functions, hoisting and destructuring.
export let counter = 0;
export function bump(by = 1) {
	counter += by;
	counter++;
	return counter;
}
function isEven(n: number): boolean {
	return n === 0 ? true : isOdd(n - 1);
}
function isOdd(n: number): boolean {
	return n === 0 ? false : isEven(n - 1);
}
const early = () => late + 1;
const late = 5;
const { a, b: c, d = 3 } = { a: 1, b: 2 } as { a: number; b: number; d?: number };
const [x, y] = [1, 2];
const list = [1, 2, 3];
const [p, , q] = list;
const { r: { s } } = { r: { s: 1 } };
function rest(first: string, ...others: number[]) {
	return others.size() + first.size();
}
function pat({ a, b = 2 }: { a: number; b?: number }, [m]: number[]) {
	return a + b + m;
}
const obj = {
	n: 1,
	get2() {
		return this.n;
	},
	arrow: () => 1,
	fn: function (z: number) {
		return z;
	},
	"with space": 2,
	5: "five",
	list,
};
obj.n = 2;
obj["with space"] = 3;
obj.get2();
print(obj.get2() + obj.arrow() + obj.fn(1), obj["with space"], obj[5]);
delete (obj as { n?: number }).n;
let un: string | undefined;
const fact = (n: number): number => (n <= 1 ? 1 : n * fact(n - 1));
function noop() {}
function early2(n: number) {
	if (n > 1) return;
	// trailing comment
}
type T = number;
interface I {
	a: number;
}
{
	const scoped = 1;
	print(scoped);
}
print(isEven(4), early(), a, c, d, x, y, p, q, s, rest("a", 1, 2), pat({ a: 1 }, [2]), un, fact(5), noop(), early2(1));
print(((1 + 2)), (list)[0], "it's", 'say "hi"', 'plain', "tab\t");
