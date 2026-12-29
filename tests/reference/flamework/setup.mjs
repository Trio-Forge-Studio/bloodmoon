// node tests/reference/flamework/setup.mjs
// Installs stock roblox-ts 3.0.0-dev-d850993 with Flamework 1.3.2 and its transformer, in this checkout.
import fs from "node:fs";
import path from "node:path";
import { execSync } from "node:child_process";

const here = import.meta.dirname;
const json = file => JSON.parse(fs.readFileSync(path.join(here, file), "utf8"));
const installed = "node_modules/roblox-ts/package.json";
if (!fs.existsSync(path.join(here, installed)) || json(installed).version !== json("package.json").dependencies["roblox-ts"]) {
	execSync("npm ci --no-audit --no-fund", { cwd: here, stdio: "inherit" });
}
