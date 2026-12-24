// A mapped type read by a key that is not known yet, and objects made of parts of others.

interface Payloads {
	join: { player: string };
	leave: { player: string; reason: string };
	tick: number;
}
type Kind = keyof Payloads;
type Event<K extends Kind = Kind> = {
	[P in K]: { payload: Payloads[P]; handle: (payload: Payloads[P]) => string };
}[K];

const handlers: { [K in Kind]: (payload: Payloads[K]) => string } = {
	join: payload => `${payload.player} joins`,
	leave: payload => `${payload.player}: ${payload.reason}`,
	tick: payload => `${payload + 1}`,
};
const optional: { [K in Kind]?: (payload: Payloads[K]) => string } = { tick: payload => `${payload + 2}` };
const lists: { [K in Kind]: Array<(payload: Payloads[K]) => string> } = { join: [], leave: [], tick: [] };

function fire<K extends Kind>(kind: K, payload: Payloads[K]) {
	const handler = handlers[kind];
	return handler(payload);
}
function fire_optional<K extends Kind>(kind: K, payload: Payloads[K]) {
	const handler = optional[kind];
	return handler ? handler(payload) : "none";
}
function on<K extends Kind>(kind: K, handler: (payload: Payloads[K]) => string) {
	lists[kind].push(handler);
	return lists[kind].size();
}
function run<K extends Kind>(event: Event<K>) {
	return event.handle(event.payload);
}

export function events() {
	return [
		fire("join", { player: "ann" }),
		fire("leave", { player: "bob", reason: "late" }),
		fire_optional("tick", 1),
		fire_optional("join", { player: "cid" }),
		on("tick", tick => `${tick + 3}`),
		on("tick", tick => `${tick + 4}`),
		run({ payload: 5, handle: (tick: number) => `${tick + 5}` }),
	];
}

// Numbers with a mark are keys of index signatures.

type Marked<T> = number & { readonly __mark?: T };
type Names = "first" | "second";
const marks: { first: Marked<"x">; second: Marked<"y"> } = { first: 1, second: 2 };
const names: Record<Marked<"x">, Names> = { [marks.first]: "first" };

export function marked() {
	names[marks.first + 1] = "second";
	return [names[marks.first], names[2].size()];
}

// What a spread brings, and what it leaves out.

class Counter {
	private hidden = 1;
	count = 2;
	next() {
		return this.count + this.hidden;
	}
}

function defaults(given: { text?: string; size?: number }) {
	const all = { text: "none", size: 0, ...given };
	return `${all.text.size()} ${all.size + 1}`;
}

export function spreads() {
	const copied = { ...new Counter(), hidden: "mine" };
	const text: string = copied.hidden;
	return [copied.count, text, defaults({}), defaults({ text: "four" })];
}

// The entries of an object of a type parameter.

export function total<T extends Record<string, number>>(given: T) {
	let sum = 0;
	for (const [name, value] of pairs(given)) sum += (value as number) + (name as string).size();
	return sum;
}
function first_of<T extends string[] | number[]>(given: T) {
	for (const value of given) return value;
	return undefined;
}

export function entries() {
	return [first_of(["x", "y"]), first_of([3, 4])];
}

// A value that went into a variable of a type parameter's own union.

function widened<T extends string | undefined>(given: T) {
	const same: T | number = given;
	const text: string | number | undefined = same;
	return text === undefined ? "nothing" : text;
}

export function kept() {
	return [widened("a"), widened(undefined)];
}
