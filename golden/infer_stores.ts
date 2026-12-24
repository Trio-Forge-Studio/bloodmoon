// Generic code as games have it: reducers, stores and records that may lack any key.
type Action<T extends string = string, P = unknown> = { type: T; payload: P };
type Reducer<S, A extends Action> = (state: S, action: A) => S;
type Handlers<S, M extends Record<string, unknown>> = { [K in keyof M & string]: (state: S, payload: M[K]) => S };
type ActionsOf<M> = { [K in keyof M & string]: Action<K, M[K]> }[keyof M & string];

function createReducer<S, M extends Record<string, unknown>>(
	initial: S,
	handlers: Handlers<S, M>,
): Reducer<S | undefined, ActionsOf<M>> {
	return (state = initial, action) => {
		const f = handlers[action.type as keyof M & string] as ((s: S, p: unknown) => S) | undefined;
		return f ? f(state, action.payload) : state;
	};
}

function starting<S>(initial: S, step: (s: S) => S): (s: S | undefined) => S {
	return (state = initial) => step(state);
}

class Listeners<E extends { [K in keyof E]: (...args: never[]) => void }> {
	private held: { [K in keyof E]?: Array<E[K]> } = {};
	names: Partial<Record<keyof E, string>> = {};

	on<K extends keyof E>(key: K, f: E[K]) {
		const list = (this.held[key] ??= new Array<E[K]>());
		list.push(f);
		return list.size();
	}

	fire<K extends keyof E>(key: K, ...args: Parameters<E[K]>) {
		this.held[key]?.forEach(f => (f as unknown as (...given: unknown[]) => void)(...(args as unknown[])));
	}
}

export function reducers() {
	const counter = createReducer<number, { add: number; reset: undefined; name: string }>(1, {
		add: (s, n) => s + n,
		reset: () => 0,
		name: (s, n) => s + n.size(),
	});
	const after = starting(5, s => s + 1);
	return [
		counter(undefined, { type: "add", payload: 2 }),
		counter(4, { type: "name", payload: "abc" }),
		counter(4, { type: "reset", payload: undefined }),
		after(undefined),
		after(1),
	];
}

export function listeners() {
	const out = new Array<string>();
	const all = new Listeners<{ join: (name: string, n: number) => void; tick: () => void }>();
	out.push(`${all.on("join", (name, n) => out.push(name + n))}`);
	all.names.tick = "Tick";
	all.fire("join", "a", 1);
	all.fire("tick");
	out.push(all.names.tick ?? "none");
	return out;
}

class Square {
	constructor(private side: number) {}
	area() {
		return this.side * this.side;
	}
}

class Label {
	constructor(
		private text: string,
		private times = 1,
	) {}
	area() {
		return this.text.size() * this.times;
	}
}

const shapes = { square: Square, label: Label };
type Shapes = typeof shapes;

function create<K extends keyof Shapes>(kind: K, ...rest: ConstructorParameters<Shapes[K]>) {
	const make = shapes[kind] as unknown as new (...rest: defined[]) => InstanceType<Shapes[K]>;
	return new make(...(rest as defined[]));
}

type Event = { kind: "hit"; damage: number } | { kind: "say"; text: string };
type ByKind = { [E in Event as E["kind"]]: (event: E) => string };

const handlers: ByKind = {
	hit: event => `hit ${event.damage}`,
	say: event => `say ${event.text}`,
};

const verbs = {
	add: (a: number, b: number) => a + b,
	size: (text: string) => text.size(),
};

function send<K extends keyof typeof verbs>(verb: K, ...rest: Parameters<(typeof verbs)[K]>) {
	return (verbs[verb] as unknown as (...rest: defined[]) => number)(...(rest as defined[]));
}

export function renamed() {
	return [
		create("square", 3).area(),
		create("label", "abc").area(),
		create("label", "abc", 2).area(),
		send("add", 1, 2),
		send("size", "four"),
		handlers.hit({ kind: "hit", damage: 3 }),
		handlers.say({ kind: "say", text: "hello" }),
	];
}
