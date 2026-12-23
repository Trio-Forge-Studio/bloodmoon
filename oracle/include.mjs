// node oracle/include.mjs
// Writes `project/include.blood`: the runtime library roblox-ts copies into every project.
import fs from "node:fs";
import path from "node:path";

const here = import.meta.dirname;
const from = path.join(here, "node_modules/roblox-ts/include");
const constant = (name, file) => {
	const text = fs.readFileSync(path.join(from, file), "utf8");
	return `/// \`${file}\`.\npub const ${name}: str = ${JSON.stringify(text).replaceAll("$", "$$$$")}\n`;
};
const files = fs.readdirSync(from).sort();
if (files.join() !== "Promise.lua,RuntimeLib.lua") throw new Error(`other files: ${files}`);
fs.writeFileSync(
	path.join(here, "../project/include.blood"),
	`namespace project

// Written by oracle/include.mjs from roblox-ts 3.0.0, which is under the MIT license:
// Copyright (c) 2022 roblox-ts. Promise.lua is Copyright (c) 2018-2020 Eryn L. K., also MIT.

${constant("RUNTIME_LIB", "RuntimeLib.lua")}
${constant("PROMISE", "Promise.lua")}`,
);
