// import "../oracle-7/on-six.mjs";
// First in a script that asks stock roblox-ts: runs it anew, and whatever it runs, with `stock.cjs`, so that their TypeScript is 6.0.3
// with the order of 7.1.2. Does nothing where that is so already. With ON_SIX=five it stays 5.9.3.
import path from "node:path";
import { spawnSync } from "node:child_process";

if (!globalThis.stockOnSix) {
	const hook = `--require=${JSON.stringify(path.join(import.meta.dirname, "stock.cjs"))}`;
	const env = { ...process.env, NODE_OPTIONS: [process.env.NODE_OPTIONS, hook].filter(Boolean).join(" ") };
	const run = spawnSync(process.execPath, [...process.execArgv, ...process.argv.slice(1)], { stdio: "inherit", env });
	if (run.error) throw run.error;
	process.exit(run.status ?? 1);
}
