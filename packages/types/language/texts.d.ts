// The types of texts, whole: what they get, beside the methods of today. Not in use yet: no project and no test reads this file.
// The marks are those of `lists.d.ts`, where the head explains them.
//
// Everywhere:
// - A text of Luau is a row of bytes. So `length` and every index count bytes: "é" is two of them. In JavaScript it is one. The doc says so first, and names `utf8`.
// - Methods are JavaScript's and count from 0. What Luau has of its own stays under its own name, `string.sub`, `string.find`, `string.format`, and counts from 1.
// - No method takes a pattern: `"a.b".includes(".")` means the point. Patterns are `string.match`, `string.gsub` and their like.
// - An index is what JavaScript makes of it, as with lists.
// - For now the methods of today (`sub`, `lower`, `upper`, `rep`, `find`, `match`, `gmatch`, `gsub`, `format`, `byte`, `reverse`) stand beside these,
//   from `@rbxts/types`. They go later: a call of one is then an error that says what to write.

interface String extends Iterable<string> {
	readonly _nominal_String: unique symbol;

	/**
	 * One byte of the text, as a text of its own; for the letters A to Z, figures and signs that is the character. `at(-1)` counts from the end.
	 */
	// luau: write textIndex reads
	readonly [index: number]: string;

	/**
	 * How many bytes the text has. A letter with an accent has two, an emoji four or more: `utf8.len(text)` counts characters.
	 */
	// luau: write length reads
	readonly length: number;

	/**
	 * The byte at `index` as a text, where `-1` is the last one. `undefined` when there is none.
	 */
	// luau: write textAt reads
	at(this: string, index: number): string | undefined;

	/**
	 * The byte at `index` as a text, or an empty text when there is none.
	 */
	// luau: write charAt reads
	charAt(this: string, index: number): string;

	/**
	 * The part from `start` up to, but not with, `end`. Without `end` it goes to the last byte. A negative number counts from the end.
	 * @example
	 * "Bloodmoon".slice(0, 5); // "Blood"
	 * "Bloodmoon".slice(-4);   // "moon"
	 */
	// luau: write textSlice reads
	slice(this: string, start?: number, end?: number): string;

	/**
	 * Whether `part` is in the text, from the index `from` on. It is no pattern: "." means a point.
	 */
	// luau: write textIncludes reads
	includes(this: string, part: string, from?: number): boolean;

	/**
	 * Whether the text begins with `part`, or has it at the index `at`.
	 */
	// luau: runtime startsWith reads
	startsWith(this: string, part: string, at?: number): boolean;

	/**
	 * Whether the text ends with `part`. With `end` it looks only at what stands before that index.
	 */
	// luau: runtime endsWith reads
	endsWith(this: string, part: string, end?: number): boolean;

	/**
	 * The index where `part` stands first, or -1. With `from` it looks from there on. It is no pattern.
	 */
	// luau: write textIndexOf reads
	indexOf(this: string, part: string, from?: number): number;

	/**
	 * The index where `part` stands last, or -1. With `from` it looks from there towards the start.
	 */
	// luau: runtime textLastIndexOf reads
	lastIndexOf(this: string, part: string, from?: number): number;

	/**
	 * The parts between each `separator`. With an empty one, each byte. With `most`, no more parts than that.
	 * @example
	 * "red,green".split(","); // ["red", "green"]
	 */
	// luau: write split reads new
	split(this: string, separator: string, most?: number): Array<string>;

	/**
	 * The text with `by` in the place of the first `part`. In `by`, `$&` stands for what was found and `$$` for one `$`.
	 */
	// luau: runtime replace reads
	replace(this: string, part: string, by: string): string;
	// luau: runtime replace reads+calls
	replace(this: string, part: string, by: (found: string, index: number, text: string) => string): string;

