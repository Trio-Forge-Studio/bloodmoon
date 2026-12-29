// node tests/scripts/parts.mjs PART OF [--jobs N]
// Rewrites what stock roblox-ts makes of the projects in tests/fixtures/projects, as `projects.mjs` does, for one of `OF` parts of them, counted
// from 1, and N projects at once, 4 without it. Says each one when it is done. All of them one after the other take more than three hours.
import fs from "node:fs";
import path from "node:path";
import { spawn } from "node:child_process";
import { casesOf, projects } from "./laid.mjs";

const args = process.argv.slice(2);
const at = args.indexOf("--jobs");
const jobs = at < 0 ? 4 : Number(args.splice(at, 2)[1]);
const [part, of] = args.map(Number);
if (!(part >= 1 && part <= of && jobs >= 1)) throw new Error("node tests/scripts/parts.mjs PART OF [--jobs N]");

// The longest first, each to the part that has the least.
const parts = Array.from({ length: of }, () => ({ builds: 0, names: [] }));
for (const { name, builds } of projects().map(name => ({ name, builds: 1 + casesOf(name).length })).sort((a, b) => b.builds - a.builds || (a.name < b.name ? -1 : 1))) {
	const least = parts.reduce((a, b) => (b.builds < a.builds ? b : a));
	least.builds += builds;
	least.names.push(name);
}
const { builds, names } = parts[part - 1];
console.log(`part ${part} of ${of}: ${names.length} projects, ${builds} builds`);

const began = Date.now();
const failed = [];
const next = names[Symbol.iterator]();
await Promise.all(Array.from({ length: jobs }, async () => {
	for (const name of next) {
		const run = spawn(process.execPath, [path.join(import.meta.dirname, "projects.mjs"), name], { stdio: ["ignore", "pipe", "pipe"] });
		let said = "";
		for (const from of [run.stdout, run.stderr]) from.setEncoding("utf8").on("data", text => (said += text));
		const status = await new Promise(done => run.on("close", done));
		if (status !== 0) failed.push(name);
		console.log(`${status === 0 ? "ok    " : "FAILED"} ${name}, after ${Math.round((Date.now() - began) / 1000)} s${said === "" ? "" : `\n${said.trimEnd()}`}`);
	}
}));
if (failed.length > 0) {
	console.error(`failed: ${failed.join(", ")}`);
	process.exitCode = 1;
}
