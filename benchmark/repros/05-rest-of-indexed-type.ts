// `Events[K]`, with `Events extends { [name: string]: unknown[] }` and `K extends keyof Events`, is
// an array: its constraint goes through the string index signature (`keyof` of a type with a
// string index is `string | number`, never `symbol`). Bloodmoon 7b315d8 reports TS2344 on
// `Listener<Events[K]>`, TS2370 on the rest parameter, and TS2488 and TS2345 on the spread.
type Listener<A extends unknown[]> = (...args: A) => void;

export class EventBus<Events extends { [name: string]: unknown[] }> {
	on<K extends keyof Events>(name: K, listener: Listener<Events[K]>) {
		print(name, listener);
	}

	emit<K extends keyof Events>(name: K, ...args: Events[K]) {
		const fire = (...rest: Events[K]) => print(name, rest.size());
		fire(...args);
	}
}
