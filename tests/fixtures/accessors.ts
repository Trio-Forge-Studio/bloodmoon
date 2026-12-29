// Getters and setters of classes, which stock refuses.
class Meter {
	private steps = 0;
	get value() {
		print("read", this.steps);
		return this.steps * 10;
	}
	set value(next: number) {
		print("write", next);
		this.steps = next / 10;
	}
	get nothing(): number | undefined {
		return undefined;
	}
	get only() {
		return "only";
	}
	set unread(text: string) {
		print("unread got", text);
	}
	describe() {
		return `${this.value}`;
	}
}
const meter = new Meter();
meter.value = 30;
print(meter.value, meter.describe());
print(meter.nothing, meter.only);
meter.unread = "a";

// Behind an interface, a type parameter, a union and a cast.
interface Held {
	value: number;
}
const raise = (held: Held) => (held.value += 10);
raise(meter);
const bump = <T extends Held>(held: T) => (held.value = held.value + 1);
bump(meter);
const plain: Meter | Held = math.random() > 2 ? { value: 1 } : meter;
plain.value = 70;
print(plain.value, (meter as Held).value);
const loose: { readonly only: string; value: number } = meter;
print(loose.only, loose.value);

// Writing a property that has a getter alone throws, as JavaScript does.
const written: { only: string } = meter;
try {
	written.only = "other";
	print("written");
} catch {
	print("refused");
}
print(meter.only);

// A setter alone reads as `undefined`.
const read: { unread?: string } = meter;
print(read.unread);

// Who extends the class gets its getters, and its own in place of them.
class Base {
	protected count = 1;
	get size() {
		return this.count;
	}
	set size(n: number) {
		this.count = n;
	}
	get name() {
		return "base";
	}
	hello() {
		return `${this.name} ${this.size}`;
	}
}
class Doubled extends Base {
	get size() {
		return super.size * 2;
	}
	set size(n: number) {
		super.size = n + 1;
	}
	get name() {
		return `doubled ${super.name}`;
	}
}
const doubled: Base = new Doubled();
doubled.size = 4;
print(doubled.size, doubled.name, doubled.hello());
class Deeper extends Doubled {
	extra = "extra";
}
const deeper = new Deeper();
deeper.size = 2;
print(deeper.size, deeper.hello(), deeper.extra);

// An override of one half takes the place of both.
class Readonly_ extends Base {
	get size() {
		return 99;
	}
}
const fixed: Base = new Readonly_();
try {
	fixed.size = 5;
	print("written");
} catch {
	print("refused");
}
print(fixed.size);

// `this` is the instance that was read, and a getter may throw.
class Shape {
	get area(): number {
		throw "no area";
	}
	get kind() {
		return `shape ${this.label()}`;
	}
	label() {
		return "plain";
	}
}
class Square extends Shape {
	label() {
		return "square";
	}
}
const square: Shape = new Square();
print(square.kind);
try {
	print(square.area);
} catch (e) {
	print("caught", e);
}

// An abstract getter is what the class that extends it says.
abstract class Named {
	abstract get title(): string;
	greet() {
		return `hello ${this.title}`;
	}
}
class Person extends Named {
	get title() {
		return "Ada";
	}
}
class Plain extends Named {
	title = "field";
}
print(new Person().greet(), new Plain().greet());

// An abstract class with a getter of its own.
abstract class Counted {
	protected n = 3;
	get twice() {
		return this.n * 2;
	}
}
class One extends Counted {}
print(new One().twice);

// Through a function that makes a class, which does not say what it extends.
type Made = new (...args: never[]) => object;
function loud<T extends Made>(made: T) {
	return class extends (made as Made) {
		shout() {
			return "!";
		}
	} as unknown as T;
}
const Loud = loud(Meter);
const loudMeter = new Loud();
loudMeter.value = 50;
print(loudMeter.value, loudMeter.describe(), loudMeter instanceof Meter);

// Names that are worked out.
const key = "computed";
const other = "also";
class Computed {
	private held = 1;
	get [key]() {
		return this.held;
	}
	set [key](n: number) {
		this.held = n;
	}
	get [other]() {
		return "also";
	}
	get "with space"() {
		return "space";
	}
}
const computed = new Computed();
computed[key] += 2;
print(computed[key], computed[other], computed["with space"], computed.computed);

// The getter of a function is called, and then what it gives.
class Calls {
	private n = 0;
	get next(): () => number {
		this.n += 1;
		const n = this.n;
		return () => n;
	}
}
const calls = new Calls();
print(calls.next(), calls.next());

// A getter that is read for nothing runs all the same.
class Told {
	get told() {
		print("told");
		return 1;
	}
}
new Told().told;

// `toString` and what is `instanceof`.
class Texted {
	get tag() {
		return "t";
	}
	toString() {
		return `Texted ${this.tag}`;
	}
}
print(tostring(new Texted()), new Texted() instanceof Texted);
