// What a function returns comes from its `return`s alone.
function countdown(n: number) {
	print(n);
	if (n > 0) countdown(n - 1);
}
countdown(3);

function depth(n: number) {
	const below = n > 0 ? depth(n - 1) : "";
	print(below);
	return `${n}`;
}
print(depth(2).size());

function gcd(a: number, b: number) {
	if (b === 0) return a;
	return gcd(b, a % b);
}
print(gcd(12, 18) + 1);

function even(n: number): boolean {
	return n === 0 || odd(n - 1);
}
function odd(n: number) {
	return n !== 0 && even(n - 1);
}
print(even(4), odd(4));

const walk = (n: number): string => (n > 0 ? walk(n - 1) + "." : "");
print(walk(3).size());

const machine = {
	run(n: number) {
		if (n > 0) this.stop(n);
		return n;
	},
	stop(n: number) {
		this.run(n - 1);
	},
};
print(machine.run(2) + 1);

function pick(a: number): number;
function pick(a: string): string;
function pick(a: number | string) {
	return a;
}
print(pick(1) + 1, pick("a").size());
export {};
