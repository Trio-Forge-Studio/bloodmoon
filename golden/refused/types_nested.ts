function boxed<T>(first: T) {
	return class Box {
		value = first;
		static last?: T;
	};
}
function made<T>(first: T) {
	interface Held {
		value: T;
	}
	class Kept implements Held {
		constructor(public value: T) {}
	}
	return new Kept(first);
}
class Outer<T> {
	constructor(public held: T) {}
	inner(held: T) {
		class Inner<U> {
			constructor(public one: T, public two: U) {}
		}
		return new Inner(held, 1);
	}
}
const NumberBox = boxed(1);
const TextBox = boxed("a");
const numbers = made(1);
const texts = made("a");
// ---
const a1: number = new NumberBox().value;
const a2: string = new NumberBox().value; // differs: the message or its place
const a3: number | undefined = NumberBox.last;
const a4: string | undefined = NumberBox.last; // differs: the message or its place
const a5: typeof NumberBox = TextBox; // differs: the message or its place
const a6: typeof NumberBox = boxed(2);
numbers.value = 2;
numbers.value = "b"; // differs: the message or its place
const b1: typeof numbers = texts; // differs: the message or its place
const b2: { value: number } = numbers;
const b3: { value: string } = numbers; // differs: the message or its place
class C1 extends boxed("a") { value = "b"; }
class C2 extends boxed("a") { value = 1; } // wording: the message
const d1: string = new Outer("a").inner("b").one;
const d2: string = new Outer("a").inner("b").two; // differs: the message or its place
const d3: number = new Outer("a").inner("b").one; // differs: the message or its place
new Outer("a").inner(1);
function e1<T>(a: T) { class E { x: T = a; } const e: E = new E(); const t: T = e.x; return t; }
function e2<T>(a: T) { class E { x: T = 1; } return new E(); } // differs: the message or its place
function e3<T>(a: T) { class E { static x: T = a; } return E.x; }
