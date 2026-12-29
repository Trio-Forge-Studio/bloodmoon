// Bloodmoon names the name that it refuses, and roblox-ts does not. For a value of the browser it says what to use, and TypeScript does not. This turns our texts of `packages/syntax/src/refused_names.blood`
// back into those of roblox-ts, by the rule of its `as_stock`, so that every script that compares the texts can go on doing so.
import fs from "node:fs";
import path from "node:path";

const messages = fs.readFileSync(path.join(import.meta.dirname, "../../packages/syntax/src/messages.blood"), "utf8");
const stock = name => JSON.parse(new RegExp(`pub const ${name}: str = (".*")`).exec(messages)[1]);
const [INVALID, RESERVED, MEMBER] = ["NO_INVALID_IDENTIFIER", "NO_RESERVED_IDENTIFIER", "NO_RESERVED_CLASS_FIELDS"].map(stock);

const PAGE = "https://roblox-ts.com/docs/quick-start#project-folder-setup";
const DOM = " Do you need to change your target library? Try changing the 'lib' compiler option to include 'dom'.";

export const asStock = said =>
	said
		.replaceAll("https://bloodmoon-rbx.dev/docs/configuration/tsconfig/", PAGE)
		.replace(/Cannot find name '(\w+)', which Roblox does not have\. Use [^\n]*? instead\./g, (_, name) => `Cannot find name '${name}'.${name === "console" ? DOM : ""}`)
		.replace(/Cannot use the name `[^`]*`([^]*?)Give it another name\./g, (_, why) =>
			why.startsWith(" for a member of a class, ") ? MEMBER : why.startsWith(", which the compiled Luau needs") ? RESERVED : INVALID,
		);

const one = text => text.replace(/\s+/g, " ").trim();
const NAMES = [INVALID, RESERVED].map(one);
/// Whether roblox-ts says with `text` that a variable has a name which Luau cannot have, or which its own Luau uses. Such a variable
/// goes by another name in our Luau (`packages/compiler/src/lower/own_words.blood`), so that is no reason to refuse a program.
export const isName = text => NAMES.includes(one(text));
