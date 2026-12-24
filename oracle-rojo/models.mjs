// node oracle-rojo/models.mjs [--tool PROGRAM] [NAME...]
// Holds what Bloodmoon makes of models and places to what Rojo makes of them: the binary ones among the test files
// of rbx-dom and those in `golden/place/models/`, or only those whose path has a NAME. For each file:
//   1. a `.rbxm` of ours against the one Rojo builds from a project whose `$path` is that file, unpacked, chunk by chunk;
//   2. the `.rbxmx` Rojo builds from our `.rbxm` against the one it builds from its own `.rbxm`. That from the file
//      itself would lack the defaults that a binary file gives to the instances without a value.
// Rojo takes a model with one root only, so both read the file with its instances put into a Folder.
// PROGRAM is `place.tool.main`, built to `oracle-rojo/work/tool` when nothing else is said.
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { title, unpack, wrapped } from "./rbxm.mjs";

const here = import.meta.dirname;
const args = process.argv.slice(2);
const at = args.indexOf("--tool");
const tool = path.resolve(at < 0 ? `${here}/work/tool` : args.splice(at, 2)[1]);
const rojo = path.join(here, "bin", process.platform === "win32" ? "rojo.exe" : "rojo");
const work = `${here}/work/models`;
fs.rmSync(work, { recursive: true, force: true });
fs.mkdirSync(work, { recursive: true });

const files = ["rbx-dom/test-files", "../golden/place/models"]
	.filter(dir => fs.existsSync(`${here}/${dir}`))
	.flatMap(dir => fs.readdirSync(`${here}/${dir}`, { recursive: true }).map(file => `${dir}/${file}`))
	.filter(file => /\.rbx[ml]$/.test(file) && (args.length === 0 || args.some(name => file.includes(name))))
	.sort();

/** Runs a program in the work folder. Answers what it says when it fails. */
const run = (program, ...args) => {
	const done = spawnSync(program, args, { cwd: work, encoding: "utf8" });
	if (done.error) throw done.error;
	return done.status === 0 ? undefined : done.stderr.trim() || `status ${done.status}, ${done.signal}`;
};
const rojoBuilds = (from, to) => {
	fs.writeFileSync(`${work}/default.project.json`, JSON.stringify({ name: "model", tree: { $path: from } }));
	return run(rojo, "--color", "never", "build", "-o", to);
};

/** What Rojo gives a Model that lacks it, because it is in a project. Reading a project is to do that, not writing a file. */
const isRojos = name => name.endsWith(".NeedsPivotMigration");

/** The first difference between two files, or nothing. */
function difference(rojos, ours) {
	const list = file => {
		const classes = new Map();
		return new Map(file.chunks.map(chunk => [title(chunk, classes), chunk.data]));
	};
	const [theirs, mine] = [list(rojos), list(ours)];
	const missing = [...theirs.keys()].filter(name => !mine.has(name) && !isRojos(name));
	const extra = [...mine.keys()].filter(name => !theirs.has(name));
	if (missing.length + extra.length > 0) return `missing: ${missing.join(", ") || "none"}; too many: ${extra.join(", ") || "none"}`;
	for (const name of theirs.keys()) if (!mine.has(name)) theirs.delete(name);
	for (const [name, data] of theirs) {
		const other = mine.get(name);
		if (data.equals(other)) continue;
		let i = 0;
		while (i < data.length && data[i] === other[i]) i++;
		const near = bytes => bytes.subarray(Math.max(0, i - 8), i + 24).toString("hex");
		return `${name}, byte ${i} of ${data.length} and ${other.length}:\n    Rojo ${near(data)}\n    ours ${near(other)}`;
	}
	const [x, y] = [[...theirs.keys()], [...mine.keys()]];
	const i = x.findIndex((name, i) => name !== y[i]);
	if (i >= 0) return `chunk ${i} is ${x[i]} for Rojo and ${y[i]} for us`;
	if (rojos.classes !== ours.classes || rojos.instances !== ours.instances) return "the counts in the header";
}

function check(file) {
	fs.writeFileSync(`${work}/in.rbxm`, wrapped(fs.readFileSync(`${here}/${file}`), "model"));
	const refused = rojoBuilds("in.rbxm", "rojo.rbxm");
	const failed = run(tool, "convert", "in.rbxm", "ours.rbxm");
	if (refused && failed) console.log(`${file}\n    refused by both: ${refused}\n    ours: ${failed}`);
	if (refused || failed) return refused && failed ? undefined : `Rojo: ${refused ?? "reads it"}\n    ours: ${failed ?? "reads it"}`;
	const found = difference(unpack(fs.readFileSync(`${work}/rojo.rbxm`)), unpack(fs.readFileSync(`${work}/ours.rbxm`)));
	if (found) return found;
	const [theirs, again] = [rojoBuilds("rojo.rbxm", "rojo.rbxmx"), rojoBuilds("ours.rbxm", "again.rbxmx")];
	if (theirs || again) return theirs === again ? undefined : `Rojo does not read ours: ${again ?? theirs}`;
	const [x, y] = ["rojo.rbxmx", "again.rbxmx"].map(name => fs.readFileSync(`${work}/${name}`, "utf8").split("\n"));
	const i = x.findIndex((line, i) => line !== y[i]);
	if (i >= 0 || x.length !== y.length) return `the XML of Rojo, line ${i + 1}:\n    Rojo ${x[i]}\n    ours ${y[i]}`;
}

let wrong = 0;
for (const file of files) {
	const found = check(file);
	if (found) {
		wrong++;
		console.log(`${file}\n    ${found}`);
	}
}
console.log(`${files.length - wrong} of ${files.length} files are the same`);
process.exitCode = wrong > 0 ? 1 : 0;
