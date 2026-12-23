// `T | T` is `T`.
export function withTimeout<T>(promise: Promise<T>, seconds: number): Promise<T> {
	return Promise.race([promise, Promise.delay(seconds).then((): T => error("timed out"))]);
}
