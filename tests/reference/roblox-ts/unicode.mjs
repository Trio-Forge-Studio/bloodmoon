// node tests/reference/roblox-ts/unicode.mjs
// Writes packages/syntax/src/unicode.blood: the characters that can stand in a name, and packages/compiler/src/check/generics/casing_tables.blood:
// what `Uppercase` and its like make of each, from the Unicode data TypeScript took its own from. Fails
// when what comes out is not what TypeScript has: 5.9.3 for names, 7.1.2 for the casings, as 5.9.3
// asks the Node it runs on.
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const VERSION = "15.1.0";
const ucd = async name => (await fetch(`https://www.unicode.org/Public/${VERSION}/ucd/${name}.txt`)).text();
const data = await ucd("DerivedCoreProperties");
const require = createRequire(path.join(import.meta.dirname, "node_modules/roblox-ts/package.json"));
const typescript = fs.readFileSync(require.resolve("typescript"), "utf8");

/** The first and last character of each range that has `property`, one after the other. */
function ranges(property) {
	const out = [];
	for (const [, first, last] of data.matchAll(new RegExp(`^([0-9A-F]+)(?:\\.\\.([0-9A-F]+))?\\s*; ${property} `, "gm"))) {
		const from = parseInt(first, 16);
		if (out[out.length - 1] === from - 1) out.pop();
		else out.push(from);
		out.push(parseInt(last ?? first, 16));
	}
	return out;
}

function table(name, property, theirs) {
	const all = ranges(property);
	const known = typescript.match(new RegExp(`var ${theirs} = \\[([^\\]]*)\\]`))[1].split(",").map(Number);
	if (all.join() !== known.join()) throw new Error(`Unicode ${VERSION} and TypeScript differ in ${property}`);
	const wide = all.slice(all.findIndex(c => c >= 128));
	const lines = [];
	for (let i = 0; i < wide.length; i += 16) lines.push(`    ${wide.slice(i, i + 16).join(", ")}`);
	return `const ${name}: [u32; ${wide.length}] = [\n${lines.join(",\n")}\n]\n`;
}

fs.writeFileSync(path.join(import.meta.dirname, "../../../packages/syntax/src/unicode.blood"), `namespace syntax

// Written by \`node tests/reference/roblox-ts/unicode.mjs\`. Do not change it by hand.
//
// From DerivedCoreProperties-${VERSION}.txt of the Unicode Character Database.
// ${data.match(/© .*/)[0]} For terms of use, see https://www.unicode.org/terms_of_use.html

/// Characters from U+0080 up that can start a name: the first and the last of each range.
${table("NAME_START", "ID_Start", "unicodeESNextIdentifierStart")}
/// Those that can stand in one.
${table("NAME_PART", "ID_Continue", "unicodeESNextIdentifierPart")}`);

// ---- Casings ----

const plain = (await ucd("UnicodeData")).split("\n").map(line => line.split(";")).filter(f => f.length > 1);
const special = new Map();
for (const line of (await ucd("SpecialCasing")).split("\n")) {
	const [code, lower, , upper, condition] = line.split("#")[0].split(";").map(part => part.trim());
	if (upper !== undefined && !condition) special.set(parseInt(code, 16), { lower, upper });
}
const codes = text => text.split(" ").map(c => parseInt(c, 16));

/** Every character one of the two changes, by its code: the codes it becomes. */
function mapped(field, side) {
	const out = new Map();
	for (const f of plain) {
		const from = parseInt(f[0], 16);
		const to = special.has(from) ? codes(special.get(from)[side]) : f[field] ? codes(f[field]) : [from];
		if (to.length > 1 || to[0] !== from) out.set(from, to);
	}
	return out;
}

const REF = "v7.1.2";
const theirs = await (await fetch(`https://raw.githubusercontent.com/microsoft/TypeScript/${REF}/tsc/internal/stringutil/js_case_generated.go`)).text();
const goText = text => [...text.replace(/\\u([0-9A-F]{4})|\\U([0-9A-F]{8})/g, (_, a, b) => String.fromCodePoint(parseInt(a ?? b, 16)))].map(c => c.codePointAt(0));

