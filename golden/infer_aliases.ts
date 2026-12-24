// Uses of one alias of a function type fit when their arguments do.
interface Info {
	id: string;
}
type Middleware<F extends Callback> = (
	info: Info,
	process: (params: Parameters<F>, back?: (value: ReturnType<F>) => unknown) => void,
) => (...params: Parameters<F>) => void;

interface Pair<F extends Callback> {
	Send: Middleware<F>;
	Recv: Middleware<F>;
}

const pass: Middleware<Callback> =
	(info, process) =>
	(...params) => {
		print(info.id);
		process(params);
	};

function pair<F extends Callback>(given: { Send?: Middleware<F> }): Pair<F> {
	const { Send = pass } = given;
	return { Send, Recv: pass };
}

// A list of what follows from each item of another list.
type System<A extends unknown[]> = (...args: A) => void;
interface Config<A extends unknown[]> {
	args?: A;
	runIf?: () => boolean;
}

function chain<T extends unknown[][]>(systems: {
	[K in keyof T]: [] extends T[K]
		? System<T[K]> | [System<T[K]>, Config<NoInfer<T[K]>>]
		: [System<T[K]>, Config<NoInfer<T[K]>>];
}) {
	for (const system of systems as unknown as Array<System<[number]> | [System<[number]>, Config<[number]>]>) {
		if (typeIs(system, "function")) {
			system(0);
		} else {
			const [run, config] = system;
			if (!config.runIf || config.runIf()) run(...(config.args ?? [0]));
		}
	}
}

// Mapped twice, it is a list all the same.
type Values<T> = { [K in keyof T]: T[K] extends { value: infer V } ? V : never };
type Maybe<T extends unknown[]> = { [K in keyof T]: T[K] | undefined };
type First<T extends unknown[]> = T[0];
function first<T extends Array<{ value: unknown }>>(...given: T): First<Maybe<Values<T>>> {
	return given[0]?.value as First<Maybe<Values<T>>>;
}

// A signal that sends anything can stand for one that sends nothing.
class Signal<P extends unknown[] = []> {
	private readonly held: Array<(...args: P) => void> = [];
	public Connect(callback: (...args: P) => void) {
		this.held.push(callback);
	}
	public Fire(...args: P) {
		for (const callback of this.held) callback(...args);
	}
}
interface Entry {
	signal: Signal;
}
function register<P extends unknown[]>(entries: Entry[], signal: Signal<P>) {
	entries.push({ signal });
	return entries.size();
}

export function aliases() {
	const both = pair<(a: number) => string>({});
	both.Send({ id: "one" }, params => print(params[0]))(4);
	both.Recv({ id: "two" }, params => print(params[0]))(5);

	chain([() => print("bare"), [(a: number) => print("given", a), { args: [3] }]]);
	chain([[() => print("never"), { runIf: () => false }]]);
	print(first({ value: 1 }, { value: "b" }));

	const signal = new Signal<[a: number, b: string]>();
	signal.Connect((a, b) => print(a, b));
	print(register([], signal));
	signal.Fire(1, "c");
}
