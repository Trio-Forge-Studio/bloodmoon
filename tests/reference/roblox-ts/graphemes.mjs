// node tests/reference/roblox-ts/graphemes.mjs
// Writes packages/testing/luau/graphemes_table.luau: for each character, which class it has when a text is cut into extended grapheme clusters
// (Unicode Annex 29). That is the break property, Extended_Pictographic, and for rule GB9c the Indic_Conjunct_Break of the characters
// that have one. `utf8.graphemes` of `bloodmoon test` reads it. The syllables of Hangul are not in it: `graphemes.luau` works those out.
// Fails when the data holds something the rules of `graphemes.luau` do not expect.
import fs from "node:fs";
import path from "node:path";

const VERSION = "15.1.0";
const ucd = async name => (await fetch(`https://www.unicode.org/Public/${VERSION}/ucd/${name}.txt`)).text();
const breaks = await ucd("auxiliary/GraphemeBreakProperty");
const emoji = await ucd("emoji/emoji-data");
const derived = await ucd("DerivedCoreProperties");

/** The classes, in the order of their numbers: `graphemes.luau` finds them by these names. */
const CLASSES = [
	"Other", "CR", "LF", "Control", "Extend", "ZWJ", "Regional_Indicator", "Prepend", "SpacingMark", "L", "V", "T",
	"Extended_Pictographic", "InCB_Consonant", "InCB_Linker", "InCB_Extend",
];
const number = name => CLASSES.indexOf(name);

/** Each character that `file` gives a value to, as [character, value]: lines such as `0300..036F ; Extend # ...`. */
function* lines(file, pattern) {
	for (const [, first, last, value] of file.matchAll(new RegExp(`^([0-9A-F]+)(?:\\.\\.([0-9A-F]+))?\\s*; ${pattern}`, "gm"))) {
		for (let c = parseInt(first, 16); c <= parseInt(last ?? first, 16); c++) yield [c, value];
	}
}

const classes = new Uint8Array(0x110000);
const hangul = c => c >= 0xac00 && c <= 0xd7a3;
for (const [c, value] of lines(breaks, "(\\w+)")) {
	if (value === "LV" || value === "LVT") {
		// Worked out by `graphemes.luau`: every 28th syllable is an LV, the others an LVT.
		if (!hangul(c) || (value === "LV") !== ((c - 0xac00) % 28 === 0)) throw new Error(`Hangul syllable ${c.toString(16)} is not as it is worked out`);
	} else if (number(value) < 0) throw new Error(`Unicode ${VERSION} has a break property that is not known: ${value}`);
	else classes[c] = number(value);
}
for (let c = 0xac00; c <= 0xd7a3; c++) if (classes[c] !== 0) throw new Error(`${c.toString(16)} is a syllable and has a class`);

// No character may have both, or one of the two would be lost.
for (const [c] of lines(emoji, "(Extended_Pictographic)\\b")) {
	if (classes[c] !== 0) throw new Error(`${c.toString(16)} is Extended_Pictographic and has the break property ${CLASSES[classes[c]]}`);
	classes[c] = number("Extended_Pictographic");
}

// Indic_Conjunct_Break: a consonant is a plain character, the other two follow a base as Extend does.
for (const [c, value] of lines(derived, "InCB; (\\w+)")) {
	const was = CLASSES[classes[c]];
	if (value === "Consonant" && was === "Other") classes[c] = number("InCB_Consonant");
	else if (value === "Linker" && was === "Extend") classes[c] = number("InCB_Linker");
	else if (value === "Extend" && was === "Extend") classes[c] = number("InCB_Extend");
	else if (value === "Extend" && was === "ZWJ") continue; // stays ZWJ: `graphemes.luau` knows it is both
	else throw new Error(`${c.toString(16)} has InCB=${value} and the break property ${was}`);
}

// Where the class changes, one number for each: how far from the last change, times 16, and the class.
const numbers = [];
let before = 0;
for (let c = 0, last = -1; c < 0x110000; c++) {
	if (classes[c] === last) continue;
	numbers.push((c - before) * 16 + classes[c]);
	before = c;
	last = classes[c];
}

// Five bits at a time, the lowest first, and 32 added to all but the last, written in the 64 characters of Base64.
const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
let text = "";
for (let n of numbers) {
	do {
		const more = n >= 32;
		text += ALPHABET[(n & 31) | (more ? 32 : 0)];
		n = Math.floor(n / 32);
	} while (n > 0);
}
const rows = text.match(/.{1,140}/g).join("\n");

// The reverse, so that what is written is what was read.
{
	const back = [];
	for (let i = 0, n = 0, shift = 1; i < text.length; i++) {
		const v = ALPHABET.indexOf(text[i]);
		n += (v & 31) * shift;
		if (v < 32) (back.push(n), (n = 0), (shift = 1));
		else shift *= 32;
	}
	if (back.join() !== numbers.join()) throw new Error("The numbers cannot be read back");
}

fs.writeFileSync(
	path.join(import.meta.dirname, "../../../packages/testing/luau/graphemes_table.luau"),
	`-- Written by \`node tests/reference/roblox-ts/graphemes.mjs\`. Do not change it by hand.
--
-- From GraphemeBreakProperty-${VERSION}.txt, emoji-data-${VERSION}.txt and DerivedCoreProperties-${VERSION}.txt of the Unicode Character
-- Database. ${breaks.match(/© .*/)[0]} For terms of use, see https://www.unicode.org/terms_of_use.html
--
-- \`classes\` names the classes, the first is 0. \`changes\` gives each place where the class of the characters changes, from U+0000 up:
-- a number for each, written in the characters of Base64 five bits at a time, the lowest first, 32 added to all but the last. It holds the
-- distance from the last place times 16, and the class. A syllable of Hangul has no class here: \`graphemes.luau\` works it out.
return {
	version = "${VERSION}",
	classes = {
${CLASSES.map(name => `\t\t"${name}",`).join("\n")}
	},
	changes = [[
${rows}
]],
}
`,
);
console.log(`${numbers.length} changes, ${text.length} characters`);
