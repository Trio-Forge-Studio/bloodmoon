abstract class Animal {
	constructor(public name: string) {}
}
class Dog extends Animal {
	bark() {
		return `${this.name} barks`;
	}
}
class Puppy extends Dog {
	size = 1;
}
class Cat extends Animal {
	lives = 9;
}
class Crate<T> {
	constructor(public held: T) {}
}
interface Named {
	name: string;
}

function describe(value: unknown) {
	if (value instanceof Puppy) return `puppy ${value.size}`;
	if (value instanceof Dog) return value.bark();
	if (!(value instanceof Animal)) return "no animal";
	return value.name;
}

function lives(animal: Dog | Cat | undefined) {
	if (animal instanceof Dog) return 1;
	return animal ? animal.lives : 0;
}

function named(value: Named) {
	return value instanceof Dog ? value.bark() : value.name;
}

function open(value: Crate<string> | string) {
	return value instanceof Crate ? value.held : value;
}

function same(kind: typeof Dog | typeof Cat, value: { pet: Animal }) {
	if (value.pet instanceof kind && value.pet instanceof Cat) {
		return value.pet.lives;
	}
	return value.pet instanceof kind;
}

let calls = 0;
function fresh() {
	calls += 1;
	return new Puppy(`p${calls}`);
}

const pets = [new Dog("Rex"), new Puppy("Bit"), new Cat("Tom")];
for (const pet of pets) print(describe(pet), named(pet), same(Cat, { pet }), same(Dog, { pet }));
print(describe(1), describe(undefined), describe({ name: "x" }));
print(lives(undefined), lives(new Cat("a")), lives(new Dog("b")));
print(open("a"), open(new Crate("b")));
print(fresh() instanceof Dog, fresh() instanceof (calls > 1 ? Puppy : Dog), calls);
