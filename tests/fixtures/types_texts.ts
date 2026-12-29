// The members that `packages/types/language/texts.d.ts` gives a text, which no project reads yet: what is used here is
// declared as it is there. The texts are of one byte per character, where bytes and JavaScript's units are the same.
declare global {
	interface ArrayLike<T> {
		readonly length: number;
	}
	interface String {
		readonly [index: number]: string;
		readonly length: number;
		at(this: string, index: number): string | undefined;
		charAt(this: string, index: number): string;
		slice(this: string, start?: number, end?: number): string;
		includes(this: string, part: string, from?: number): boolean;
		startsWith(this: string, part: string, at?: number): boolean;
		endsWith(this: string, part: string, end?: number): boolean;
		indexOf(this: string, part: string, from?: number): number;
		lastIndexOf(this: string, part: string, from?: number): number;
		split(this: string, separator: string, most?: number): Array<string>;
		replace(this: string, part: string, by: string): string;
		replace(this: string, part: string, by: (found: string, index: number, text: string) => string): string;
		replaceAll(this: string, part: string, by: string): string;
		replaceAll(this: string, part: string, by: (found: string, index: number, text: string) => string): string;
		trim(this: string): string;
		trimStart(this: string): string;
		trimEnd(this: string): string;
		padStart(this: string, length: number, fill?: string): string;
		padEnd(this: string, length: number, fill?: string): string;
		repeat(this: string, count: number): string;
		toLowerCase(this: string): string;
		toUpperCase(this: string): string;
	}
}

let reads = 0;
function word(): string {
	reads += 1;
	print("word");
	return "a,b";
}
function part(value: string): string {
	print("part", value);
	return value;
}
function place(value: number): number {
	print("place", value);
	return value;
}
function show(parts: string[]): string {
	return `${parts.length}:${parts.join("|")}`;
}

export function read(text: string, empty: string) {
	const { length } = text;
	print(text.length, empty.length, "abc".length, length, text["length"]);
	print(text[0], text[2], text[99], text[-1], text[1.5], empty[0]);
	print(text.at(0), text.at(2), text.at(99), text.at(-1), text.at(-3), text.at(-99), empty.at(0), empty.at(-1));
	print(text.at(1.5), text.at(-0.5), text.at(-1.5), text.at(1e10), text.at(-1e10));
	print(text.charAt(0), text.charAt(99), text.charAt(-1), text.charAt(1.5), text.charAt(-0.5), empty.charAt(0));
}

export function asked(text: string, places: number[]) {
	for (const i of places) print(i, text.at(i), text.charAt(i), text[i]);
	print(text.at(0 / 0), text.charAt(0 / 0), text.at(math.huge), text.charAt(math.huge), text.at(-math.huge), text.charAt(-math.huge));
}

export function sliced(text: string, places: number[]) {
	for (const a of places) {
		print(a, text.slice(a), "".slice(a));
		for (const b of places) print(a, b, text.slice(a, b), "".slice(a, b));
	}
	print(text.slice(), text.slice(0), text.slice(1), text.slice(3), text.slice(-1), text.slice(-9), text.slice(1.5), text.slice(-1.5));
	print(text.slice(0, 2), text.slice(1, -1), text.slice(-2, 3), text.slice(-3, -1), text.slice(0, 0), text.slice(2, 1));
	print(text.slice(0, 99), text.slice(99, 100), text.slice(0, -99), text.slice(-99, -98), text.slice(1, undefined), text.slice(undefined, 2));
}

