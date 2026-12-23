// The built Bloodmoon as a function, through `--batch`.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";

const binary = path.join(import.meta.dirname, "../../bloodmoon.exe");
if (!fs.existsSync(binary)) throw new Error("run `blood build -o bloodmoon.exe` first");
const dir = fs.mkdtempSync(path.join(os.tmpdir(), "bloodmoon-fuzz-"));
process.on("exit", () => fs.rmSync(dir, { recursive: true, force: true }));

/** `{ code }`, `{ refused }` or `{ crash }` for each program. */
export function run(programs) {
	if (programs.length === 0) return [];
	for (const file of fs.readdirSync(dir)) fs.unlinkSync(path.join(dir, file));
	programs.forEach((text, i) => fs.writeFileSync(path.join(dir, `${i}.ts`), text));
	const done = spawnSync(binary, ["--project", path.join(import.meta.dirname, "../../oracle"), "--batch", dir], { encoding: "utf8", timeout: 5_000 + 1_000 * programs.length });
	if (done.status !== 0) {
		if (programs.length === 1) return [{ crash: `exit ${done.status ?? done.signal}: ${done.stderr.slice(0, 2000)}` }];
		// One of them ends the process; halve until it is alone.
		const half = programs.length >> 1;
		return [...run(programs.slice(0, half)), ...run(programs.slice(half))];
	}
	return programs.map((_, i) => {
		const said = fs.readFileSync(path.join(dir, `${i}.out`), "utf8");
		const at = said.indexOf("\n");
		return said.slice(0, at) === "ok" ? { code: said.slice(at + 1) } : { refused: said.slice(at + 1).trim().replaceAll(/^\d+\.ts:/gm, "p.ts:") };
	});
}
