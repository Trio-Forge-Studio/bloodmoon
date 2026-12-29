export default class Box<T extends defined> {
	constructor(private readonly value: T) {}

	public open(): T {
		return this.value;
	}
}
