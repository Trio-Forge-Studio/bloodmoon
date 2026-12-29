// What a type parameter is bounded by says whether `delete` may take it away.
class Held<T extends string | undefined> {
	constructor(public value: T, public other: T | undefined) {}

	drop() {
		delete this.value;
		delete this.other;
	}
}

const held = new Held<string | undefined>("a", "b");
print(held.value, held.other);
held.drop();
print(held.value, held.other);

const both: { a: number | null | undefined } = { a: 1 };
delete both.a;
print(both.a);
