// A method of a class behind a type that has a function: it is called without its object. This is refused where the program shows both. Here
// the value may be one of two, and only one of them has the method.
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
const plain: Runs = { run: (n) => `${n}` };
function pick(first: boolean): Adds | Runs {
	return first ? direct : plain;
}
const hidden: Runs = pick(true);
const [ok, said] = pcall(() => hidden.run(1));
print(ok, said);
