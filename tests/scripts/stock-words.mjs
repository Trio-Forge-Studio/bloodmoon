// Bloodmoon names the name that it refuses, and roblox-ts does not. This turns our texts of `packages/syntax/src/refused_names.blood`
// back into those of roblox-ts, by the rule of its `as_stock`, so that every script that compares the texts can go on doing so.
import fs from "node:fs";
import path from "node:path";

const messages = fs.readFileSync(path.join(import.meta.dirname, "../../packages/syntax/src/messages.blood"), "utf8");
const stock = name => JSON.parse(new RegExp(`pub const ${name}: str = (".*")`).exec(messages)[1]);
const [INVALID, RESERVED, MEMBER] = ["NO_INVALID_IDENTIFIER", "NO_RESERVED_IDENTIFIER", "NO_RESERVED_CLASS_FIELDS"].map(stock);

export const asStock = said =>
	said.replace(/Cannot use the name `[^`]*`([^]*?)Give it another name\./g, (_, why) =>
		why.startsWith(" for a member of a class, ") ? MEMBER : why.startsWith(", which the compiled Luau needs") ? RESERVED : INVALID,
	);
