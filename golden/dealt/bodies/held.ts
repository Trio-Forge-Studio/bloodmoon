export class Held<T> {
	constructor(public value: T) {}
	// Its type comes from its body.
	get() {
		return this.value;
	}
}
