import Signal from "@rbxts/goodsignal";

export type Listener<A extends unknown[]> = (...args: A) => void;

/** A signal that also remembers the last value it fired, for those who connect late. */
export class ValueSignal<T> {
	private readonly signal = new Signal<(value: T, previous: T) => void>();

	constructor(private value: T) {}

	get(): T {
		return this.value;
	}

	set(value: T) {
		if (value === this.value) return;
		const previous = this.value;
		this.value = value;
		this.signal.Fire(value, previous);
	}

	update(map: (value: T) => T) {
		this.set(map(this.value));
	}

	observe(listener: (value: T, previous: T) => void) {
		listener(this.value, this.value);
		return this.signal.Connect(listener);
	}

	connect(listener: (value: T, previous: T) => void) {
		return this.signal.Connect(listener);
	}

	destroy() {
		this.signal.DisconnectAll();
	}
}

/** Several named signals with typed arguments, one object to pass around. */
export class EventBus<Events extends { [name: string]: unknown[] }> {
	private readonly signals = new Map<keyof Events, Signal<(...args: never[]) => void>>();

	on<K extends keyof Events>(name: K, listener: Listener<Events[K]>) {
		let signal = this.signals.get(name);
		if (!signal) {
			signal = new Signal();
			this.signals.set(name, signal);
		}
		return signal.Connect(listener as unknown as (...args: never[]) => void);
	}

	emit<K extends keyof Events>(name: K, ...args: Events[K]) {
		const signal = this.signals.get(name) as unknown as Signal<(...args: Events[K]) => void> | undefined;
		signal?.Fire(...args);
	}

	clear() {
		for (const [, signal] of this.signals) signal.DisconnectAll();
		this.signals.clear();
	}
}