	/**
	 * The text with `by` in the place of every `part`. In `by`, `$&` stands for what was found and `$$` for one `$`.
	 * @example
	 * "a-b-c".replaceAll("-", " "); // "a b c"
	 */
	// luau: runtime replaceAll reads
	replaceAll(this: string, part: string, by: string): string;
	// luau: runtime replaceAll reads+calls
	replaceAll(this: string, part: string, by: (found: string, index: number, text: string) => string): string;

	/**
	 * The text without the spaces, tabs and line breaks at both ends.
	 */
	// luau: write trim reads
	trim(this: string): string;

	/**
	 * The text without the spaces, tabs and line breaks before it.
	 */
	// luau: write trimStart reads
	trimStart(this: string): string;

	/**
	 * The text without the spaces, tabs and line breaks after it.
	 */
	// luau: write trimEnd reads
	trimEnd(this: string): string;

	/**
	 * The text with `fill` in front, until it has `length` bytes. `fill` is a space when none is given.
	 * @example
	 * `${minutes}:${tostring(seconds).padStart(2, "0")}`; // "3:07"
	 */
	// luau: runtime padStart reads
	padStart(this: string, length: number, fill?: string): string;

	/**
	 * The text with `fill` after it, until it has `length` bytes. `fill` is a space when none is given.
	 */
	// luau: runtime padEnd reads
	padEnd(this: string, length: number, fill?: string): string;

	/**
	 * The text `count` times, or an empty text for 0 and below.
	 */
	// luau: call string.rep reads
	repeat(this: string, count: number): string;

	/**
	 * The text in small letters. Only A to Z change.
	 */
	// luau: call string.lower reads
	toLowerCase(this: string): string;

	/**
	 * The text in capital letters. Only a to z change.
	 */
	// luau: call string.upper reads
	toUpperCase(this: string): string;

	/** @deprecated Use `length`. */
	// luau: write length reads
	size(this: string): number;
}

// For `docs/differences.md`: bytes in place of JavaScript's units; `repeat` below 0 gives "" and raises no error; `toLowerCase`, `toUpperCase` only A to Z;
// `trim` only knows the blanks of ASCII, not the space that never breaks a line (U+00A0). A loop over a text goes by characters, as today, and so does `[...text]`; an index does not.
//
// Refused, with what to write: a `RegExp`; `split()` without a separator (today it splits at ",", in JavaScript it gives the whole text); `substring`, `substr`: `slice`; `charCodeAt`: `string.byte`;
// `concat`: `+`; `localeCompare`: `<`; `text.length = …`.
//
// What the runs against JavaScript have to hold, beside the usual cases, with texts of A to Z:
// - every sign of a pattern as it is: `"a.b%c".replaceAll("%", ".")`, `includes("[")`, `split(".")`, `trim` of a text with `%`.
// - `replace("a", "$&$&")`, `"$$"`, "$`", `"$'"`, `"$1"` (stays), a `$` at the end; the same for `replaceAll`; a function that gives `"$&"` puts it in as it is.
// - an empty `part`: `includes("")`, `indexOf("", 9)`, `lastIndexOf("")`, `replace("", "x")`, `replaceAll("", "-")`, `split("")`, and `"".split("")`, `"".split(",")`.
// - `split(",", 0)`, `split(",", 2)`; a separator at the start, at the end, twice in a row.
// - `indexOf("a", -5)`, `lastIndexOf("a", -5)`, `startsWith("b", 1)`, `endsWith("b", 2)`, all past the end.
// - `padStart(5, "ab")` cuts the fill; `padStart(1)` of a longer text; `padStart(5, "")`.
// - `text[9]` is `undefined`, `charAt(9)` is "", `at(-9)` is `undefined`; `text[-1]` is `undefined`.
// - `slice` with every pair of -3 to 3 on "abc" and on "".
// - A long text without what is looked for: `trimEnd` of 100,000 spaces and a letter must not take a second. A pattern `^(.-)%s*$` does.
