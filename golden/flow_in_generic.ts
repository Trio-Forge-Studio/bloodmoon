// `in` on a value of a type parameter that a test left a table.
function nameOf<T>(value: T): string {
	if (typeIs(value, "table") && "name" in value) {
		const name = value.name;
		return typeIs(name, "string") ? name : "no text";
	}
	return "none";
}

function hasBoth<T>(value: T) {
	return typeIs(value, "table") && "a" in value && "b" in value;
}

function isMarked<T extends object | undefined>(value: T): boolean {
	return !!value && "mark" in value;
}

function isThere<T extends object | undefined>(value: T) {
	return value !== undefined && "mark" in value;
}

print(nameOf({ name: "one" }), nameOf({ name: 2 }), nameOf({}), nameOf(3));
print(hasBoth({ a: 1, b: 2 }), hasBoth({ a: 1 }), hasBoth("ab"));
print(isMarked({ mark: 1 }), isMarked({}), isMarked(undefined));
print(isThere({ mark: 1 }), isThere({}), isThere(undefined));
