// What type operators give decides how values are read, called and gone through.

type Events = { join: [string]; score: [string, number]; tick: [] };

export class Emitter<E extends { [K in keyof E]: unknown[] }> {
	private readonly listeners = {} as { [K in keyof E]?: Array<(...args: E[K]) => void> };
	on<K extends keyof E>(key: K, listener: (...args: E[K]) => void) {
		const list = (this.listeners[key] ??= []);
		list.push(listener);
		return this;
	}
	emit<K extends keyof E>(key: K, ...args: E[K]) {
		this.listeners[key]?.forEach(listener => listener(...args));
	}
}

export function events() {
	const seen: string[] = [];
	const emitter = new Emitter<Events>();
	emitter.on("score", (who, points) => seen.push(who + points)).on("tick", () => seen.push("tick"));
	emitter.emit("score", "a", 2);
	emitter.emit("tick");
	return seen.join(",");
}

type Schema = { [key: string]: "string" | "number" | "list" | Schema };
type Infer<S> = {
	[K in keyof S]: S[K] extends "string" ? string : S[K] extends "number" ? number : S[K] extends "list" ? string[] : Infer<S[K]>;
};
declare function parse<const S extends Schema>(schema: S): Infer<S>;

export function parsed() {
	const { name, inner, tags } = parse({ name: "string", inner: { count: "number", tags: "list" }, tags: "list" });
	let total = inner.count + 1;
	for (const tag of inner.tags) total += tag.size();
	return `${name.upper()} ${total} ${tags[0]} ${tags.size()}`;
}

type Item = { [K in "text" | "count"]: { kind: K; value: K extends "text" ? string : number } }["text" | "count"];
type Only<K extends Item["kind"]> = Extract<Item, { kind: K }>["value"];

export function read(item: Item) {
	return item.kind === "text" ? item.value.size() : item.value + 1;
}
export function pick<K extends Item["kind"]>(items: Item[], kind: K) {
	return items.filter(item => item.kind === kind).map(item => item.value as Only<K>);
}
export const texts = pick([{ kind: "text", value: "abc" }, { kind: "count", value: 1 }], "text").map(text => text.size());

type Flat<T> = T extends readonly (infer U)[] ? Flat<U> : T;
declare function flat<T>(value: T): Flat<T>[];
export function longest() {
	return flat([["a"], [["bcd"]]]).reduce((size, text) => math.max(size, text.size()), 0);
}
