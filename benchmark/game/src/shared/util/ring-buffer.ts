/** Keeps the last `capacity` values pushed. */
export class RingBuffer<T extends defined> {
	private readonly values = new Array<T>();
	private start = 0;

	constructor(private readonly capacity: number) {}

	push(value: T) {
		if (this.values.size() < this.capacity) {
			this.values.push(value);
		} else {
			this.values[this.start] = value;
			this.start = (this.start + 1) % this.capacity;
		}
	}

	toArray(): T[] {
		const out = new Array<T>();
		for (let i = 0; i < this.values.size(); i++) out.push(this.values[(this.start + i) % this.values.size()]);
		return out;
	}

	average(this: RingBuffer<number>): number {
		const size = this.values.size();
		if (size === 0) return 0;
		let total = 0;
		for (const value of this.values) total += value;
		return total / size;
	}

	size() {
		return this.values.size();
	}
}
