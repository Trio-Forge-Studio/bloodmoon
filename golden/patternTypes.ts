// Parameters that are patterns, with no type but what their defaults say.
export function point({ x = 1, y = 2 }) {
	return x + y;
}
export function first([a = "a", [b = 3]]) {
	return a.size() + b;
}
export function others({ name = "x", ...rest }) {
	print(rest);
	return name.upper();
}
export function rest({ ...all }) {
	return all;
}
export class Box {
	size: number;
	constructor({ size = 1, tags: { list = ["a"] } }) {
		this.size = size + list.size();
	}
	grow({ by = 1 }, [times = 2, ...more] = [1, 5, 6]) {
		return this.size + by * times + more.size();
	}
}
export const shown = [
	point({}),
	point({ x: 5 }),
	first(["bc", [4]]),
	others({ name: "a", size: 2 }),
	new Box({ tags: {} }).grow({ by: 3 }),
];
const later = ({ x = 1, y = "b" }) => `${x + 1}${y.size()}`;
print(later({ y: "cd" }), shown);
