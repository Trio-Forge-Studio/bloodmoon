export function told(first, second?, ...rest) {
	print("told");
}
told(1, "a", true);
let later;
later = 5;
let nothing = undefined;
nothing = undefined;
const list = [] as Array<number>;
list.push(1);
export class Held {
	field;
	static whole;
	known = 1;
	constructor() {
		this.field = 1;
	}
	method(arg) {
		print("method");
	}
}
new Held().method(new Held().known);
const take = ({ a, b }) => 1;
take({ a: 1, b: 2 });
const loops = () => loops;
loops();
interface Callable {
	(value: string): void;
	(value: number): void;
}
const called: Callable = value => print("called");
called(1);
export type Mapped = { [K in "a" | "b"] };
declare function gives(x);
export type Given = ReturnType<typeof gives>;
print(nothing, list);
