// `constructor(private speed: number)` sets `this.speed` before the fields, so a method that a field calls finds it. In JavaScript the
// fields come first.
let count = 0;
const step = () => (count += 1);

class Car {
	top = this.compute();
	made = step();
	constructor(
		private speed?: number,
		readonly number = step(),
	) {}
	compute() {
		return this.speed === undefined ? "nothing" : `speed ${this.speed}`;
	}
}
print(new Car(11).top);
// Then what the parameters start with stays before the fields too.
const second = new Car(12);
print(second.number, second.made);

class Late {
	read = () => this.speed;
	constructor(private speed: number) {}
}
print(new Late(13).read());
