// The value of a field means what the class sees outside, also where its constructor has a parameter or a variable of that name.
const speed = 42;
const wide = { size: 5 };
const list = [1, 2, 3];
const scale = (by: number) => by * 100;
const word = "outside";
let turns = 0;
const spin = () => (turns += 1);
print(speed, wide.size, list.size(), scale(1), word, spin());

export class Car {
	top = speed;
	later = () => speed;
	held = { speed, other: speed + 1 };
	constructor(speed: number) {
		print("given", speed);
		speed += 1;
		print("more", speed, (() => speed)());
	}
}
export class Kept {
	top = speed;
	constructor(readonly speed: number) {
		print("kept", speed, this.speed);
	}
}
export class Pattern {
	size = wide.size;
	first = list[0];
	rest = list.size();
	constructor({ size: wide, list = 8 }: { size: number; list?: number }, ...speed: number[]) {
		print("pattern", wide, list, speed.size());
	}
}
export class Short {
	first = list[0];
	word = word;
	constructor({ list, word }: { list: number; word: string }, [scale]: number[]) {
		print("short", list, word, scale);
	}
}
export class Rest {
	count = list.size();
	constructor(...list: string[]) {
		print("rest", list.join(","));
	}
}
export class Calls {
	made = scale(2);
	turn = spin();
	constructor(
		scale: number,
		readonly spin = scale + 1,
		last = () => scale,
	) {
		print("calls", scale, spin, last());
	}
}
export class Key {
	[word] = 1;
	constructor(word: string) {
		print("key", word);
	}
}
// What the value of a field declares itself is not outside.
export class Inside {
	act = (speed: number) => speed * 2;
	name = "speed";
	at = { speed: 1 }.speed;
	constructor(speed: number) {
		print("inside", speed);
	}
}
// A class in the constructor of another, both with the parameter.
export class Outer {
	top = speed;
	made: number;
	constructor(speed: number) {
		class Inner {
			top = speed;
			constructor(speed: number) {
				print("inner", speed);
			}
		}
		this.made = new Inner(speed + 1).top;
	}
}
// Above `super(…)` the constructor of a class that extends another has variables too.
export class Base {
	constructor(readonly given: number) {}
}
export class Derived extends Base {
	top = speed;
	text = word;
	big = scale(3);
	count = list.size();
	constructor(wide: number) {
		const speed = wide + 1;
		const { word } = { word: "inner" };
		function scale(by: number) {
			return by + 1;
		}
		super(scale(speed));
		const list = "below";
		print("derived", speed, word, list, this.given);
	}
}
export class Below extends Base {
	top = speed;
	constructor() {
		const read = () => speed;
		super(1);
		const speed = 6;
		print("below", read());
	}
}
export class Named extends Base {
	made = Car;
	constructor() {
		class Car {
			size = 1;
		}
		super(new Car().size);
		print("named", tostring(Car) !== "Car_1");
	}
}

export function cars() {
	const car = new Car(11);
	print(car.top, car.later(), car.held.speed, car.held.other);
	const kept = new Kept(12);
	print(kept.top, kept.speed);
}
export function patterns() {
	const pattern = new Pattern({ size: 7 }, 1, 2);
	print(pattern.size, pattern.first, pattern.rest);
	const short = new Short({ list: 9, word: "given" }, [4]);
	print(short.first, short.word);
	print(new Rest("a", "b").count);
}
export function others() {
	const calls = new Calls(5);
	print(calls.made, calls.spin, calls.turn > 1);
	print(new Key("given").outside);
	const inside = new Inside(3);
	print(inside.act(4), inside.name, inside.at);
	const outer = new Outer(20);
	print(outer.top, outer.made);
}
export function derived() {
	const made = new Derived(30);
	print(made.top, made.text, made.big, made.count, made.given);
	print(new Below().top);
	print(new Named().made === Car);
}
