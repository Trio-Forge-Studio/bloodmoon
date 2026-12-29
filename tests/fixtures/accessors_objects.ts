// Getters and setters of object literals, which stock refuses.
let calls = 0;
const counter = {
	held: 1,
	get value() {
		calls += 1;
		return this.held;
	},
	set value(n: number) {
		this.held = n;
	},
	get total() {
		return counter.held * 100;
	},
	double() {
		return this.value * 2;
	},
};
print(counter.value, counter.total, counter.double(), calls);
counter.value = 5;
counter.value += 1;
print(counter.value++, ++counter.value, (counter.value = 3), counter.value, calls);
print("value" in counter, "total" in counter, "nothing" in counter);

// Behind an interface it is read the same way.
interface Holder {
	value: number;
}
const change = (holder: Holder) => (holder.value = holder.value + 1);
change(counter);
print(counter.held, counter.value);

// A spread reads the getters, and so does what is left over. A getter after a spread takes the place of what it
// brought.
const copy = { ...counter };
print(copy.value, copy.total, copy.held);
copy.held = 9;
print(copy.value);
const { held: _taken, ...rest } = counter;
print(rest.value, rest.total);
const both = {
	...{ kept: "kept", replaced: "from the spread" },
	get replaced() {
		return "from the getter";
	},
};
print(both.kept, both.replaced);

// A getter alone can't be written, a setter alone reads `undefined`.
const half = {
	get read() {
		return "read";
	},
	set write(text: string) {
		print("write got", text);
	},
};
half.write = "w";
const open: { read: string; write?: string } = half;
print(open.write);
try {
	open.read = "x";
	print("written");
} catch {
	print("refused");
}
print(half.read);

// Names that are worked out, and one that comes late.
const name_ = "computed";
let order = 0;
const computed = {
	first: ++order,
	get [name_]() {
		return order;
	},
	after: 1,
};
print(computed[name_], computed.first, computed.after);

// A getter that names its object, and one that makes its own.
const self = {
	get me(): number {
		return self.n + 1;
	},
	n: 1,
};
print(self.me);
const make = (start: number) => {
	let n = start;
	return {
		get n() {
			return n;
		},
		bump() {
			n += 1;
		},
	};
};
const one = make(1);
const two = make(10);
one.bump();
print(one.n, two.n);

// What is read with a number.
const numbered = {
	get 1() {
		return "first";
	},
};
print(numbered[1]);
