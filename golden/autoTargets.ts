// A variable without a type takes that of what it is given, also where the assignment is a value.
export function inLoop(values: number[]) {
	for (let i; (i = values.size()) < 3; i++) {
		values.push(i);
	}
	return values.size();
}
export function inTest(values: number[]) {
	let n;
	if ((n = values.size()) > 2) return n + 1;
	let list;
	const same = (list = [n]);
	return same.size() + list[0];
}
export function chained() {
	let a, b;
	a = b = 4;
	return a + b;
}
enum Kind {
	A,
	B,
	C,
}
export function byEnum<T extends Kind>(at: T) {
	const names = [];
	names[at] = "one";
	const held: string[] = [];
	held[at] = "two";
	const map: { [k: number]: string } = {};
	map[at] = "three";
	return `${names[at]} ${held[at]} ${map[at]}`;
}
export const first = byEnum(Kind.A);
