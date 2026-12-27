// A constant from around a `static` block is a step there as anywhere.
const step = 2;
class Counter {
	static {
		for (let i = 0; i < 6; i += step) print(i);
	}
	static {
		const own = 3;
		for (let i = 9; i > 0; i -= own) print(i);
		// A function may run before the constant is there.
		const later = () => {
			for (let i = 0; i < 6; i += own) print(i);
		};
		later();
	}
}
function around() {
	const by = 4;
	class Inner {
		static {
			for (let i = 0; i <= 8; i += by) print(i);
		}
	}
	return Inner;
}
print(Counter !== undefined, around() !== undefined);
