// node golden/real.mjs [TEXT]
// Compiles every fixture with the real @rbxts declarations rather than the stand-in, and
// counts what stops them. A TEXT argument shows the first difference of the fixtures whose
// name has it. Build ../bloodmoon.exe first, or name another with $BLOODMOON.
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";

const here = import.meta.dirname;
const root = path.join(here, "..");
const exe = process.env.BLOODMOON ?? path.join(root, "bloodmoon.exe");
const text = process.argv[2];
const reasons = new Map();
let passed = 0;
const names = fs.readdirSync(here).filter(f => /\.tsx?$/.test(f) && (text === undefined || f.includes(text)));
for (const name of names) {
	const wanted = fs.readFileSync(path.join(here, name.replace(/\.tsx?$/, ".luau")), "utf8");
	const done = spawnSync(exe, ["--project", "oracle", `golden/${name}`], { cwd: root, encoding: "utf8" });
	if (done.stdout === wanted) {
		passed++;
		continue;
	}
	const said = done.status === 0 ? ["different Luau"] : (done.stderr.trim() || `crashed with ${done.status}`).split("\n");
	if (text !== undefined) {
		console.log(`${name}:\n  ${said.slice(0, 12).join("\n  ")}`);
		if (done.status === 0) {
			const [ours, theirs] = [done.stdout.split("\n"), wanted.split("\n")];
			const at = theirs.findIndex((line, i) => line !== ours[i]);
			console.log(`  line ${at + 1}: ${ours[at]}\n  roblox-ts: ${theirs[at]}`);
		}
	}
	for (const why of new Set(said.map(line => line.replace(/^\S+:\d+:\d+: /, "")))) reasons.set(why, (reasons.get(why) ?? 0) + 1);
}
console.log(`${passed} of ${names.length} fixtures compile alike`);
for (const [why, count] of [...reasons].sort((a, b) => b[1] - a[1]).slice(0, 25)) console.log(`${String(count).padStart(4)}  ${why}`);
