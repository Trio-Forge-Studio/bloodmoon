const Foo = class {
	bar() {
		return "A";
	}
};
const Bar = class Inner extends Foo {
	make() {
		return new Inner();
	}
	1 = "one";
	static 2 = "two";
	static self = Inner;
};
print(new Bar().make().bar(), new Bar()[1], Bar[2], new Bar.self().bar());

function make() {
	class Local {
		constructor(private n: number) {}
		get() {
			return this.n;
		}
	}
	return new Local(1);
}
print(make().get());

print(
	new (class A {
		public $() {
			return ++this.$v;
		}
		public $v = 2;
	})().$(),
);

class Outer {
	static member = class B {
		method() {
			return new Outer();
		}
	};
}
print(new Outer.member().method());

class E extends class {
	toString() {
		return "B";
	}
} {}
print(tostring(new E()));

let i = 0;
class Keys {
	[`a`]() {
		return i;
	}
	["b c"] = ++i;
}
print(new Keys()["b c"], new Keys().a());
