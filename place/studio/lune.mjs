// Where Lune is.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

/** What `LUNE` names, or the newest that Rokit holds, which only offers it where a manifest names it. */
export function lune() {
	if (process.env.LUNE) return process.env.LUNE;
	const store = path.join(os.homedir(), ".rokit/tool-storage/lune-org/lune");
	if (!fs.existsSync(store)) return "lune";
	const newest = fs.readdirSync(store).sort((a, b) => a.localeCompare(b, "en", { numeric: true })).at(-1);
	return path.join(store, newest, process.platform === "win32" ? "lune.exe" : "lune");
}
