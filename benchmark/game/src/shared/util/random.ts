/** A seeded random source, so that drops and shop rotations can be replayed from a seed. */
export class Rng {
	private state: number;

	constructor(seed: number) {
		this.state = seed % 2147483647;
		if (this.state <= 0) this.state += 2147483646;
	}

	/** A number in [0, 1). */
	next(): number {
		this.state = (this.state * 16807) % 2147483647;
		return (this.state - 1) / 2147483646;
	}

	integer(min: number, max: number): number {
		return min + math.floor(this.next() * (max - min + 1));
	}

	chance(probability: number): boolean {
		return this.next() < probability;
	}

	pick<T extends defined>(list: ReadonlyArray<T>): T | undefined {
		if (list.isEmpty()) return undefined;
		return list[this.integer(0, list.size() - 1)];
	}

	shuffle<T extends defined>(list: ReadonlyArray<T>): T[] {
		const copy = [...list];
		for (let i = copy.size() - 1; i > 0; i--) {
			const j = this.integer(0, i);
			const swap = copy[i];
			copy[i] = copy[j];
			copy[j] = swap;
		}
		return copy;
	}

	sample<T extends defined>(list: ReadonlyArray<T>, count: number): T[] {
		const shuffled = this.shuffle(list);
		const taken = new Array<T>();
		for (let i = 0; i < math.min(count, shuffled.size()); i++) taken.push(shuffled[i]);
		return taken;
	}

	fork(): Rng {
		return new Rng(this.integer(1, 2147483646));
	}
}

export function hashString(text: string): number {
	let hash = 5381;
	for (let i = 1; i <= text.size(); i++) {
		hash = (hash * 33 + string.byte(text, i)[0]) % 2147483647;
	}
	return hash;
}
