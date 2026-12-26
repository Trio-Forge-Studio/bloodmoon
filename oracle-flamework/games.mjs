// node oracle-flamework/games.mjs [--refresh] [NAME...]
// Builds the whole games of golden/flamework/games, or the ones named, with a built
// `bloodmoon.exe`, and compares every file with `expected/`. With --refresh, stock roblox-ts and
// Flamework's transformer write that folder. Unlike the fixtures beside them, a game has many
// files (and packages of its own, in `packages`, or at places of their own, by `installed.json`): its identifiers and the order of its types depend on all of them.
// `expected/` is written on Windows, where a folder lists `_` after the letters. Elsewhere it comes before
// the small ones, and globs find files in that order: there, stock says what the files with globs should be.
// Needs `node oracle-flamework/setup.mjs` once. Exits with 1 when something is different.
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";

const here = import.meta.dirname;
const golden = path.join(here, "../golden/flamework/games");
const exe = path.join(here, "..", process.platform === "win32" ? "bloodmoon.exe" : "bloodmoon");
const cli = path.join(here, "node_modules/roblox-ts/out/CLI/cli.js");
const dir = path.join(here, "out", "game");

const refresh = process.argv.includes("--refresh");
const asked = process.argv.slice(2).filter(a => a !== "--refresh");

const files = (root, at = "") =>
	!fs.existsSync(path.join(root, at))
		? []
		: fs.readdirSync(path.join(root, at), { withFileTypes: true }).flatMap(e => {
				const to = at === "" ? e.name : `${at}/${e.name}`;
				return e.isDirectory() ? files(root, to) : [to];
			});

/** Every file a build of `game` makes, by its path. */
const build = (game, command, args) => {
	fs.rmSync(dir, { recursive: true, force: true });
	fs.mkdirSync(dir, { recursive: true });
	for (const f of files(`${golden}/${game}`).filter(f => !f.startsWith("expected/"))) {
		const to = `${dir}/${f.replace(/^packages\//, "node_modules/")}`;
		fs.mkdirSync(path.dirname(to), { recursive: true });
		fs.copyFileSync(`${golden}/${game}/${f}`, to);
	}
	// What a game has at other places than usual: by place in `node_modules`, where it is in the shared ones. These are copies, without
	// the packages inside them, as a link leads to what its package finds there.
	const own = `${dir}/installed.json`;
	for (const [to, from] of Object.entries(fs.existsSync(own) ? JSON.parse(fs.readFileSync(own, "utf8")) : {}))
		fs.cpSync(`${here}/node_modules/${from}`, `${dir}/node_modules/${to}`, { recursive: true, filter: f => !path.relative(`${here}/node_modules/${from}`, f).split(path.sep).includes("node_modules") });
	for (const scope of fs.readdirSync(`${here}/node_modules`).filter(n => !n.startsWith("."))) {
		const parts = scope.startsWith("@") ? fs.readdirSync(`${here}/node_modules/${scope}`).map(n => `${scope}/${n}`) : [scope];
		for (const p of parts) {
			if (fs.existsSync(`${dir}/node_modules/${p}`)) continue;
			fs.mkdirSync(path.dirname(`${dir}/node_modules/${p}`), { recursive: true });
			fs.symlinkSync(path.join(here, "node_modules", p), `${dir}/node_modules/${p}`, "junction");
		}
	}
	const done = spawnSync(command, args, { cwd: dir, encoding: "utf8" });
	const said = (done.stdout + done.stderr).trim();
	if (done.status !== 0) return said || `exit ${done.status}`;
	const made = [...files(dir, "out"), ...files(dir, "include/flamework"), "flamework.build"];
	return new Map(made.map(f => [f, fs.readFileSync(`${dir}/${f}`, "utf8")]));
};

const windows = process.platform === "win32";
/** The files that list what globs found. */
const listing = ["flamework.build", "include/flamework/globs.json"];

let wrong = 0;
for (const game of fs.readdirSync(golden).filter(g => asked.length === 0 || asked.includes(g))) {
	const expected = `${golden}/${game}/expected`;
	const made = refresh ? build(game, "node", [cli]) : build(game, exe, ["-p", dir]);
	if (typeof made === "string") {
		console.log(`${game}: refused: ${made.split("\n").slice(0, 5).join("\n")}`);
		wrong++;
		continue;
	}
	if (refresh && !windows && made.has(listing[1])) {
		console.log(`${game}: has globs, so only Windows can refresh it`);
		wrong++;
		continue;
	}
	if (refresh) {
		fs.rmSync(expected, { recursive: true, force: true });
		for (const [f, text] of made) {
			fs.mkdirSync(path.dirname(`${expected}/${f}`), { recursive: true });
			fs.writeFileSync(`${expected}/${f}`, text);
		}
		console.log(`${game}: ${made.size} files`);
		continue;
	}
	const want = new Map(files(expected).map(f => [f, fs.readFileSync(`${expected}/${f}`, "utf8")]));
	if (!windows && listing.some(f => want.has(f) && want.get(f) !== made.get(f)) && want.has(listing[1])) {
		const stock = build(game, "node", [cli]);
		if (typeof stock === "string") throw new Error(`stock refuses ${game}: ${stock}`);
		for (const f of listing) want.set(f, stock.get(f));
		console.log(`${game}: stock was asked for the order of its globs on this system`);
	}
	const off = [...new Set([...want.keys(), ...made.keys()])].filter(f => want.get(f) !== made.get(f));
	for (const f of off) {
		const [x, y] = [made, want].map(m => (m.get(f) ?? "").split("\n"));
		const at = y.findIndex((line, i) => line !== x[i]);
		console.log(`${game}: ${f}\n  have:  ${x[at]}\n  want:  ${y[at]}`);
	}
	console.log(`${game}: ${want.size - off.length} of ${want.size} files the same`);
	if (off.length > 0) wrong++;
}
fs.rmSync(dir, { recursive: true, force: true });
process.exit(wrong ? 1 : 0);
