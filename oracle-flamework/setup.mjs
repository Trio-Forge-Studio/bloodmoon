// node oracle-flamework/setup.mjs
// Installs stock roblox-ts 3.0.0 with Flamework 1.3.2 and its transformer, in this checkout.
import fs from "node:fs";
import path from "node:path";
import { execSync } from "node:child_process";

const here = import.meta.dirname;
if (!fs.existsSync(path.join(here, "node_modules/rbxts-transformer-flamework"))) {
	execSync("npm ci --no-audit --no-fund", { cwd: here, stdio: "inherit" });
}
