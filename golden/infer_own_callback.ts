// Variables that the callback of their own call uses. What a callback returns is only asked where
// it tells something.

class Signal<T> {
	private readonly callbacks = new Set<(value: T) => void>();
	public Connect(callback: (value: T) => void) {
		this.callbacks.add(callback);
		return { Disconnect: () => void this.callbacks.delete(callback) };
	}
	public Fire(value: T) {
		for (const callback of [...this.callbacks]) callback(value);
	}
	public count() {
		return this.callbacks.size();
	}
}

declare function listen<T>(signal: Signal<T>, callback: (value: T) => void): () => void;

function on<T>(signal: Signal<T>, callback: (value: T) => void): () => void {
	const connection = signal.Connect(callback);
	return () => connection.Disconnect();
}

function start<A extends unknown[]>(callback: (...args: A) => void, ...args: A): { stop: () => void } {
	return { stop: () => print("stopped", ...args) };
}

const numbers = new Signal<number>();

const off = on(numbers, (value: number) => off());
const offAgain = on(numbers, (value) => offAgain());
const started = start((value: number) => started.stop(), 5);

export function timers() {
	const later = task.delay(1, () => task.cancel(later));
	const soon = task.spawn((value: number) => print(soon, value), 5);
	const routine = coroutine.create(() => coroutine.status(routine));
	const never = listen(numbers, (value) => never());
	return [later, soon, routine];
}

export class Clock {
	private readonly off = on(numbers, () => this.off());
	private readonly tick = task.delay(1, () => task.cancel(this.tick));
}

export const again = (): thread => task.delay(1, () => again());
export function repeats() {
	return task.delay(1, () => repeats());
}

// `Function` beside another function is called as that one, and gives `any`.
export function call(run: Function | ((value: number) => number)): number {
	return run(1);
}

type Tagged<T extends string | number> = { field: `a${T}` };
const tagged = (value: Tagged<number>): Tagged<string> => value;

export function run() {
	print(numbers.count());
	numbers.Fire(1);
	print(numbers.count());
	started.stop();
	print(call((value: number) => value + 1), tagged({ field: "a1" }).field);
}
