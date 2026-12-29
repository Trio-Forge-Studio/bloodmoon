// A function with properties in a list, used above the line that gives it them, in a function with a type parameter. What the property
// holds has that `T`, and `map` in `map` in `map` keeps the three apart.
function around<T extends defined>(x: T, y: T, skips = false) {
	const all = [keep].filter(() => !skips).map(k => [k.of(x)].map(xs => xs.map(v => [v, k.held, y])));
	function keep() { return x; }
	keep.of = (more: T) => [more, x];
	keep.held = y;
	return all;
}

// `keep` is there from the start. That it has properties is what Luau cannot do.
const [ok] = pcall(() => around(1, 2, true));
print(ok);
for (const v of around("a", "b")[0][0]) print(v.join(", "));
for (const v of around(1, 2)[0][0]) print(v[0] + v[1] + v[2]);
export {};
