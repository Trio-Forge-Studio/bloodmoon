// Guards nobody wrote, used before and after they are written, and what the literal of a large union leaves.
interface Words { words: string }
interface List { list: Array<number> }

export function before(value: string | Array<number>) {
	return isWords(value) ? value.size() + value.upper() : value.size();
}

function isWords(value: string | Array<number>) {
	return typeIs(value, "string");
}

export function after(value: string | Array<number>) {
	if (!isWords(value)) return value[0] + 1;
	return value + 1;
}

export function chosen(all: Array<string | number>) {
	const texts = all.filter((x) => typeIs(x, "string"));
	const there = all.filter((x) => !typeIs(x, "string"));
	return [texts.size(), texts[0] + "!", there.size()];
}

export function through(value: string | Array<number>) {
	return isWordsToo(value) ? value + value : value.map((x) => x + 1).size();
}
const isWordsToo = (value: string | Array<number>) => isWords(value);

function there<T>(value: T | undefined) {
	return value !== undefined;
}

export function generic(value: string | undefined, list: Array<string> | undefined) {
	return (there(value) ? value.size() : 0) + (there(list) ? list.size() : 0);
}

class Tester {
	has(value: Words | List) {
		return "words" in value;
	}
}

export function byMethod(value: Words | List) {
	return new Tester().has(value) ? value.words.size() : value.list.size();
}

type Shape =
	| { kind: "a"; held: string }
	| { kind: "b"; held: Array<number> }
	| { kind: "c"; held: Map<string, number> }
	| { kind: "d"; held: number }
	| { kind: "e"; e: string }
	| { kind: "f"; f: string }
	| { kind: "g"; g: string }
	| { kind: "h"; h: string }
	| { kind: "i"; i: string }
	| { kind: "j"; j: string }
	| { held: Array<number> };

function isB(value: unknown): value is { kind: "b"; held: Array<number> } {
	return (value as { kind?: string }).kind === "b";
}

export function byKey(value: Shape) {
	if (isB(value)) return [value.kind, value.held.size()];
	return ["other", 0];
}
