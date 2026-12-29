// The files that Bloodmoon writes otherwise than stock roblox-ts on purpose: its library, `include/`, and the Luau of the files
// that `tests/fixtures/ours/benchmark.txt` lists. A build has to have exactly these, as in `benchmark/check.mjs`.
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { hashes } from "./compare.mjs";

const REPO = path.resolve(import.meta.dirname, "../..");
const LISTED = "tests/fixtures/ours/benchmark.txt";

/** What a commit has: `list(folder)` the names in it, `read(file)` its bytes. Without a commit, what this checkout has. */
function at(commit) {
	if (!commit) return { list: dir => (fs.existsSync(path.join(REPO, dir)) ? fs.readdirSync(path.join(REPO, dir)) : []), read: file => fs.readFileSync(path.join(REPO, file), "latin1") };
	const git = args => execFileSync("git", args, { cwd: REPO, encoding: "latin1", maxBuffer: 1 << 28 });
	return { list: dir => git(["ls-tree", "--name-only", commit, "--", `${dir}/`]).split("\n").filter(Boolean).map(f => path.posix.basename(f)), read: file => git(["show", `${commit}:${file}`]) };
}

/**
 * `{ path: text }` of the files of `variant` that are Bloodmoon's own, for a program built from `commit`. A program from before the library or
 * the list has none.
 */
export function ownFiles(variant, commit) {
	const { list, read } = at(commit);
	const files = {};
	// `runtime/` was at the top until the packages had folders of their own.
	for (const dir of ["packages/compiler/runtime", "runtime"]) for (const f of list(dir)) files[`include/${f}`] ??= read(`${dir}/${f}`);
	if (list(path.posix.dirname(LISTED)).includes(path.posix.basename(LISTED))) {
		for (const line of read(LISTED).split(/\r?\n/)) {
			const [, of, name] = /^([^\s/#]+)\/(\S+)\.tsx?: /.exec(line) ?? [];
			if (of === variant) files[`out/${name}.luau`] = read(`${path.posix.dirname(LISTED)}/benchmark/${of}/${name}.luau`);
		}
	}
	return files;
}

/** The reference `{ files, texts }` with those files in the place of its own, and in `own` the names of those that are other than its. */
export function withOwn({ files, texts }, mine) {
	const hashed = hashes(mine);
	return { files: { ...files, ...hashed }, texts: { ...texts, ...mine }, own: Object.keys(mine).filter(file => files[file] !== hashed[file]) };
}
