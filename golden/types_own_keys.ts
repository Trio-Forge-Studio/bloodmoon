// A class whose base asks for the keys of the class itself.
class Model<A = unknown> {
	createdAt = 1;
	held?: A;
}

class Keyed<T> extends Model<keyof T> {}
class Person extends Keyed<Person> {
	age = 2;
	name = "x";
}
const person = new Person();
person.held = "age";
print(person.createdAt, person.held, person.age);

class Partly<T> extends Model<Partial<T>> {}
class Item extends Partly<Item> {
	price = 3;
	copy() {
		const key: keyof this = "createdAt";
		return this[key];
	}
}
const item = new Item();
item.held = { price: 4 };
print(item.held.price, item.copy());

class Values<T> extends Model<T[Exclude<keyof T, "createdAt">]> {}
class Pair extends Values<Pair> {
	left = 5;
	right = "r";
}
const pair = new Pair();
pair.held = 6;
print(pair.held, pair.left);

interface Listed<T> extends ReadonlyArray<keyof T> {}
interface Row extends Listed<Row> {
	cell: number;
}
const rows = ["cell"] as unknown as Row;
print(rows[0], rows.size());
