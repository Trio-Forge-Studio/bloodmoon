// `roblox_state` without what only a screen knows, so that it can run.
type Listener<T> = (value: T, old: T) => void;
interface Source<T> { get(): T; subscribe(f: Listener<T>): () => void }
class State<T> implements Source<T> {
	private readonly listeners = new Set<Listener<T>>();
	constructor(protected value: T) {}
	get() { return this.value; }
	set(given: T | ((old: T) => T)) {
		const old = this.value;
		this.value = typeIs(given, "function") ? (given as (old: T) => T)(old) : given;
		if (old !== this.value) for (const f of this.listeners) task.defer(f, this.value, old);
	}
	subscribe(f: Listener<T>) { this.listeners.add(f); return () => { this.listeners.delete(f); }; }
	map<U>(f: (v: T) => U): Source<U> { const s = new State(f(this.value)); this.subscribe((v) => s.set(() => f(v))); return s; }
}
function combine<S extends Record<string, Source<unknown>>, R>(sources: S, f: (v: { [K in keyof S]: S[K] extends Source<infer V> ? V : never }) => R) {
	const read = () => { const out: Record<string, unknown> = {}; for (const [k, s] of pairs(sources as Record<string, Source<unknown>>)) out[k] = s.get(); return f(out as never); };
	const out = new State(read());
	for (const [, s] of pairs(sources as Record<string, Source<unknown>>)) s.subscribe(() => out.set(read));
	return out;
}
function property<I extends Instance, K extends InstancePropertyNames<I>>(i: I, k: K): Source<I[K]> {
	const s = new State(i[k]);
	i.GetPropertyChangedSignal(k as never).Connect(() => s.set(() => i[k]));
	return s;
}
type Bound<I extends Instance> = { [K in keyof WritableInstanceProperties<I>]?: WritableInstanceProperties<I>[K] | Source<WritableInstanceProperties<I>[K]> };
function bind<I extends Instance>(i: I, props: Bound<I>) {
	for (const [k, v] of pairs(props as never as Record<string, unknown>)) {
		if (typeIs(v, "table") && "subscribe" in v) { const s = v as unknown as Source<unknown>; (i as never as Record<string, unknown>)[k] = s.get(); s.subscribe((x) => { (i as never as Record<string, unknown>)[k] = x; }); }
		else (i as never as Record<string, unknown>)[k] = v;
	}
	return i;
}
const coins = new State(5);
const name = new State<string | undefined>(undefined);
const label = bind(new Instance("TextLabel"), { Text: combine({ coins, name }, ({ coins: c, name: n }) => `${n ?? "?"}: ${c}`), TextColor3: coins.map((c) => (c > 0 ? new Color3(0, 1, 0) : new Color3(1, 0, 0))), Size: UDim2.fromOffset(1, 2) });
coins.set((c) => c + 1); coins.set(3); name.set("ada");
property(label, "Text").subscribe((v, o) => print(`${o} is ${v}`));
print(label.Text.upper(), label.TextColor3.R, label.Size.X.Offset);
task.wait(1);
print(label.Text.upper(), label.TextColor3.R);
coins.set(0); task.wait(1);
print(label.Text, label.TextColor3.R);
