// A class whose base asks for the keys of the class itself.
class Model<A = unknown> {
	createdAt = 1;
	held?: A;
}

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
