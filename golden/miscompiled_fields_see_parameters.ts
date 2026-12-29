// The value of a field is worked out inside the constructor in Luau, so a parameter hides what has its name outside.
const speed = 42;
class Car {
	top = speed;
	later = () => speed;
	constructor(speed: number) {
		print("given:", speed);
	}
}
const car = new Car(11);
print("top:", car.top);
print("later:", car.later());
class Kept {
	top = speed;
	constructor(readonly speed: number) {}
}
const kept = new Kept(12);
print("a parameter that is a field:", kept.top, kept.speed);
class Other {
	top = speed;
	constructor(readonly other: number) {}
}
print("another name:", new Other(13).top);
export {};