function checkCasing(mine, side) {
	const seen = new Map();
	for (const [, code, lower, upper] of theirs.matchAll(/^\t0x([0-9A-F]+):\s*\{lower: "([^"]*)", upper: "([^"]*)"/gm)) {
		const from = parseInt(code, 16);
		const to = goText(side === "lower" ? lower : upper);
		if (to.length > 1 || to[0] !== from) seen.set(from, to);
	}
	if (seen.size !== mine.size || [...mine].some(([from, to]) => seen.get(from)?.join() !== to.join())) throw new Error(`Unicode ${VERSION} and TypeScript differ in ${side}`);
}

function checkRanges(mine, name) {
	const body = theirs.match(new RegExp(`var ${name} = [^]*?\\n}`))[0];
	const seen = [];
	for (const [, first, last, step] of body.matchAll(/\{0x([0-9A-F]+), 0x([0-9A-F]+), (\d+)\}/g)) {
		for (let c = parseInt(first, 16); c <= parseInt(last, 16); c += +step) seen.push(c);
	}
	const all = [];
	for (let i = 0; i < mine.length; i += 2) for (let c = mine[i]; c <= mine[i + 1]; c++) all.push(c);
	if (all.join() !== seen.join()) throw new Error(`Unicode ${VERSION} and TypeScript differ in ${name}`);
}

/** Runs of characters as far from each other as what they become: the first, the last, the step, and what the first becomes. */
function runs(all) {
	const out = [];
	for (const [from, to] of all) {
		if (from < 128 || to.length > 1) continue;
		const run = out[out.length - 1];
		if (run && from - to[0] === run[0] - run[3] && (run[0] === run[1] ? from - run[1] <= 2 : from - run[1] === run[2])) {
			run[2] = from - run[1];
			run[1] = from;
		} else out.push([from, from, 1, to[0]]);
	}
	return out.flat();
}

function numbers(name, list, width) {
	const lines = [];
	for (let i = 0; i < list.length; i += width) lines.push(`    ${list.slice(i, i + width).join(", ")}`);
	return `const ${name}: [u32; ${list.length}] = [\n${lines.join(",\n")}\n]\n`;
}

const lower = mapped(13, "lower");
const upper = mapped(12, "upper");
checkCasing(lower, "lower");
checkCasing(upper, "upper");
const cased = ranges("Cased");
const ignorable = ranges("Case_Ignorable");
checkRanges(cased, "unicodeCasedRanges");
checkRanges(ignorable, "unicodeCaseIgnorableRanges");
const long = [...upper].filter(([, to]) => to.length > 1).flatMap(([from, to]) => [from, to[0], to[1], to[2] ?? 0]);
const longLower = [...lower].filter(([, to]) => to.length > 1);
if (longLower.length !== 1 || longLower[0][0] !== 0x130) throw new Error("More than one character has two in lower case");

fs.writeFileSync(path.join(import.meta.dirname, "../../../packages/compiler/src/check/generics/casing_tables.blood"), `namespace check

// Written by \`node tests/reference/roblox-ts/unicode.mjs\`. Do not change it by hand.
//
// From UnicodeData, SpecialCasing and DerivedCoreProperties, version ${VERSION}, of the Unicode Character
// Database. ${data.match(/© .*/)[0]} For terms of use, see https://www.unicode.org/terms_of_use.html

/// The characters from U+0080 up that have another in upper case, in runs: the first, the last, the
/// step between them, and what the first becomes.
${numbers("TO_UPPER", runs(upper), 16)}
/// The same for lower case.
${numbers("TO_LOWER", runs(lower), 16)}
/// Those that become two or three in upper case, 0 where there is no third.
${numbers("TO_MANY", long, 16)}
/// Characters that have a case: the first and the last of each range.
${numbers("CASED", cased, 16)}
/// Those that are passed over when the case of what is around a sigma is asked for.
${numbers("CASE_IGNORABLE", ignorable, 16)}`);
