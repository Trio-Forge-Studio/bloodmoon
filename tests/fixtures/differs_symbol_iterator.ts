// `Symbol.iterator` and `Symbol.asyncIterator` are strings in Luau, `"@@iterator"` and `"@@asyncIterator"`. What goes through the
// keys of a plain object comes to them then, where JavaScript passes over them. A class keeps its own in the class.
const held = { a: 1, [Symbol.iterator]: 2, [Symbol.asyncIterator]: 3 };
const keys = new Array<string>();
for (const [key] of pairs(held)) keys.push(tostring(key));
print("keys", keys.sort().join(" "));

class Bag {
	size = 1;
	*[Symbol.iterator]() {
		yield this.size;
	}
}
const own = new Array<string>();
for (const [key] of pairs(new Bag())) own.push(tostring(key));
print("keys of an instance", own.join(" "));

// A copy has them in both.
const copy = { ...held };
print("copied", copy.a, copy[Symbol.iterator], copy[Symbol.asyncIterator]);
export {};