export function searched(text: string, parts: string[], places: number[]) {
	for (const of of parts) {
		print(of, text.includes(of), text.indexOf(of), text.lastIndexOf(of), text.startsWith(of), text.endsWith(of));
		for (const i of places) {
			print(of, i, text.includes(of, i), text.indexOf(of, i), text.lastIndexOf(of, i), text.startsWith(of, i), text.endsWith(of, i));
		}
	}
	print(text.includes(""), text.includes("", 99), text.indexOf("", 99), text.indexOf("", 2), text.lastIndexOf(""));
	print(text.includes("a"), text.includes("["), text.indexOf("."), text.indexOf("a", -5), text.indexOf("a", 99), text.indexOf("a", 1));
	print(text.includes("b", 1.5), text.lastIndexOf("a", -5), text.startsWith("b", 1), text.endsWith("b", 2), text.startsWith("a", 99));
	print(text.indexOf("a", math.huge), text.indexOf("a", -math.huge), text.indexOf("a", 0 / 0), text.indexOf("", math.huge));
	print(text.lastIndexOf("a", math.huge), text.lastIndexOf("a", 0 / 0), "".includes("", 9), "".indexOf("", 9));
}

export function perhaps(text: string, from?: number) {
	print(text.includes("a", from), text.indexOf("a", from), text.lastIndexOf("a", from));
	print(text.startsWith("a", from), text.endsWith("a", from), text.slice(from), text.slice(0, from));
}

export function parted(text: string, separators: string[], counts: number[]) {
	for (const by of separators) {
		print(by, show(text.split(by)), show("".split(by)));
		for (const most of counts) print(by, most, show(text.split(by, most)));
	}
	print(show(text.split(",")), show(text.split("")), show("".split("")), show("".split(",")));
	print(show(text.split(",", 0)), show(text.split(",", 2)), show(text.split(",", -1)), show(",a,,b,".split(",")));
	print(show("a.b%c".split(".")), show("aaa".split("aa")));
}

export function replaced(text: string, parts: string[], by: string[]) {
	for (const of of parts) {
		for (const to of by) print(of, to, text.replace(of, to), text.replaceAll(of, to), "".replace(of, to), "".replaceAll(of, to));
	}
	print(text.replace("a", "$&$&"), text.replace("a", "$$"), text.replace("a", "$`"), text.replace("a", "$'"), text.replace("a", "$1"));
	print("a.b%c".replaceAll("%", "."), "a.b%c".replaceAll(".", "%"), "abc".replace("", "x"), "abc".replaceAll("", "-"), "".replaceAll("", "-"));
}

export function replacedBy(text: string, of: string) {
	let calls = 0;
	const mark = (found: string, index: number, whole: string) => {
		calls += 1;
		return `[${found}@${index}/${whole.length}]`;
	};
	print(text.replace(of, mark), calls);
	print(text.replaceAll(of, mark), calls);
	print(text.replace(of, () => "$&"), text.replaceAll(of, () => "$&"));
}

export function trimmed(texts: string[]) {
	for (const t of texts) print(`[${t.trim()}]`, `[${t.trimStart()}]`, `[${t.trimEnd()}]`);
}

export function long(spaces: number) {
	const tail = " ".repeat(spaces) + "x";
	const head = "x" + " ".repeat(spaces);
	print(tail.trimEnd().length, tail.trim(), head.trimStart().length, head.trim(), " ".repeat(spaces).trim().length);
}

export function padded(texts: string[], lengths: number[], fills: string[]) {
	for (const t of texts) {
		for (const n of lengths) {
			print(n, `[${t.padStart(n)}]`, `[${t.padEnd(n)}]`);
			for (const fill of fills) print(n, fill, `[${t.padStart(n, fill)}]`, `[${t.padEnd(n, fill)}]`);
		}
	}
}

export function cased(text: string, counts: number[]) {
	print(text.toLowerCase(), text.toUpperCase());
	for (const n of counts) print(n, `[${text.repeat(n)}]`);
}

export function measured(text: string, both: string | number[]) {
	const sized = (value: { readonly length: number }) => value.length;
	print(sized(text), sized(""), sized([1, 2]), sized({ length: 9 }), both.length);
}

export function missing(text?: string) {
	print(text?.length, text?.slice(1), text?.toUpperCase(), text?.at(-1), text?.[0], text?.trim());
}

export function once() {
	print(word().at(-1), word().at(-99), word().charAt(-1), word().slice(1, -1), word().slice());
	print(word().trim(), word().trimEnd(), word().includes(part("a"), place(0)), word().indexOf(part("b"), place(1)));
	print(word().split(part(",")).length, word().toUpperCase(), reads);
}
