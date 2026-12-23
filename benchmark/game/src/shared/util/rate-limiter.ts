/** A token bucket per key: `burst` requests at once, refilled at `perSecond`. */
export class RateLimiter<K> {
	private readonly buckets = new Map<K, { tokens: number; updated: number }>();

	constructor(
		private readonly perSecond: number,
		private readonly burst: number,
		private readonly clock: () => number = os.clock,
	) {}

	take(key: K, cost = 1): boolean {
		const at = this.clock();
		let bucket = this.buckets.get(key);
		if (!bucket) {
			bucket = { tokens: this.burst, updated: at };
			this.buckets.set(key, bucket);
		}
		bucket.tokens = math.min(this.burst, bucket.tokens + (at - bucket.updated) * this.perSecond);
		bucket.updated = at;
		if (bucket.tokens < cost) return false;
		bucket.tokens -= cost;
		return true;
	}

	forget(key: K) {
		this.buckets.delete(key);
	}
}
