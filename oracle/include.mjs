// node oracle/include.mjs
// Writes `project/include.blood`: the runtime library that is copied into every project. It is our own, `project/luau`, made
// from that of roblox-ts.
import fs from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";

const here = import.meta.dirname;
const from = path.join(here, "node_modules/roblox-ts/include");
const { version } = JSON.parse(fs.readFileSync(path.join(from, "../package.json"), "utf8"));
const [notice] = /Copyright.*/.exec(fs.readFileSync(path.join(from, "../LICENSE"), "utf8"));
const own = path.join(here, "../project/luau");
/** The files of roblox-ts that ours are made from. When one is another, take over what changed, then write its hash here. */
const MADE_FROM = {
	"Promise.luau": "2b43d061e3082514ca9927f53b6f14ee12f7d59ad2411346eb9d8e7ea2cc4b38",
	"RuntimeLib.luau": "8c098539b34fb9e2e290bad64a505fd87b7ba35f6294833a8d6ecb3aa79ca2b5",
};
const constant = (name, file) => {
	const text = fs.readFileSync(path.join(own, file), "utf8");
	return `/// \`${file}\`.\npub const ${name}: str = ${JSON.stringify(text).replaceAll("$", "$$$$")}\n`;
};
const files = fs.readdirSync(from).sort();
if (files.join() !== "Promise.luau,RuntimeLib.luau") throw new Error(`other files: ${files}`);
for (const file of files) {
	const now = createHash("sha256").update(fs.readFileSync(path.join(from, file))).digest("hex");
	if (now !== MADE_FROM[file]) throw new Error(`${file} of roblox-ts ${version} is another one than ours is made from: ${now}`);
}
fs.writeFileSync(
	path.join(here, "../project/include.blood"),
	`namespace project

// Written by oracle/include.mjs from roblox-ts ${version}, which is under the MIT license:
// ${notice}. Promise.luau, from evaera/roblox-lua-promise, is
// Copyright (c) 2019 Eryn L. K., also MIT. Both are changed: their source is project/luau.

${constant("RUNTIME_LIB", "RuntimeLib.luau")}
${constant("PROMISE", "Promise.luau")}`,
);
