// Spreads of what a type parameter stands for, in rest parameters, arrays and tuples, and the
// members of a record whose keys wait for a call.
type Kind = { type: "a"; at: number } | { type: "b"; at: number; more: string };
type Bare = Kind extends infer E ? (E extends Kind ? Omit<E, "at"> : never) : never;

function pair<A extends unknown[], B extends unknown[]>(a: [...A], b: [...B]): [...A, ...B] {
	return [...a, ...b];
}

function bind<A extends unknown[], B extends unknown[], R>(f: (...args: [...A, ...B]) => R, ...a: A) {
	return (...b: B) => f(...([...a, ...b] as [...A, ...B]));
}

function copies<T extends unknown[], M extends { [name: string]: number[] }, K extends keyof M>(a: T, m: M, key: K) {
	const one = [...a];
	const two = [...m[key]];
	const three: [...T] = [...a];
	const four = pair(a, [1, "x"]);
	const [head, ...tail] = a;
	return one.size() + two[0] + three.size() + four.size() + tail.size() + (head === "h" ? 100 : 0);
}

class Bus<Events extends { [name: string]: unknown[] }> {
	private readonly all = new Map<keyof Events, Array<(...args: never[]) => void>>();

	on<K extends keyof Events>(name: K, f: (...args: Events[K]) => void) {
		const list = this.all.get(name) ?? [];
		list.push(f as never);
		this.all.set(name, list);
	}

	fire<K extends keyof Events>(name: K, ...args: Events[K]) {
		const copy = [...args];
		for (const f of this.all.get(name) ?? []) (f as unknown as (...given: Events[K]) => void)(...args);
		return copy.size();
	}
}

// A string is no tuple, and a tuple no record, so neither says what the other's `T` is.
type Held<T> = T | [T, Held<T>] | { more: Held<T> };

function held<T extends defined>(x: Held<T>, out: T[] = []): T[] {
	if (!typeIs(x, "table")) {
		out.push(x as T);
	} else if ("more" in (x as object)) {
		held((x as { more: Held<T> }).more, out);
	} else {
		const [first, rest] = x as [T, Held<T>];
		out.push(first);
		held(rest, out);
	}
	return out;
}

export function helds() {
	const one = held("a");
	const two = held({ more: { more: "b" } });
	const three = held(["c", ["d", "e"]]);
	return [one[0].size(), two[0].upper(), three.map(x => x.upper()).join("")];
}

interface Tree {
	value: number;
	kids: Tree[];
	up?: Tree;
}

function same<T>(x: T, f: (v: T) => void): T {
	f(x);
	return x;
}

export function spreads() {
	const add = bind((a: number, b: string, c: number) => `${a}${b}${c}`, 1, "-");
	return [add(2), copies(["h", 2, 3], { k: [7, 8] }, "k")];
}

export function events() {
	const out = new Array<string>();
	const bus = new Bus<{ hit: [number, string]; miss: [] }>();
	bus.on("hit", (n, s) => out.push(s + n));
	bus.on("miss", () => out.push("miss"));
	out.push(`${bus.fire("hit", 1, "x")}${bus.fire("miss")}`);
	return out;
}

export function trees() {
	const tree: Tree = { value: 1, kids: [{ value: 2, kids: [] }] };
	const again = same(tree, v => (v.value += v.kids[0].value));
	const wide = same({ tree, n: 1 }, v => (v.n += v.tree.kids.size()));
	const bare: Bare = { type: "b", more: "m" };
	return [again.value, wide.n, bare.type];
}
