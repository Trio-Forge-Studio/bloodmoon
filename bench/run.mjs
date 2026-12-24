// node bench/run.mjs            the benchmark, next to stock roblox-ts
// node bench/run.mjs quick      without the 100,000 lines and without roblox-ts
// node bench/run.mjs grow       what costs more than its share as a program grows
// node bench/run.mjs grow CASE  all the numbers of one case of grow.blood
// Run `node oracle/setup.mjs` once before.
import fs from "node:fs";
import path from "node:path";
import { execFileSync, spawnSync } from "node:child_process";

const root = path.join(import.meta.dirname, "..");
const out = path.join(root, "bench/out");
const tool = path.join(out, "bench.exe");
const [mode, only] = process.argv.slice(2);

// Only the entry a package names may use the machine, so the benchmark is built as a package
// of its own, from a copy of the sources.
const build = path.join(out, "build");
fs.mkdirSync(build, { recursive: true });
for (const dir of ["syntax", "library", "rbxts", "rojo", "check", "lower", "luau", "bench"]) {
	fs.mkdirSync(path.join(build, dir), { recursive: true });
	const names = fs.readdirSync(path.join(root, dir)).filter(f => f.endsWith(".blood"));
	for (const f of fs.readdirSync(path.join(build, dir))) if (!names.includes(f)) fs.unlinkSync(path.join(build, dir, f));
	for (const f of names) fs.copyFileSync(path.join(root, dir, f), path.join(build, dir, f));
}
fs.writeFileSync(path.join(build, "package.blood"), 'Package {\n    name: "bench"\n    entry: "bench.main"\n}\n');
execFileSync("blood", ["build", "-o", tool], { cwd: build, stdio: "inherit" });

const run = (command, args) => {
	const done = spawnSync(command, args, { cwd: root, encoding: "utf8", maxBuffer: 1 << 28 });
	const lines = done.stderr.trim().split("\n");
	for (const line of new Set(lines)) if (line.startsWith("!")) console.log(line);
	return lines.filter(l => !l.startsWith("!")).map(l => l.split(" "));
};
const table = (head, rows) => {
	const all = [head, ...rows].map(r => r.map(String));
	const wide = head.map((_, i) => Math.max(...all.map(r => r[i].length)));
	for (const r of all) console.log(r.map((x, i) => (i ? x.padStart(wide[i]) : x.padEnd(wide[i]))).join("  "));
	console.log();
};
const ms = us => (us / 1000).toFixed(1);
const mb = bytes => (bytes / 1e6).toFixed(1);

if (mode === "grow") {
	// How much more the last doubling cost: 2 is linear, 4 quadratic. Allocations and bytes
	// are exact, and the time is the best of three, so only a large excess counts there.
	const worse = [];
	const rows = [];
	for (const [name, stage, ...n] of run(tool, ["grow", "1", only ?? "all"])) {
		const [us, allocs, bytes, us2, allocs2, bytes2] = n.slice(-6).map(Number);
		const by = (x, y) => (y / Math.max(x, 1)).toFixed(1);
		const row = [name, stage, ms(us2), by(us, us2), allocs2, by(allocs, allocs2), mb(bytes2), by(bytes, bytes2)];
		rows.push(row);
		if ((bytes2 > 1e6 && bytes2 > bytes * 2.5) || (allocs2 > 1e4 && allocs2 > allocs * 2.5) || (us2 > 3000 && us2 > us * 3.2)) worse.push(row);
	}
	table(["case", "stage", "ms", "x", "allocs", "x", "MB", "x"], only ? rows : worse);
	process.exit();
}

/** The best time of each stage over several runs. */
const best = rows => {
	const by = new Map();
	for (const [stage, us, allocs, bytes, peak] of rows) {
		const old = by.get(stage);
		if (!old) by.set(stage, { us: +us, allocs: +allocs, bytes: +bytes, peak: +peak });
		else old.us = Math.min(old.us, +us);
	}
	return by;
};
const compare = (title, file, what, runs) => {
	const ours = best(run(tool, [what, String(runs), file]));
	const theirs = new Map();
	if (mode !== "quick") {
		for (let i = 0; i < (runs > 5 ? 2 : 1); i++) {
			for (const [stage, us] of run("node", ["bench/roblox.mjs", file, what])) {
				theirs.set(stage, Math.min(theirs.get(stage) ?? Infinity, +us));
			}
		}
	}
	console.log(title);
	const rows = [...ours].map(([stage, s]) => {
		const r = theirs.get(stage);
		return [stage, ms(s.us), s.allocs, mb(s.bytes), mb(s.peak), r ? ms(r) : "-"];
	});
	table(["stage", "ms", "allocs", "MB allocated", "MB peak", "roblox-ts ms"], rows);
	if (theirs.has("peak")) {
		const program = theirs.has("program") ? `, ${ms(theirs.get("program"))} ms to read the project` : "";
		const whole = theirs.has("whole") ? `, ${ms(theirs.get("whole"))} ms in all` : "";
		console.log(`roblox-ts: ${mb(theirs.get("peak"))} MB peak${program}${whole}\n`);
	}
};

for (const lines of mode === "quick" ? [1000, 10000] : [1000, 10000, 100000]) {
	const file = path.join(out, `${lines}.ts`);
	run(tool, ["gen", String(lines), file]);
	compare(`${lines} lines`, file, "stages", lines > 10000 ? 3 : 10);
}
compare("1000 lines with the real declarations", path.join(out, "1000.ts"), "real", 3);
const types = path.join(root, "oracle/node_modules/@rbxts/types/include/generated");
for (const name of ["None.d.ts", "enums.d.ts", "PluginSecurity.d.ts"]) compare(name, path.join(types, name), "parse", 5);
