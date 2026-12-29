// What a static field or block calls through `super` has the class as its `this`.
class A {
	static hits = 3;
	static named?: (this: typeof A, by: string) => string = function (by) {
		return `${this.hits} named ${by}`;
	};
	static read() {
		return `${this.hits} by A`;
	}
	static twice(n: number) {
		return n * 2 + this.hits;
	}
	go() {
		return "go A";
	}
}
class B extends A {
	static early = super.read();
	static hits = 4;
	static start = super.read();
	static two = super.twice(super.twice(1)) + 1;
	static held = super.hits;
	static later = () => super.read();
	static asked = super.read?.();
	static other = super.named?.("B");
	static byKey = super["read"]();
	static deep = [1, 2].map(n => super.twice(n));
	static inner = {
		go: () => super.read(),
	};
	own = super.go();
	static {
		print("block", super.read(), this.hits, super.read?.());
		for (const n of [5, 6]) print(super.twice(n));
	}
	static read() {
		return `${super.read()} and B`;
	}
}
print(B.early, B.start, B.two, B.held, B.later(), B.asked, B.other, B.byKey);
print(B.deep[0], B.deep[1], B.inner.go(), new B().own, B.read());

// A class in a class, and one without a name.
class Outer extends B {
	static hits = 10;
	static Inner = class extends A {
		static hits = 20;
		static start = super.read();
	};
	static start = super.read();
}
print(Outer.start, Outer.Inner.start);
const Unnamed = class extends A {
	static hits = 30;
	static start = super.read();
	static {
		print(super.twice(1));
	}
};
print(Unnamed.start);
export {};
