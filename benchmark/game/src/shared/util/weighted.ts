import { Rng } from "./random";

export interface Weighted<T extends defined> {
	readonly value: T;
	readonly weight: number;
}

/** Picks values in proportion to their weights. */
export class WeightedTable<T extends defined> {
	private readonly entries: Weighted<T>[] = [];
	private total = 0;

	constructor(entries?: ReadonlyArray<Weighted<T>>) {
		if (entries) for (const entry of entries) this.add(entry.value, entry.weight);
	}

	add(value: T, weight: number): this {
		if (weight <= 0) return this;
		this.entries.push({ value, weight });
		this.total += weight;
		return this;
	}

	size() {
		return this.entries.size();
	}

	pick(rng: Rng): T | undefined {
		if (this.total <= 0) return undefined;
		let roll = rng.next() * this.total;
		for (const entry of this.entries) {
			roll -= entry.weight;
			if (roll < 0) return entry.value;
		}
		return this.entries[this.entries.size() - 1]?.value;
	}

	probabilityOf(test: (value: T) => boolean): number {
		if (this.total <= 0) return 0;
		let matching = 0;
		for (const entry of this.entries) if (test(entry.value)) matching += entry.weight;
		return matching / this.total;
	}
}
