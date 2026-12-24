// A function whose return type names a variable of its own body, as templates of stores do.
declare function combine<T extends object>(slices: T): { state: T; subscribe(this: void, f: (state: T) => void): void };
declare const some: string[];

export function createStore(): typeof store {
	const store = combine({ page: "home", list: [1, 2] });
	return store;
}

export const store = createStore();
store.subscribe((state) => {
	for (const item of state.list) print(item, state.page.size());
});

export const lazy = (): typeof held => {
	const held = new Map<string, number>();
	return held;
};
for (const [key, value] of lazy()) print(key, value);

export class Keeper {
	kept = "a";
	list = [1];
	change: (to: typeof this.kept, all: typeof this.list) => typeof this.list = (to, all) => {
		this.kept = to.upper();
		return all.map((x) => x + to.size());
	};
}

export function without(cache: Record<"a" | "b", number>, name: "a" | "b") {
	delete cache[name];
	for (const [key] of pairs(cache)) delete cache[key];
	return some.size();
}
