// Bloodmoon has texts of its own for what cannot become Luau: they say what to write instead, and name the name that is refused. This
// turns them back into those of roblox-ts, by the rule of `as_stock` in `packages/syntax/src/refused_names.blood` and by the table in
// `stock_words.blood`, so that every script that compares the texts can go on doing so.
import fs from "node:fs";
import path from "node:path";

const read = name => fs.readFileSync(path.join(import.meta.dirname, "../../packages/syntax/src", name), "utf8");
const messages = read("messages.blood");
const ours = Object.fromEntries([...messages.matchAll(/^pub const (\w+): str = (".*")$/gm)].map(([, name, text]) => [name, JSON.parse(text.replaceAll("$$", "$"))]));
const [INVALID, RESERVED, MEMBER] = ["NO_INVALID_IDENTIFIER", "NO_RESERVED_IDENTIFIER", "NO_RESERVED_CLASS_FIELDS"].map(name => ours[name]);

const oneLine = text => text.replaceAll("\n", " ");
/** Our text and that of roblox-ts, with line breaks and without. */
const TABLE = [...read("stock_words.blood").matchAll(/^ {4}\((\w+|"(?:[^"\\]|\\.)*"), ("(?:[^"\\]|\\.)*")\),$/gm)].flatMap(([, own, stock]) => {
	const pair = [own.startsWith('"') ? JSON.parse(own) : ours[own], JSON.parse(stock)];
	if (pair[0] === undefined) throw new Error(`packages/syntax/src/messages.blood has no ${own}`);
	return [pair, pair.map(oneLine)];
});
if (TABLE.length === 0) throw new Error("packages/syntax/src/stock_words.blood: no texts read");

export const asStock = said =>
	TABLE.reduce((text, [own, stock]) => text.replaceAll(own, () => stock), said).replace(/Cannot use the name `[^`]*`([^]*?)Give it another name\./g, (_, why) =>
		why.startsWith(" for a member of a class, ") ? MEMBER : why.startsWith(", which the compiled Luau needs") ? RESERVED : INVALID,
	);

// How the texts begin that roblox-ts has too: the constants, and what the functions there return, up to what they put in.
const functions = [...messages.matchAll(/^pub fn [^]*?"((?:[^"\\$]|\\.|\$\$)*)/gm)].map(([, text]) => JSON.parse(`"${text.replaceAll("$$", "$")}"`));
const BEGINNINGS = [...Object.values(ours).flatMap(text => [text, asStock(text)]), ...functions, "Cannot use the name `"].map(text => oneLine(text).split(/(?<=[!.]) /)[0]);

/**
 * The code of an error that Bloodmoon printed, as the scripts call it: `roblox-ts` for what roblox-ts refuses too, where Bloodmoon
 * prints `bloodmoon`, as it does for what only it cannot do. The text tells the two apart.
 */
export const stockCode = (code, text) => (code === "bloodmoon" && BEGINNINGS.some(start => text.startsWith(start)) ? "roblox-ts" : code);
