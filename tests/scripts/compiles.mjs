// node tests/scripts/compiles.mjs [FILE or FOLDER...]
// Gives Luau files to Luau's own compiler, without running anything, and says which it cannot read: a game with
// one of them does not start it at all. Without a name, the expected files of all fixtures, also of those that
// `run.mjs` leaves out, and those of roblox-ts's own tests, of which a file holds many cases. Exits with 1 when there is
// one, but for the fixtures of what `docs/differences.md` lists under "The file does not load": there, when one is read
// again and has to leave the list. `../fuzz/both.mjs` and `public.mjs` ask the same.
//
// Lune has an older Luau than Roblox. Where `bloodmoon-luau` is there, of `apps/bloodmoon-luau/`, from `$BLOODMOON_LUAU` or
// where its build leaves it, what Lune cannot read is asked of it too, and its answer counts.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const here = path.join(import.meta.dirname, "../fixtures");

/** Rokit only offers a tool where a manifest names it, so look for the newest it holds. */
export function lune() {
	if (process.env.LUNE) return process.env.LUNE;
	const store = path.join(os.homedir(), ".rokit/tool-storage/lune-org/lune");
	if (!fs.existsSync(store)) return "lune";
	const newest = fs.readdirSync(store).sort((a, b) => a.localeCompare(b, "en", { numeric: true })).at(-1);
	return path.join(store, newest, process.platform === "win32" ? "lune.exe" : "lune");
}

/** `bloodmoon-luau`, or `undefined` where nobody has built it. */
export function newer() {
	if (process.env.BLOODMOON_LUAU) return process.env.BLOODMOON_LUAU;
	const built = path.join(here, "../../apps/bloodmoon-luau/try", process.platform === "win32" ? "bloodmoon-luau.exe" : "bloodmoon-luau");
	return fs.existsSync(built) ? built : undefined;
}

/** What Luau's compiler says of each of `codes`, or "" of one that it reads. */
export function refusals(codes) {
	const said = lunes(codes);
	const exe = newer();
	const unread = said.flatMap((why, i) => (why === "" ? [] : [i]));
	if (!exe || unread.length === 0) return said;
	const dir = fs.mkdtempSync(path.join(os.tmpdir(), "bloodmoon-compiles-"));
	try {
		const job = path.join(dir, "job");
		fs.writeFileSync(job, unread.map(i => `${Buffer.byteLength(codes[i])}\n${codes[i]}`).join(""));
		const done = spawnSync(exe, [path.join(import.meta.dirname, "run/compiled_newer.luau"), job], { encoding: "utf8", timeout: 120_000, maxBuffer: 1 << 28 });
		if (done.error || done.status !== 0) throw done.error ?? new Error(done.stdout + done.stderr);
		const again = done.stdout.split("\n").slice(0, -1);
		if (again.length !== unread.length) throw new Error(`${exe} answers for ${again.length} of ${unread.length} files: ${done.stdout.slice(0, 500)}`);
		for (const [n, i] of unread.entries()) if (again[n] === "") said[i] = "";
		return said;
	} finally {
		fs.rmSync(dir, { recursive: true });
	}
}

/** The same, asked of Lune alone. */
function lunes(codes) {
	if (codes.length === 0) return [];
	const dir = fs.mkdtempSync(path.join(os.tmpdir(), "bloodmoon-compiles-"));
	try {
		const [from, to] = [path.join(dir, "from.json"), path.join(dir, "to.json")];
		fs.writeFileSync(from, JSON.stringify(codes));
		const done = spawnSync(lune(), ["run", path.join(import.meta.dirname, "run/compiled.luau"), from, to], { encoding: "utf8", timeout: 120_000 });
		if (done.error || done.status !== 0) throw done.error ?? new Error(done.stdout + done.stderr);
		return JSON.parse(fs.readFileSync(to, "utf8")).map(said => said.replace(/^(\d+): /, "line $1: "));
	} finally {
		fs.rmSync(dir, { recursive: true });
	}
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
	const asked = process.argv.slice(2);
	// `place/` has scripts that are given, and not made, and `stock/` what roblox-ts makes where ours is another.
	const others = ["place", "stock"].map(folder => path.join(here, folder) + path.sep);
	const files = (asked.length > 0 ? asked : [here]).flatMap(at => fs.statSync(at).isFile() ? [at]
		: fs.readdirSync(at, { recursive: true, withFileTypes: true }).filter(e => e.isFile() && /\.luau?$/.test(e.name)).map(e => path.join(e.parentPath, e.name)))
		.filter(f => asked.length > 0 || !others.some(folder => f.startsWith(folder)));
	const parts = files.flatMap(f => {
		const text = fs.readFileSync(f, "utf8");
		const name = path.relative(process.cwd(), f);
		if (!/^-- (CASE|REFUSED) \d+\n/.test(text)) {
			// `kit/ways.luau` holds the scripts of a whole project, one behind the other.
			const [first, ...later] = text.split(/\n(?=-- Compiled with )/);
			// What stands above the line of the first script, such as `--!native`, belongs to it.
			const scripts = first.startsWith("-- Compiled with ") || later.length === 0 ? [first, ...later] : [`${first}\n${later[0]}`, ...later.slice(1)];
			return scripts.map((script, i) => ({ name: scripts.length > 1 ? `${name}, script ${i + 1}` : name, text: script }));
		}
		const [, ...cases] = text.split(/^-- (CASE|REFUSED) (\d+)\n/m);
		return cases.flatMap((kind, i) => (i % 3 === 0 && kind === "CASE" ? [{ name: `${name}, case ${cases[i + 1]}`, text: cases[i + 2] }] : []));
	});
	const [, rows = ""] = fs.readFileSync(path.join(here, "../../docs/differences.md"), "utf8").split("\nThe file does not load:\n");
	const known = new Set([...rows.matchAll(/^\|.*\|$/gm)].flatMap(row => [...row[0].matchAll(/`(\w+)`/g)]).map(m => path.join(here, `${m[1]}.luau`)));
	const said = refusals(parts.map(p => p.text));
	let [unread, wrong] = [0, 0];
	for (const [i, why] of said.entries()) {
		const listed = known.has(path.resolve(parts[i].name));
		if (why !== "") unread++;
		if ((why !== "") !== listed) wrong++;
		if (why !== "") console.log(`${listed ? "known: " : ""}${parts[i].name}: ${why}`);
		else if (listed) console.log(`${parts[i].name}: Luau reads it, so it can leave the list in docs/differences.md`);
	}
	console.log(`Luau reads ${parts.length - unread} of ${parts.length}, in ${files.length} files`);
	process.exitCode = wrong > 0 ? 1 : 0;
}
