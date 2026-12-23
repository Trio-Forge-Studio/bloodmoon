// What a build wrote, and how it compares with the reference build of the same source.
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";

/** Files a build may leave that are not output: incremental state and Flamework's cache. */
const IGNORED = [/\.tsbuildinfo$/, /(^|\/)flamework\.build$/];

/** `{ relative path: sha256 }` of everything under `out/` and `include/`. */
export function snapshot(dir) {
	const files = {};
	for (const root of ["out", "include"]) {
		const base = path.join(dir, root);
		if (!fs.existsSync(base)) continue;
		const walk = at => {
			for (const entry of fs.readdirSync(at, { withFileTypes: true })) {
				const p = path.join(at, entry.name);
				if (entry.isDirectory()) walk(p);
				else {
					const rel = `${root}/${path.relative(base, p).replaceAll(path.sep, "/")}`;
					if (IGNORED.some(re => re.test(rel))) continue;
					files[rel] = crypto.createHash("sha256").update(fs.readFileSync(p)).digest("hex");
				}
			}
		};
		walk(base);
	}
	return files;
}

/** Counts of files that are identical, different, missing (only the reference has them) and extra. */
export function compare(got, want) {
	const result = { identical: 0, different: 0, missing: 0, extra: 0, differentFiles: [], missingFiles: [], extraFiles: [] };
	for (const [file, hash] of Object.entries(want)) {
		if (!(file in got)) {
			result.missing++;
			result.missingFiles.push(file);
		} else if (got[file] === hash) result.identical++;
		else {
			result.different++;
			result.differentFiles.push(file);
		}
	}
	for (const file of Object.keys(got)) {
		if (!(file in want)) {
			result.extra++;
			result.extraFiles.push(file);
		}
	}
	for (const list of [result.differentFiles, result.missingFiles, result.extraFiles]) list.sort();
	return result;
}

export const luauOnly = files => Object.fromEntries(Object.entries(files).filter(([f]) => f.startsWith("out/")));
