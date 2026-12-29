// In which state a project folder is when builds with nothing to do are timed. A compiler that remembers its last build may trust a file by its size and
// time only when that time is old enough: Bloodmoon asks for 2 seconds before that build began, as a file written later could change once more
// under the same time. Just after a full build that is true of none of the output, and each build with nothing to do reads all of it again.
import fs from "node:fs";
import path from "node:path";

/** How old, in milliseconds, a file has to be when a build begins. */
export const SETTLED = 2000;

/**
 * Of `src/`, `out/` and `include/` under `dir`: how many `files`, and how many are `young`, changed less than that before `began`, the moment at which
 * the last build that had something to do began (`Date.now()`).
 */
export function stateOfFolder(dir, began) {
	let files = 0;
	let young = 0;
	for (const root of ["src", "out", "include"]) {
		const at = path.join(dir, root);
		if (!fs.existsSync(at)) continue;
		for (const entry of fs.readdirSync(at, { recursive: true, withFileTypes: true })) {
			if (!entry.isFile()) continue;
			files++;
			if (fs.statSync(path.join(entry.parentPath, entry.name)).mtimeMs > began - SETTLED) young++;
		}
	}
	return { files, young };
}
