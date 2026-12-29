// One of the places where we help TypeScript 7 on purpose; the others are in the list of settings.mjs. It never goes into what users install:
// the compilers of this folder are told another text of one file, and nothing on the disk changes.
//
// `Iterable`, `IterableIterator` and their two asynchronous relatives have one parameter in
// `@rbxts/compiler-types`. TypeScript 5.9.3 loops over them because roblox-ts sets
// `downlevelIteration`. 7 refuses that option, does without it, and then says TS2802 of every loop:
// it wants the three parameters that TypeScript's own library gives them. So they get them here, with the
// defaults that `Iterator` has in the same file.
import fs from "node:fs";

const LINES = [
	["interface AsyncIterable<T> {", "interface AsyncIterable<T, Returns = any, Next = undefined> {"],
	["[Symbol.asyncIterator](): AsyncIterator<T>;", "[Symbol.asyncIterator](): AsyncIterator<T, Returns, Next>;"],
	["interface Iterable<T> {", "interface Iterable<T, Returns = void, Next = undefined> {"],
	["[Symbol.iterator](): Iterator<T>;", "[Symbol.iterator](): Iterator<T, Returns, Next>;"],
	[
		"interface AsyncIterableIterator<T> extends AsyncIterator<T> {",
		"interface AsyncIterableIterator<T, Returns = any, Next = undefined> extends AsyncIterator<T, Returns, Next> {",
	],
	["[Symbol.asyncIterator](): AsyncIterableIterator<T>;", "[Symbol.asyncIterator](): AsyncIterableIterator<T, Returns, Next>;"],
	[
		"interface IterableIterator<T> extends Iterator<T> {",
		"interface IterableIterator<T, Returns = void, Next = undefined> extends Iterator<T, Returns, Next> {",
	],
	["[Symbol.iterator](): IterableIterator<T>;", "[Symbol.iterator](): IterableIterator<T, Returns, Next>;"],
];

/** Whether `file` is the one of the library that is read with other lines. */
export const isIterable = file => /[\\/]@rbxts[\\/]compiler-types[\\/]types[\\/]Iterable\.d\.ts$/.test(file);

/** The text of `Iterable.d.ts` with three parameters. Throws when the library is another than we know. */
export function iterable(file) {
	let text = fs.readFileSync(file, "utf8");
	for (const [from, to] of LINES) {
		if (text.split(from).length !== 2) throw new Error(`${file}: not one \`${from}\`; look at the lines of tests/reference/typescript/library.mjs again`);
		text = text.replace(from, () => to);
	}
	return text;
}
