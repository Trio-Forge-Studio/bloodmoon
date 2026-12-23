/** Remembers when each key may act again. */
export class Cooldowns<K> {
	private readonly readyAt = new Map<K, number>();

	constructor(private readonly clock: () => number = os.clock) {}

	ready(key: K): boolean {
		const at = this.readyAt.get(key);
		return at === undefined || this.clock() >= at;
	}

	remaining(key: K): number {
		const at = this.readyAt.get(key);
		return at === undefined ? 0 : math.max(0, at - this.clock());
	}

	/** Starts the cooldown if it is ready, and says whether it was. */
	tryUse(key: K, seconds: number): boolean {
		if (!this.ready(key)) return false;
		this.readyAt.set(key, this.clock() + seconds);
		return true;
	}

	reset(key: K) {
		this.readyAt.delete(key);
	}

	clear() {
		this.readyAt.clear();
	}
}
