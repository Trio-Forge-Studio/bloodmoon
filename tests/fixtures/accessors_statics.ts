// Static getters and setters, which stock refuses.
class Registry {
	static held = 0;
	static get count() {
		return this.held;
	}
	static set count(n: number) {
		print("set", n);
		this.held = n;
	}
	static get label() {
		return "registry";
	}
	static first = Registry.label;
	static {
		this.count = 2;
		print("block", this.count, this.first);
	}
}
print(Registry.count, Registry.label);
Registry.count += 3;
print(Registry.count, Registry.held);

// Who extends the class is the `this` of what it inherits.
class Special extends Registry {
	static get name_() {
		return "special";
	}
}
Special.count = 40;
print(Special.count, Special.held, Registry.held, Special.label, Special.name_);

// A static field over an inherited static getter is its own.
class Base {
	static get mode() {
		return "base";
	}
}
class Over extends Base {
	static mode = "over";
}
print(Base.mode, Over.mode);

// The super class's getter is asked with the `this` of the class.
class Parent {
	static held = 1;
	static get total() {
		return this.held * 10;
	}
}
class Child extends Parent {
	static held = 2;
	static get total() {
		return super.total + 1;
	}
}
print(Parent.total, Child.total);

// Instances of a class with static getters are its instances still.
class Kind {
	static get id() {
		return 7;
	}
	id_() {
		return Kind.id;
	}
}
class Kinder extends Kind {}
const kinder = new Kinder();
print(kinder instanceof Kinder, kinder instanceof Kind, Kinder.id, kinder.id_());

// Without a class to extend, and abstract.
abstract class Loose {
	static get answer() {
		return 42;
	}
}
class Tight extends Loose {}
print(Loose.answer, Tight.answer);

// Getters of both sides.
class Both {
	get x() {
		return "own";
	}
	static get x() {
		return "class";
	}
}
print(new Both().x, Both.x);
