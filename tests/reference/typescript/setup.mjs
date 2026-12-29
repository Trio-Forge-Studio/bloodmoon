// node tests/reference/typescript/setup.mjs
// Installs TypeScript 7.1.2, and 5.9.3 and 6.0.3 to compare it with, in this checkout.
import fs from "node:fs";
import path from "node:path";
import { execSync } from "node:child_process";

const here = import.meta.dirname;
const json = file => JSON.parse(fs.readFileSync(path.join(here, file), "utf8"));
const wanted = json("package.json").dependencies;
const there = name => {
	const file = `node_modules/${name}/package.json`;
	return fs.existsSync(path.join(here, file)) && `npm:typescript@${json(file).version}` === wanted[name];
};
if (!Object.keys(wanted).every(there)) execSync("npm ci --ignore-scripts --no-audit --no-fund", { cwd: here, stdio: "inherit" });
