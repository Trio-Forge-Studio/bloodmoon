type Fn = (...args: never[]) => unknown;
type Args<F> = F extends (...args: infer A) => unknown ? A : never;
interface Sender<F> {
	readonly fire: (...args: Args<F>) => void;
}
type Senders<In> = { readonly [K in keyof In]: Sender<In[K]> };
interface Events {
	hit(amount: number): void;
	named(name: string): string;
}

/** The bound lists the keys of the parameter it is for. */
export function senders<In extends { [K in keyof In]: Fn }>(names: ReadonlyArray<keyof In & string>): Senders<In> {
	const made: Record<string, object> = {};
	for (const name of names) made[name] = { fire: (...args: unknown[]) => print(name, ...args) };
	return made as unknown as Senders<In>;
}
export function get<In extends { [K in keyof In]: Fn }, K extends keyof In>(from: In, key: K): In[K] {
	const { ...rest } = from;
	print(key in rest);
	return from[key];
}
const events = senders<Events>(["hit", "named"]);
events.hit.fire(3);
events.named.fire("a");
print(get({ add: (a: number, b: number) => a + b }, "add")(1, 2));

/** Two such parameters, whose members are read together. */
export function both<In extends { [K in keyof In]: Fn }, Out extends { [K in keyof Out]: Fn }>(a: In, b: Out): In & Out {
	return { ...a, ...b };
}
const joined = both({ a: () => 1 }, { b: (x: number) => x * 2 });
print(joined.a(), joined.b(2));

export function has<T extends object, K extends keyof T>(from: T, key: K) {
	return key in from;
}
print(has({ a: 1 }, "a"));
