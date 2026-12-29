// Fields and methods whose names are only known at run time.
let key = "first" as string;
const bang = "!" as string;
const names = { inner: "second" as string };

class Table {
	[key] = 1;
	[names.inner] = "two";
	static [key] = true;
	plain = 3;
}

const made = new Table();
print(made.first, made.second, made.plain);
print(Table.first);

class Named {
	[bang](by: string) {
		return `called ${by}`;
	}
}
print(new Named()["!"]("by its name"), new Named()[bang]("by a variable"));

const Anonymous = class {
	[key] = "in an expression";
};
print(new Anonymous().first);

// They can be read by any name.
const entry = new Table();
for (const name of ["first", "second", "none"]) print(name, entry[name] !== undefined);
entry.other = 5;
print(entry.other);
