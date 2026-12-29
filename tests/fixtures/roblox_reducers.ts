// A reducer store with typed actions, selectors and middleware.
type Reducer<S, A extends { type: string }> = (state: Readonly<S>, action: A) => S;
type ActionMap = { add: { id: string; amount: number }; remove: { id: string }; clear: {} };
type Action = { [K in keyof ActionMap]: { type: K } & ActionMap[K] }[keyof ActionMap];
type Handlers<S> = { [K in keyof ActionMap]: (state: Readonly<S>, action: Extract<Action, { type: K }>) => S };
interface Bag { items: Record<string, number>; count: number }
function reducer<S extends object>(first: S, handlers: Handlers<S>): Reducer<S | undefined, Action> {
	return (state = first as never, action) => {
		const run = handlers[action.type] as (s: Readonly<S>, a: Action) => S;
		return run(state as S, action);
	};
}
const bag = reducer<Bag>({ items: {}, count: 0 }, {
	add: (s, { id, amount }) => ({ ...s, items: { ...s.items, [id]: (s.items[id] ?? 0) + amount }, count: s.count + amount }),
	remove: (s, a) => { const items = { ...s.items }; const had = items[a.id] ?? 0; delete items[a.id]; return { items, count: s.count - had }; },
	clear: () => ({ items: {}, count: 0 }),
});
class Store<S extends object, A extends { type: string }> {
	private state: S;
	private readonly watchers: Array<(now: Readonly<S>, was: Readonly<S>) => void> = [];
	constructor(private readonly reduce: Reducer<S, A>, first: S, private readonly before: ReadonlyArray<(a: A, now: Readonly<S>) => A | undefined> = []) { this.state = first; }
	dispatch(action: A) {
		let current: A | undefined = action;
		for (const step of this.before) { if (!current) return false; current = step(current, this.state); }
		if (!current) return false;
		const was = this.state;
		this.state = this.reduce(was, current);
		for (const w of this.watchers) w(this.state, was);
		return true;
	}
	select<R>(pick: (s: Readonly<S>) => R): R;
	select<K extends keyof S>(key: K): S[K];
	select(by: unknown) { return typeIs(by, "function") ? (by as (s: S) => unknown)(this.state) : this.state[by as keyof S]; }
	watch<R>(pick: (s: Readonly<S>) => R, f: (now: R, was: R) => void) {
		this.watchers.push((now, was) => { const a = pick(now), b = pick(was); if (a !== b) f(a, b); });
		return this;
	}
}
const store = new Store<Bag, Action>(bag as Reducer<Bag, Action>, { items: {}, count: 0 }, [(a, s) => (a.type === "add" && s.count > 10 ? undefined : a)]);
store.watch((s) => s.count, (n, w) => print(n - w));
store.dispatch({ type: "add", id: "sword", amount: 3 }); store.dispatch({ type: "remove", id: "sword" }); store.dispatch({ type: "clear" });
print(store.select("count") + store.select((s) => s.count), store.select("items").sword);
export type StateOf<T> = T extends Store<infer S, infer _> ? S : never;
export const snapshot = (s: StateOf<typeof store>) => s.count;
