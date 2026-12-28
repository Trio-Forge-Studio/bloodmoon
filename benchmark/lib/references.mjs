// What an untimed reference wrote, kept on disk.
//
// A kept output is named by a hash of all that made it: every file of the project as the compiler
// finds it (the edited source, tsconfig.json, Rojo project, package.json, flamework.build), the
// lockfile of its packages and what npm says is installed, the versions of roblox-ts, TypeScript,
// the transformers and Node, and the command line; and that for each build of a series in turn,
// since with Flamework what roblox-ts writes after an edit can depend on the builds before it. When
// one of these changes the name does, and the outputs are made again, all of them.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import crypto from "node:crypto";
import zlib from "node:zlib";
import { execFileSync } from "node:child_process";
import { BENCH, STACKS, stackDir } from "./assemble.mjs";

const WINDOWS = process.platform === "win32";

/** One folder per machine, shared by every checkout and by check.mjs. */
export const cacheRoot = path.resolve(
	process.env.BLOODMOON_BENCH_CACHE ??
		(WINDOWS
			? path.join(process.env.LOCALAPPDATA ?? path.join(os.homedir(), "AppData", "Local"), "bloodmoon-benchmark")
			: path.join(process.env.XDG_CACHE_HOME ?? path.join(os.homedir(), ".cache"), "bloodmoon-benchmark")),
);
const FOLDER = path.join(cacheRoot, "outputs");

/** The name of what `c` writes from the project in `dir`, as it is now. Outputs are not part of it. */
export function referenceName(c, dir) {
	const h = crypto.createHash("sha256");
	const add = (name, bytes) => h.update(`${name}\0${bytes.length}\0`).update(bytes);
	const { args } = c.build(dir);
	// A stack has the same name wherever it lies.
	add("made by", Buffer.from(JSON.stringify([1, c.id, c.version(), args.map(a => a.replaceAll(dir, "PROJECT").replaceAll(stackDir(c.stack), path.join(STACKS, c.stack)).replaceAll(BENCH, "BENCH"))])));
	for (const lock of ["package-lock.json", "node_modules/.package-lock.json"]) add(lock, fs.readFileSync(path.join(stackDir(c.stack), lock)));
	const walk = (at, rel) => {
		for (const entry of fs.readdirSync(at, { withFileTypes: true }).sort((a, b) => (a.name < b.name ? -1 : 1))) {
			const r = rel ? `${rel}/${entry.name}` : entry.name;
			if (["node_modules", "out", "include"].includes(r)) continue;
			if (entry.isDirectory()) walk(path.join(at, entry.name), r);
			else add(r, fs.readFileSync(path.join(at, entry.name)));
		}
	};
	walk(dir, "");
	return h.digest("hex");
}

/** The name of what a series of builds writes: `[step, name]` of each, in order. */
export const chainName = names => crypto.createHash("sha256").update(JSON.stringify(names)).digest("hex");

/** `{ made, steps: { step: { file: hash } }, texts: { hash: text } }`, or undefined when never made. */
export function loadReference(name) {
	const at = path.join(FOLDER, `${name}.json.gz`);
	return fs.existsSync(at) ? JSON.parse(zlib.gunzipSync(fs.readFileSync(at)).toString("utf8")) : undefined;
}

export function saveReference(name, value) {
	fs.mkdirSync(FOLDER, { recursive: true });
	const at = path.join(FOLDER, `${name}.json.gz`);
	const part = `${at}.${process.pid}`;
	fs.writeFileSync(part, zlib.gzipSync(JSON.stringify(value)));
	fs.renameSync(part, at);
}

const git = (...args) => execFileSync("git", args, { cwd: BENCH, encoding: "utf8", maxBuffer: 1 << 30 }).trim();
const GAME = ["game", "generator", "lib/assemble.mjs"];

/** The commit that last changed the game. */
export const gameCommit = (rev = "HEAD") => git("log", "-1", "--format=%h", rev, "--", ...GAME);
