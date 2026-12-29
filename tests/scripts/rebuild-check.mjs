// node tests/scripts/rebuild-check.mjs
// Holds that tests/scripts/rebuild.mjs and tests/scripts/edits.mjs notice a Bloodmoon that keeps files it should make anew. Builds
// one with each mistake below, and expects the random edits to find it. Run it after a change to
// either. It changes a source file while it builds, and puts it back. First it holds that tests/scripts/rebuild.mjs finds nothing
// in the edits of its `planned` with Bloodmoon as it is.
// node tests/scripts/rebuild-check.mjs [TEXT]: only the mistakes with TEXT in their title.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";

const root = path.join(import.meta.dirname, "../..");
const seeds = [3, 4, 5, 6];
// A time that is a round number would not be believed at all, so the last two write 1.
const mistakes = [
	{
		title: "files that import a changed one are left alone",
		file: "packages/compiler/src/project/reach.blood",
		from: "next.append_copy(importers[i])",
		to: "let _ = importers[i].len()",
	},
	{
		title: "what exports name in their file is left out of its shape",
		file: "packages/compiler/src/project/shape.blood",
		from: "{ next.append_copy(more) }",
		to: "{ let _ = more.len() }",
	},
	{
		title: "an import that means another file now is not noticed",
		file: "packages/compiler/src/project/reach.blood",
		from: "is .Some(was) && was.links == has.links {",
		to: "is .Some(was) {",
	},
	{
		title: "a file as long as before is taken for what it was",
		file: "packages/compiler/src/project/trace.blood",
		from: "${s.len} ${s.modified.ns} ${s.changed.ns} ",
		to: "${s.len} 1 1 ",
	},
	{
		title: "a file as long as before and written at the same time is taken for what it was",
		file: "packages/compiler/src/project/trace.blood",
		from: "${s.modified.ns} ${s.changed.ns} ",
		to: "${s.modified.ns} 1 ",
	},
	{
		title: "with Flamework, files that use a changed global declaration are left alone",
		file: "packages/compiler/src/project/onward.blood",
		from: "is_wide = is_open(p.ast, i)",
		to: "is_wide = is_open(p.ast, i) && i > 1000000",
		script: "edits.mjs",
	},
	{
		title: "with Flamework, files are made in the order of a full build",
		file: "packages/compiler/src/project/onward.blood",
		from: "out.some = .Some([p.ast.files[i].path.clone() for i in some])",
		to: "out.some = .Some([p.ast.files[i].path.clone() for i in p.turns if some.contains(i)])",
		script: "edits.mjs",
	},
	{
		title: "with Flamework, a type that changed behind an import is not looked at",
		file: "packages/compiler/src/project/onward.blood",
		from: "shape: move shown, links",
		to: "shape: \"\", links",
		script: "edits.mjs",
	},
	{
		title: "with Flamework, a file is left alone when only its source is what it was",
		file: "packages/compiler/src/project/onward.blood",
		from: "Known { text: move text,",
		to: "Known { text: if o.now.files.get_view(p.ast.files[i].path) is .Some(k) { k.text.clone() } else { \"\" },",
		script: "edits.mjs",
	},
];

const temp = fs.mkdtempSync(path.join(os.tmpdir(), "bloodmoon-mistakes-"));
let missed = 0;
if ("nothing is wrong with the planned edits".includes(process.argv[2] ?? "")) {
	const exe = path.join(temp, "right.exe");
	const built = spawnSync("blood", ["build", "bloodmoon.main", "-o", exe], { cwd: root, encoding: "utf8" });
	if (built.status !== 0) throw new Error(`it does not build: ${built.stdout}${built.stderr}`);
	const done = spawnSync(process.execPath, [path.join(import.meta.dirname, "rebuild.mjs"), exe, "--planned"], { encoding: "utf8" });
	console.log(done.status === 0 ? "nothing is wrong with the planned edits" : `WRONG with the planned edits:\n${done.stdout}${done.stderr}`);
	if (done.status !== 0) missed++;
}
for (const [n, m] of mistakes.entries()) {
	if (!m.title.includes(process.argv[2] ?? "")) continue;
	const file = path.join(root, m.file);
	const text = fs.readFileSync(file, "utf8");
	if (text.split(m.from).length !== 2) throw new Error(`${m.file} has changed: write "${m.title}" anew`);
	const exe = path.join(temp, `${n}.exe`);
	try {
		fs.writeFileSync(file, text.replace(m.from, m.to));
		const built = spawnSync("blood", ["build", "bloodmoon.main", "-o", exe], { cwd: root, encoding: "utf8" });
		if (built.status !== 0) throw new Error(`it does not build: ${built.stdout}${built.stderr}`);
	} finally {
		fs.writeFileSync(file, text);
	}
	const found = seeds.find(seed => {
		const words = m.script
			? [path.join(import.meta.dirname, m.script), exe, "--steps", "40", "--seed", String(seed)]
			: [path.join(import.meta.dirname, "rebuild.mjs"), exe, "--steps", "60", "--seed", String(seed), "chain"];
		return spawnSync(process.execPath, words).status !== 0;
	});
	console.log(`${m.title}: ${found === undefined ? "NOT NOTICED" : `noticed with seed ${found}`}`);
	if (found === undefined) missed++;
}
fs.rmSync(temp, { recursive: true, force: true });
process.exitCode = missed === 0 ? 0 : 1;
