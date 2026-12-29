// With `strictBindCallApply`, `noImplicitThis` and `strictBuiltinIteratorReturn` off.
type BuiltinIteratorReturn = intrinsic;
export const last: BuiltinIteratorReturn = "any";

/** `this` has the type a function asks for all the same. */
interface Counter {
	count: number;
	step(this: Counter): number;
}
export const counter: Counter = {
	count: 0,
	step() {
		this.count += 1;
		return this.count;
	},
};
print(counter.step(), counter.step());

class Held {
	private value = 5;
	read() {
		const inner = () => this.value;
		return inner();
	}
}
print(new Held().read());

declare global {
	interface Function {
		shared: string;
	}
}
export type Shared = (typeof print)["shared"];
