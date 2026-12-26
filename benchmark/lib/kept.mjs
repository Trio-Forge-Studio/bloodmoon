// What check.mjs and since.mjs keep in the folder of this machine (`cacheRoot` in lib/references.mjs), shared by
// every checkout.
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { spawnSync } from "node:child_process";
import { STACKS } from "./assemble.mjs";
import { cacheRoot } from "./references.mjs";

/** Builds `final` with `make(tmp)` in a folder of its own, then moves it in place, so that two scripts at once cannot see half of it. */
export function once(final, make) {
	if (fs.existsSync(final)) return final;
	const tmp = `${final}.tmp-${process.pid}`;
	fs.rmSync(tmp, { recursive: true, force: true });
	fs.mkdirSync(tmp, { recursive: true });
	// `make` may end the script.
	process.once("exit", () => fs.rmSync(tmp, { recursive: true, force: true }));
	make(tmp);
	try {
		fs.renameSync(tmp, final);
	} catch (error) {
		// Another script made it first.
		fs.rmSync(tmp, { recursive: true, force: true });
		if (!fs.existsSync(final)) throw error;
	}
	return final;
}

/** Keeps the five latest folders under `root` whose name starts with `prefix`, for the other checkouts. */
export function keepLatest(root, prefix) {
	const old = fs
		.readdirSync(root)
		.filter(name => name.startsWith(prefix) && !name.includes(".tmp-"))
		.map(name => ({ name, time: fs.statSync(path.join(root, name)).mtimeMs }))
		.sort((a, b) => b.time - a.time)
		.slice(5);
	for (const { name } of old) fs.rmSync(path.join(root, name), { recursive: true, force: true });
}

const LOCKED = ["package.json", "package-lock.json", ".npmrc"];

/** The packages of `stack`, installed once for each lockfile: `{ key, modules }`. `say` tells that they are, `fail` that they cannot be. */
export function packages(stack, say, fail) {
	const key = LOCKED.reduce((h, f) => h.update(fs.readFileSync(path.join(STACKS, stack, f))), crypto.createHash("sha256")).digest("hex").slice(0, 16);
	const dir = once(path.join(cacheRoot, "stacks", `${stack}-${key}`), tmp => {
		say(`installing the packages of ${stack} in ${cacheRoot} (once)`);
		for (const f of LOCKED) fs.copyFileSync(path.join(STACKS, stack, f), path.join(tmp, f));
		const npm = spawnSync("npm", ["ci", "--no-audit", "--no-fund", "--ignore-scripts"], { cwd: tmp, stdio: "inherit", shell: process.platform === "win32" });
		if (npm.status !== 0) fail("npm ci failed");
	});
	return { key, modules: path.join(dir, "node_modules") };
}
