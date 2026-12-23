// node oracle/include.mjs
// Writes `project/include.blood`: the runtime library roblox-ts copies into every project.
import fs from "node:fs";
import path from "node:path";

const here = import.meta.dirname;
const from = path.join(here, "node_modules/roblox-ts/include");
const { version } = JSON.parse(fs.readFileSync(path.join(from, "../package.json"), "utf8"));
const [notice] = /Copyright.*/.exec(fs.readFileSync(path.join(from, "../LICENSE"), "utf8"));
const constant = (name, file) => {
	const text = fs.readFileSync(path.join(from, file), "utf8");
	return `/// \`${file}\`.\npub const ${name}: str = ${JSON.stringify(text).replaceAll("$", "$$$$")}\n`;
};
const files = fs.readdirSync(from).sort();
if (files.join() !== "Promise.luau,RuntimeLib.luau") throw new Error(`other files: ${files}`);
fs.writeFileSync(
	path.join(here, "../project/include.blood"),
	`namespace project

// Written by oracle/include.mjs from roblox-ts ${version}, which is under the MIT license:
// ${notice}. Promise.luau, from evaera/roblox-lua-promise, is
// Copyright (c) 2019 Eryn L. K., also MIT.

${constant("RUNTIME_LIB", "RuntimeLib.luau")}
${constant("PROMISE", "Promise.luau")}`,
);
