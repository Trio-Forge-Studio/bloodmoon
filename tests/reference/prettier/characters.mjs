// node tests/reference/prettier/characters.mjs
// Writes packages/format/src/characters.blood: what Prettier knows of characters beyond ASCII, asked of the
// packages it uses for that. Run it again after the pin moves.
import fs from "node:fs";
import path from "node:path";
import emoji from "emoji-regex";
import { _isFullwidth, _isWide } from "get-east-asian-width";
import isEs5Name from "is-es5-identifier-name";
import { isNarrowEmojiCharacter } from "narrow-emojis";

const mark = /[\p{Nonspacing_Mark}\p{Enclosing_Mark}]/u;
const isEmoji = c => new RegExp(`^(?:${emoji().source})$`).test(c);

function table(name, says, wanted) {
	const out = [];
	for (let i = 0x80; i < 0x110000; i++) {
		if ((i >= 0xd800 && i < 0xe000) || !wanted(String.fromCodePoint(i), i)) continue;
		if (out[out.length - 1] === i - 1) out.pop();
		else out.push(i);
		out.push(i);
	}
	const lines = [];
	for (let i = 0; i < out.length; i += 16) lines.push(`    ${out.slice(i, i + 16).join(", ")}`);
	return `\n/// ${says}\nconst ${name}: [u32; ${out.length}] = [\n${lines.join(",\n")}\n]\n`;
}

fs.writeFileSync(
	path.join(import.meta.dirname, "../../../packages/format/src/characters.blood"),
	`namespace format

// Written by \`node tests/reference/prettier/characters.mjs\`. Do not change it by hand.
//
// Characters from U+0080 up, as the packages behind Prettier's \`getStringWidth\` and \`printKey\`
// sort them from Unicode's data: the first and the last of each range.
${table("COMBINING", "They take no column.", c => mark.test(c))}${table("WIDE", "They take two columns.", (c, i) => _isFullwidth(i) || _isWide(i) || (isEmoji(c) && !isNarrowEmojiCharacter(c)))}${table("EMOJI", "What an emoji can start with.", isEmoji)}${table("ES5_START", "Letters a name could start with in ES5.", c => isEs5Name(c))}${table("ES5_PART", "Letters that could stand in one.", c => isEs5Name(`a${c}`))}`,
);
