// A method called through `super` in the value of a static field has no `this`.
class Shop {
	static price = 2;
	static five() {
		return 5;
	}
	static read() {
		return this.price;
	}
}
const plain = pcall(() => {
	class Bazaar extends Shop {
		static start = super.five();
	}
	return Bazaar.start;
});
print("without this:", plain[0], plain[0] && plain[1]);
const own = pcall(() => {
	class Bazaar extends Shop {
		static price = 3;
		static start = super.read();
	}
	return Bazaar.start;
});
print("with this:", own[0], own[0] && own[1]);
export {};
