// How libraries for Roblox type what they pass on.

type Params<T> = T extends unknown[] ? T : [T];
type Callback<T> = (...args: Params<T>) => unknown;

export class Signal<T extends unknown[] | unknown> {
	private list = new Array<Callback<T>>();

	connect(callback: Callback<T>) {
		this.list.push(callback);
	}

	relay(callback: Callback<T>) {
		this.connect((...args) => callback(...args));
	}

	fire(...args: Params<T>) {
		for (const f of this.list) f(...args);
	}
}

function create<T extends unknown[] = []>() {
	const list = new Array<(...args: T) => void>();
	return {
		fire(...args: T) {
			for (const f of list) f(...args);
		},
		all() {
			return list;
		},
	};
}
type Made = ReturnType<typeof create>;
const made: Made = create();
const size = (m: Made) => m.all().size();

type Lifecycle<T> = (...args: Parameters<T>) => void;
class Life<T extends Lifecycle<T>> {
	private callbacks = new Array<T>();
	fire: (...args: Parameters<T>) => void;

	constructor(both: boolean) {
		this.fire = both ? (...args) => this.each(...args) : (...args) => this.first(...args);
	}

	private each(...args: Parameters<T>) {
		for (const c of this.callbacks) c(...args);
	}

	private first(...args: Parameters<T>) {
		this.callbacks[0](...args);
	}

	register(callback: T) {
		this.callbacks.push(callback);
	}
}

class Attributes<T extends Record<string, string | number>> {
	constructor(private held: T) {}

	private change(key: string, value: string | number | undefined) {
		return value !== undefined && key !== "";
	}

	set<K extends keyof T>(key: K, value: T[K]) {
		if (!this.change(key as string, value)) return false;
		this.held[key] = value;
		return true;
	}

	get<K extends keyof T>(key: K) {
		return this.held[key];
	}
}

function once<T extends new () => InstanceType<T>>(c: T) {
	const held = c as Record<string, unknown>;
	if (held["single"] === undefined) held["single"] = new c();
	return held["single"] as InstanceType<T>;
}

class Service {
	calls = 0;
}

const signal = new Signal<[string, number]>();
signal.connect((name, n) => print(name, n));
signal.relay((name) => print("relayed", name));
signal.fire("a", 1);
const lone = new Signal<number>();
lone.connect((n) => print(n + 1));
lone.fire(2);

made.all().push(() => print("made"));
made.fire();
print(size(made));

const life = new Life<(name: string) => void>(true);
life.register((name) => print("first", name));
life.register((name) => print("second", name));
life.fire("x");

const attributes = new Attributes({ a: 1, b: "b" });
print(attributes.set("a", 5), attributes.get("a"), attributes.get("b"));

once(Service).calls += 1;
print(once(Service).calls, 1 << 2 << 1);
