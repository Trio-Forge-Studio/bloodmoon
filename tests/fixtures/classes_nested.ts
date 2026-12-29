// Classes and interfaces inside of generic functions and classes.
function boxed<T>(first: T) {
	class Box {
		value = first;
		static made = 0;
		static last?: T;

		set(value: T) {
			this.value = value;
			Box.made += 1;
			Box.last = value;
			return this;
		}

		copy() {
			return new Box().set(this.value);
		}
	}
	return Box;
}

function paired<A, B>(a: A, b: B) {
	interface Two {
		a: A;
		b: B;
	}
	class Pair<C> {
		constructor(
			public two: Two,
			public more: C,
		) {}
		swap(): [B, A, C] {
			return [this.two.b, this.two.a, this.more];
		}
	}
	return new Pair({ a, b }, true);
}

class Outer<T> {
	constructor(public held: T) {}

	inner() {
		const held = this.held;
		return class Inner {
			get() {
				return held;
			}
		};
	}

	listed() {
		class Node {
			next?: Node;
			constructor(public value: T) {}
		}
		const last = new Node(this.held);
		const first = new Node(this.held);
		first.next = last;
		return first;
	}
}

const NumberBox = boxed(1);
const TextBox = boxed("a");
const more: number = new NumberBox().set(5).copy().value;
const text: string = new TextBox().set("b").value;
print(more, text, NumberBox.made, TextBox.made, NumberBox.last, TextBox.last);

class Loud extends boxed("loud") {
	shout() {
		return this.value.upper();
	}
}
print(new Loud().shout());

const [b, a, c] = paired(1, "x").swap();
print(b.upper(), a + 1, c);

const Inner = new Outer("deep").inner();
print(new Inner().get().upper());
const list = new Outer(3).listed();
print(list.value + (list.next ? list.next.value : 0));
