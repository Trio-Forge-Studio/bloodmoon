// A method of a class behind a type that has a function: it is called without its object.
class Adds {
	private by = 1;
	run(n: number) {
		return this === undefined ? "no object" : `${n + this.by}`;
	}
}
interface Runs {
	run: (n: number) => string;
}
const direct = new Adds();
print(direct.run(1));
const hidden: Runs = direct;
const [ok, said] = pcall(() => hidden.run(1));
print(ok, said);
