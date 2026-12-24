export function delay(seconds: number): Promise<void> {
	return Promise.delay(seconds).then(() => undefined);
}

/** Tries `attempt` up to `times` times, waiting longer after each failure. */
export async function retry<T>(attempt: () => Promise<T>, times: number, backoff = 1): Promise<T> {
	let lastError: unknown;
	for (let i = 0; i < times; i++) {
		try {
			const value = await attempt();
			return value as T;
		} catch (e) {
			lastError = e;
			if (i < times - 1) await delay(backoff * 2 ** i);
		}
	}
	throw lastError;
}

export function withTimeout<T>(promise: Promise<T>, seconds: number, reason = "timed out"): Promise<T> {
	return Promise.race([promise, Promise.delay(seconds).then((): T => error(reason))]);
}

export async function settleAll<T extends defined>(promises: ReadonlyArray<Promise<T>>) {
	const results = await Promise.allSettled(promises as Promise<T>[]);
	return results.map((result) => result === Promise.Status.Resolved);
}
