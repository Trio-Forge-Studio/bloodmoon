// node oracle/unicode.mjs
// Writes syntax/unicode.blood: the characters that can stand in a name, from the Unicode data
// TypeScript 5.9.3 took its own from. Fails when what comes out is not what TypeScript has.
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const VERSION = "15.1.0";
const url = `https://www.unicode.org/Public/${VERSION}/ucd/DerivedCoreProperties.txt`;
const data = await (await fetch(url)).text();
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

fs.writeFileSync(path.join(import.meta.dirname, "../syntax/unicode.blood"), `namespace syntax

// Written by \`node oracle/unicode.mjs\`. Do not change it by hand.
//
// From DerivedCoreProperties-${VERSION}.txt of the Unicode Character Database.
// ${data.match(/© .*/)[0]} For terms of use, see https://www.unicode.org/terms_of_use.html

/// Characters from U+0080 up that can start a name: the first and the last of each range.
${table("NAME_START", "ID_Start", "unicodeESNextIdentifierStart")}
/// Those that can stand in one.
${table("NAME_PART", "ID_Continue", "unicodeESNextIdentifierPart")}`);
