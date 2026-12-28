// A `LuaTuple` is several values in Luau, and an array in JavaScript.
function two() {
	return $tuple("a", 2);
}
const [first, second] = two();
print(first, second, two()[1], two().size());
const kept = two();
print(kept);
// Behind a type that does not say so, only Luau sees that there are several.
const hidden: () => unknown = two as never;
print(hidden());
const one = hidden();
print(one);
print(typeIs(one, "table"));
export {};
