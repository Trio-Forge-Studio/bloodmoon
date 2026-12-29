// Names in brackets that give the class no member to ask for, beside members of the same name.
const word = "said" as const;
const spell = (from: string) => `${from}!`;

class Named {
	static label() {
		return "label";
	}

	[("said")]() {
		return 1;
	}
	said() {
		return 2;
	}
	[spell("said")]() {
		return this.said() + 1;
	}
	[(word)](more = 5) {
		return more;
	}
}
const named = new Named();
print(named.said());
print((named as unknown as Record<string, (self: unknown) => number>)["said!"](named));

// The class itself, asked for one of its methods in the name of another.
class Asked {
	static first() {
		return "first";
	}
	static second = () => Asked.first();
}
class Asking {
	static first() {
		return "one";
	}
	[Asked.first() + "s"]() {
		return Asked.second();
	}
}
print(Asking.first(), (new Asking() as unknown as { firsts(): string }).firsts());

// A method of an object whose name reads `super` and `this` of the class around it.
class Base {
	word() {
		return "word";
	}
}
class Derived extends Base {
	own = "own";
	word() {
		return "other";
	}
	both() {
		return { [super.word()]: 1, [this.own]: 2, [this.word()]: 3 } as Record<string, number>;
	}
}
const both = new Derived().both();
print(both.word, both.own, both.other);
